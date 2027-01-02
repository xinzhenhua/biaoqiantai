import { classify, SEARCH_WORDS } from "./match.js";

const API = "https://www.ggzy.gov.cn/information/pubTradingInfo/getTradList";

const PROVINCES = [
  ["110000", "北京"],
  ["120000", "天津"],
  ["130000", "河北"],
  ["140000", "山西"],
  ["150000", "内蒙古"],
  ["210000", "辽宁"],
  ["220000", "吉林"],
  ["230000", "黑龙江"],
  ["310000", "上海"],
  ["320000", "江苏"],
  ["330000", "浙江"],
  ["340000", "安徽"],
  ["350000", "福建"],
  ["360000", "江西"],
  ["370000", "山东"],
  ["410000", "河南"],
  ["420000", "湖北"],
  ["430000", "湖南"],
  ["440000", "广东"],
  ["450000", "广西"],
  ["460000", "海南"],
  ["500000", "重庆"],
  ["510000", "四川"],
  ["520000", "贵州"],
  ["530000", "云南"],
  ["540000", "西藏"],
  ["610000", "陕西"],
  ["620000", "甘肃"],
  ["630000", "青海"],
  ["640000", "宁夏"],
  ["650000", "新疆"],
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function shortProvince(text) {
  return String(text || "")
    .replace(/维吾尔自治区|回族自治区|壮族自治区|自治区/g, "")
    .replace(/省|市/g, "");
}

async function postTrad(curlPost, form) {
  let last = "失败";
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const { status, body } = await curlPost(API, form);
      const json = JSON.parse(body);
      json.http = status;
      if (json.code === 200 || json.code === 800 || json.code === 804 || json.code === 829) return json;
      last = json.message || `code ${json.code}`;
    } catch (error) {
      last = error instanceof Error ? error.message : "失败";
    }
    await sleep(1500 * (attempt + 1));
  }
  return { code: 0, message: last, data: { records: [], total: 0, pages: 0 } };
}

function toNotice(rec) {
  const title = String(rec.title || "").replace(/<[^>]+>/g, "").trim();
  const judged = classify(title);
  const platform = rec.transactionSourcesPlatformText || "";
  return {
    id: `ggzy:${rec.id}`,
    stage: "tender",
    title,
    buyer: "",
    region: platform,
    province: shortProvince(rec.provinceText),
    published: String(rec.publishTime || "").slice(0, 16),
    deadline: "",
    budgetWan: null,
    url: String(rec.url || "").startsWith("http") ? rec.url : `https://www.ggzy.gov.cn${rec.url || ""}`,
    summary: "",
    source: "全国公共资源交易平台",
    chance: judged.chance,
    reason: judged.reason,
  };
}

export async function pullNational(curlPost, names = null) {
  const selected = names ? PROVINCES.filter((row) => names.includes(row[1])) : PROVINCES;
  const seen = new Map();
  const stats = [];
  let stopped = "";

  for (const [code, name] of selected) {
    const stat = {
      name: `全国平台·${name}`,
      url: `https://www.ggzy.gov.cn/deal/dealList.html?DEAL_TIME=04&DEAL_CLASSIFY=02&DEAL_STAGE=0201&DEAL_PROVINCE=${code}`,
      ok: false,
      status: 200,
      note: "",
      requests: 0,
    };
    for (const word of SEARCH_WORDS) {
      if (stopped) break;
      let pages = 1;
      const cap = word === "财务" || word === "物资" ? 2 : word === "县域" || word === "运营管理" ? 3 : 4;
      for (let page = 1; page <= pages && page <= cap; page++) {
        const json = await postTrad(curlPost, {
          SOURCE_TYPE: "1",
          DEAL_TIME: "04",
          DEAL_CLASSIFY: "02",
          DEAL_STAGE: "0201",
          DEAL_PROVINCE: code,
          FINDTXT: word,
          PAGENUMBER: String(page),
        });
        stat.requests += 1;
        stat.status = json.code || json.http || 0;
        if (json.code === 800 || json.code === 829) {
          stopped = json.code === 829 ? "全国平台弹出验证码，这次没再往下翻" : "全国平台提示访问太频繁，这次没再往下翻";
          break;
        }
        if (json.code === 804) {
          stat.note = `${word} 这一档结果太宽，平台要求再收窄`;
          break;
        }
        if (json.code !== 200) {
          console.log(`${name} ${word} ${page} 失败 ${json.code} ${json.message || ""}`);
          stat.note = `${word} 没有正常返回：${json.message || json.code}`;
          break;
        }
        pages = Number(json.data?.pages || 0);
        const before = seen.size;
        for (const rec of json.data?.records || []) {
          if (!rec?.id || seen.has(rec.id)) continue;
          const item = toNotice(rec);
          if (!item.title) continue;
          seen.set(rec.id, item);
        }
        console.log(`${name} ${word} ${page}/${pages || 0} +${seen.size - before}`);
        if (page === 1 && pages > cap) stat.note = `${word} 共 ${pages} 页，只取了前 ${cap} 页`;
        if (!json.data?.records?.length) break;
        await sleep(900);
      }
      await sleep(600);
    }

    const hits = [...seen.values()].filter((item) => item.province === name).length;
    stat.ok = hits > 0;
    if (!hits && !stopped && !stat.note) {
      const probe = await postTrad(curlPost, {
        SOURCE_TYPE: "1",
        DEAL_TIME: "04",
        DEAL_CLASSIFY: "02",
        DEAL_STAGE: "0201",
        DEAL_PROVINCE: code,
        PAGENUMBER: "1",
      });
      stat.requests += 1;
      const total = Number(probe.data?.total || 0);
      stat.status = probe.code || stat.status;
      stat.note = total
        ? `近一月采购公告约 ${total} 条（同一条会被重复计数），六个关键词没有命中`
        : "近一月没有这条省的政府采购采购公告。省站从境外打不开，全国平台这边也是空的";
      await sleep(900);
    }
    const extra = [stopped, stat.note].filter(Boolean).join("；");
    stat.note = hits
      ? `近一月采购/资审公告，八个关键词 ${hits} 条${extra ? `；${extra}` : ""}`
      : extra || "近一月政府采购采购公告里，这六个词没有结果";
    stats.push(stat);
    if (stopped) break;
  }

  if (stopped) {
    const done = new Set(stats.map((stat) => stat.name));
    for (const [code, name] of selected) {
      const label = `全国平台·${name}`;
      if (done.has(label)) continue;
      stats.push({
        name: label,
        url: `https://www.ggzy.gov.cn/deal/dealList.html?DEAL_PROVINCE=${code}`,
        ok: false,
        status: 0,
        note: stopped,
        requests: 0,
      });
    }
  }

  return { items: [...seen.values()], stats, stopped };
}
