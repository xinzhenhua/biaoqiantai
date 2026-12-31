import { execFile } from "node:child_process";
import crypto from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { promisify } from "node:util";
import { classify } from "./match.js";

const execFileAsync = promisify(execFile);
const PEM = `-----BEGIN PUBLIC KEY-----
MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCS2TZDs5+orLYCL5SsJ54+bPCVs1ZQQwP2RoPkFQF2jcT0HnNNT8ZoQgJTrGwNi5QNTBDoHC4oJesAVYe6DoxXS9Nls8WbGE8ZNgOC5tVv1WVjyBw7k2x72C/qjPoyo/kO7TYl6Qnu4jqW/ImLoup/nsJppUznF0YgbyU/dFFNBQIDAQAB
-----END PUBLIC KEY-----`;

const SITE = "https://www.ccgp-shaanxi.gov.cn";
const PATH = "/freecms/rest/v1/notice/selectInfoForIndex.do";
const QUERY_HEAD =
  "siteId=a7a15d60-de5b-42f2-b35a-7e3efc34e54f&channel=1eb454a2-7ff7-4a3b-b12c-12acc2685bd1&selectTimeName=noticeTime&regionCode=&cityOrArea=";

const FEEDS = [
  { stage: "intent", noticeType: "59,5E", label: "采购意向" },
  { stage: "tender", noticeType: "001011,001012,001013,001014,001016,001019", label: "采购公告" },
  { stage: "correction", noticeType: "001031,001032", label: "更正公告" },
  { stage: "preview", noticeType: "001051,00105F,001059", label: "采购前公示" },
];

const OTHERS = [
  ["甘肃政府采购网", "https://www.ccgp-gansu.gov.cn/"],
  ["甘肃省公共资源交易网", "https://ggzyjy.gansu.gov.cn/"],
  ["青海省政府采购网", "http://www.ccgp-qinghai.gov.cn/"],
  ["宁夏政府采购网", "http://www.ccgp-ningxia.gov.cn/"],
  ["新疆政府采购网", "http://www.ccgp-xinjiang.gov.cn/"],
  ["河南省政府采购网", "http://www.ccgp-henan.gov.cn/"],
  ["河北省政府采购网", "http://www.ccgp-hebei.gov.cn/"],
  ["山西省政府采购网", "http://www.ccgp-shanxi.gov.cn/"],
  ["湖北省政府采购网", "http://www.ccgp-hubei.gov.cn/"],
  ["重庆市政府采购网", "https://www.ccgp-chongqing.gov.cn/"],
  ["四川政府采购网", "http://www.ccgp-sichuan.gov.cn/"],
  ["内蒙古自治区政府采购网", "https://www.ccgp-neimenggu.gov.cn/"],
  ["陕西省公共资源交易中心", "https://www.sxggzyjy.cn/"],
];

function todayISO() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

function addDays(iso, days) {
  const t = Date.parse(`${iso}T00:00:00+08:00`) + days * 86400000;
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t));
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function sign() {
  return crypto.publicEncrypt({ key: PEM, padding: crypto.constants.RSA_PKCS1_PADDING }, Buffer.from(`${PATH}$$${Date.now()}`)).toString("base64");
}

async function curl(url, headers) {
  const args = ["-sL", "--connect-timeout", "20", "--max-time", "30", "-A", "Mozilla/5.0", "-w", "\n%{http_code}"];
  for (const [key, value] of Object.entries(headers)) args.push("-H", `${key}: ${value}`);
  args.push(url);
  const { stdout } = await execFileAsync("curl", args, { maxBuffer: 20 * 1024 * 1024 });
  const text = stdout.trimEnd();
  const cut = text.lastIndexOf("\n");
  const body = cut === -1 ? text : text.slice(0, cut);
  const status = Number(cut === -1 ? "0" : text.slice(cut + 1));
  return { status, body };
}

function shanghai(ms) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(ms));
  const get = (type) => parts.find((part) => part.type === type).value;
  return `${get("year")}-${get("month")}-${get("day")} ${get("hour")}:${get("minute")}:${get("second")}`;
}

async function fetchWindow(noticeType, start, end) {
  const params = new URLSearchParams({
    siteId: "a7a15d60-de5b-42f2-b35a-7e3efc34e54f",
    channel: "1eb454a2-7ff7-4a3b-b12c-12acc2685bd1",
    currPage: "1",
    pageSize: "10",
    regionCode: "",
    noticeType,
    cityOrArea: "",
    selectTimeName: "noticeTime",
    operationStartTime: shanghai(start),
    operationEndTime: shanghai(end),
  });
  const url = `${SITE}${PATH}?&${params.toString().replaceAll("%2C", ",")}`;
  let last = "失败";
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const { status, body } = await curl(url, {
        Accept: "application/json",
        Referer: `${SITE}/`,
        nsssjss: sign(),
      });
      const json = JSON.parse(body);
      if (json?.msg === "操作成功") return json;
      last = json?.msg || `HTTP ${status}`;
    } catch (error) {
      last = error instanceof Error ? error.name : "失败";
    }
    await sleep(500 * (attempt + 1));
  }
  return { msg: last, data: [], total: 0 };
}

async function walk(noticeType, start, end, stats) {
  const json = await fetchWindow(noticeType, start, end);
  stats.requests += 1;
  const data = json.data || [];
  const total = Number(json.total || 0);
  const span = end - start;
  if (json.msg !== "操作成功" && span > 60 * 60 * 1000) {
    const mid = start + Math.floor(span / 2);
    return [...(await walk(noticeType, start, mid, stats)), ...(await walk(noticeType, mid + 1000, end, stats))];
  }
  if (total > data.length && span > 15 * 60 * 1000) {
    const mid = start + Math.floor(span / 2);
    return [...(await walk(noticeType, start, mid, stats)), ...(await walk(noticeType, mid + 1000, end, stats))];
  }
  if (total > data.length) stats.truncated += total - data.length;
  stats.scanned += data.length;
  if (data.length) process.stdout.write(`${stats.label} ${shanghai(start).slice(5, 16)} ${data.length}/${total}\n`);
  return data;
}

async function pullFeed(feed, start, end) {
  const stats = { label: feed.label, requests: 0, scanned: 0, truncated: 0 };
  const spans = [];
  for (let cursor = start; cursor < end; cursor += 86400000) spans.push([cursor, Math.min(cursor + 86400000 - 1000, end)]);
  const rows = [];
  let next = 0;
  async function worker() {
    while (next < spans.length) {
      const index = next;
      next += 1;
      const [spanStart, spanEnd] = spans[index];
      rows.push(...(await walk(feed.noticeType, spanStart, spanEnd, stats)));
    }
  }
  await Promise.all([worker(), worker(), worker(), worker()]);
  const seen = new Set();
  const items = [];
  for (const row of rows) {
    const key = row.noticeId || row.id;
    if (!key || seen.has(key)) continue;
    seen.add(key);
    items.push(...explode(row, feed.stage));
  }
  return { items, ...stats, note: stats.truncated ? `有 ${stats.truncated} 条挤在 15 分钟窗口里没拆开` : "ok" };
}

function textOf(html) {
  return String(html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function intentRows(html) {
  const rows = [];
  for (const tr of String(html || "").match(/<tr[\s\S]*?<\/tr>/gi) || []) {
    const cells = [...tr.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((m) => textOf(m[1]));
    if (cells.length < 4 || !/^\d+$/.test(cells[0])) continue;
    rows.push({
      name: cells[1],
      summary: cells[2].slice(0, 280),
      budget: cells[3],
      expect: cells[4] || "",
    });
  }
  return rows;
}

function wan(raw) {
  if (raw == null || raw === "") return null;
  const n = Number(String(raw).replace(/,/g, ""));
  if (!Number.isFinite(n) || n <= 0) return null;
  return n > 1000 ? Math.round((n / 10000) * 100) / 100 : n;
}

function absUrl(pageurl) {
  if (!pageurl) return SITE;
  if (pageurl.startsWith("http")) return pageurl;
  return SITE + (pageurl.startsWith("/") ? pageurl : `/${pageurl}`);
}

function card(row, stage, extra) {
  const judged = classify(extra.title, extra.summary, row.purchaser);
  return {
    id: extra.id,
    stage,
    title: extra.title,
    buyer: row.purchaser || "",
    region: row.regionName || "",
    province: "陕西",
    published: (row.noticeTime || "").slice(0, 16),
    deadline: (row.openTenderTime || row.expireTime || extra.expect || "").slice(0, 16),
    budgetWan: extra.budgetWan,
    url: absUrl(row.pageurl),
    summary: extra.summary || "",
    source: "陕西省政府采购网",
    chance: judged.chance,
    reason: judged.reason,
  };
}

function explode(row, stage) {
  if (stage !== "intent") {
    return [
      card(row, stage, {
        id: row.noticeId || row.id,
        title: row.title,
        summary: textOf(row.description || "").slice(0, 280),
        budgetWan: wan(row.budget),
        expect: "",
      }),
    ];
  }
  const lines = intentRows(row.content);
  if (!lines.length) {
    return [
      card(row, stage, {
        id: row.noticeId || row.id,
        title: row.title,
        summary: "",
        budgetWan: wan(row.budget),
        expect: "",
      }),
    ];
  }
  return lines.map((line, index) =>
    card(row, stage, {
      id: `${row.noticeId || row.id}:${index + 1}`,
      title: line.name || row.title,
      summary: line.summary,
      budgetWan: wan(line.budget),
      expect: line.expect,
    }),
  );
}

async function probe(name, url) {
  try {
    const { status, body } = await curl(url, { Accept: "text/html" });
    const snippet = body.slice(0, 180);
    const blocked = /拦截|Forbidden|频繁访问|405|GeoBL|访问被/.test(snippet) || status >= 400 || status === 0;
    return { name, url, ok: status >= 200 && status < 400 && !blocked, status, note: blocked ? "列表页没有放开" : "首页有回应，列表结构还没接" };
  } catch (error) {
    return { name, url, ok: false, status: 0, note: error instanceof Error ? error.name : "失败" };
  }
}

const today = todayISO();
const cutoff = addDays(today, -14);
const start = Date.parse(`${cutoff}T00:00:00+08:00`);
const end = Date.now();
const all = [];
const feeds = [];
for (const feed of FEEDS) {
  const result = await pullFeed(feed, start, end);
  all.push(...result.items);
  feeds.push({
    label: feed.label,
    stage: feed.stage,
    requests: result.requests,
    scanned: result.scanned,
    note: result.note,
  });
}

const seen = new Set();
const notices = [];
for (const item of all) {
  if (seen.has(item.id)) continue;
  seen.add(item.id);
  notices.push(item);
}
notices.sort((a, b) => (a.published < b.published ? 1 : -1));

const sources = [
  { name: "陕西省政府采购网", url: `${SITE}/`, ok: true, status: 200, note: `列表接口，${cutoff} 至 ${today}` },
  ...(await Promise.all(OTHERS.map(([name, url]) => probe(name, url)))),
];

const meta = {
  scrapedAt: new Date().toISOString(),
  province: "陕西",
  from: cutoff,
  to: today,
  notices: notices.length,
  chances: notices.filter((item) => item.chance).length,
  feeds,
  sources,
};

mkdirSync("data", { recursive: true });
writeFileSync("data/notices.json", JSON.stringify(notices));
writeFileSync("data/meta.json", JSON.stringify(meta, null, 2));
console.log(JSON.stringify({ notices: meta.notices, chances: meta.chances, feeds }, null, 2));
