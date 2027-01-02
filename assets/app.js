import { MAP } from "./map.js?v=20270102j";

const NAV = [
  ["desk", "台面"],
  ["leads", "线索"],
  ["sources", "信源"],
  ["words", "词库"],
  ["hospitals", "医院"],
  ["qual", "资质"],
];

const STAGE = {
  intent: ["采购意向", true],
  preview: ["招标预告", false],
  tender: ["正式招标", false],
  correction: ["更正公告", false],
};

const WORDS = [
  ["医共体", ["医共体", "资源共享", "县域", "数智化"]],
  ["HRP", ["HRP", "运营管理", "业务财务", "全面预算", "ERP", "财务", "物资"]],
  ["数据平台", ["数据平台", "集成平台", "智慧医院", "智慧医疗"]],
  ["医院电子", ["HIS", "EMR", "电子病历", "信息化"]],
  ["多单位", ["多院区", "集团化", "一体化"]],
  ["排除", ["PACS", "心电", "食堂", "电梯", "医疗废物", "维保"]],
];

const SOURCES = [
  ["省级聚合", "陕西省政府采购网", "陕西", "https://www.ccgp-shaanxi.gov.cn/", "基本盘。省本级和市县医院的意向、招标，大多汇到这里。"],
  ["省级聚合", "甘肃政府采购网", "甘肃", "http://www.ccgp-gansu.gov.cn/", "省站会拦机房。公告改从全国公共资源交易平台的省平台搜索补上。"],
  ["省级聚合", "青海政府采购网", "青海", "http://www.ccgp-qinghai.gov.cn/", "省站从境外打不开。近一月关键词命中里，没有能看出是信息化的标题。"],
  ["省级聚合", "宁夏政府采购网", "宁夏", "http://www.ccgp-ningxia.gov.cn/", "省站打不开，全国平台近一月、近三月的采购公告也是空的。"],
  ["省级聚合", "新疆政府采购网", "新疆", "http://www.ccgp-xinjiang.gov.cn/", "省站打不开。全国平台能搜到医共体信息化、中心药房和互联互通。"],
  ["省级聚合", "河南省政府采购网", "河南", "http://www.ccgp-henan.gov.cn/", "意向在首页「采购意向」。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "河北省政府采购网", "河北", "http://www.ccgp-hebei.gov.cn/", "路径是政府采购意向。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "山西省政府采购网", "山西", "http://www.ccgp-shanxi.gov.cn/", "意向公开在省网栏目。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "湖北省政府采购网", "湖北", "http://www.ccgp-hubei.gov.cn/", "路径是采购意向公告，分省级和市县。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "重庆市政府采购网", "重庆", "http://www.ccgp-chongqing.gov.cn/", "首页「意向公开」，按区县。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "四川政府采购网", "四川", "http://www.ccgp-sichuan.gov.cn/", "公示信息里的采购意向公开。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "内蒙古自治区政府采购网", "内蒙古", "https://www.ccgp-neimenggu.gov.cn/", "意向在政府采购云。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "北京市政府采购网", "北京", "http://www.ccgp-beijing.gov.cn/", "意向分市级、区级。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "天津市政府采购网", "天津", "http://www.ccgp-tianjin.gov.cn/", "意向分市级、区级。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "辽宁政府采购网", "辽宁", "http://www.ccgp-liaoning.gov.cn/", "信息公示下的采购意向公开。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "吉林省政府采购网", "吉林", "http://www.ccgp-jilin.gov.cn/", "采购意向公开栏目。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "黑龙江省政府采购网", "黑龙江", "http://www.hljcg.gov.cn/", "采购需求和意向公开。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "上海政府采购网", "上海", "http://www.zfcg.sh.gov.cn/", "站内采购意向公开。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "江苏政府采购网", "江苏", "http://www.ccgp-jiangsu.gov.cn/", "首页采购意向。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "浙江政府采购网", "浙江", "https://zfcg.czt.zj.gov.cn/", "采购公告里的采购意向公开。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "安徽省政府采购网", "安徽", "http://www.ccgp-anhui.gov.cn/", "可按省本级、市县筛。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "福建省政府采购网", "福建", "http://zfcg.czt.fujian.gov.cn/", "意向公开查询。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "江西省政府采购网", "江西", "http://www.ccgp-jiangxi.gov.cn/", "首页采购意向。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "山东省政府采购网", "山东", "http://www.ccgp-shandong.gov.cn/", "首页政府采购意向。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "中国湖南政府采购网", "湖南", "http://www.ccgp-hunan.gov.cn/", "采购意向公开栏目。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "广东政府采购智慧云平台", "广东", "https://gdgpo.czt.gd.gov.cn/", "意向嵌在全流程平台里，不是静态列表。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "广西政府采购网", "广西", "http://www.ccgp-guangxi.gov.cn/", "分自治区本级和市县。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "海南省政府采购网", "海南", "http://ccgp-hainan.gov.cn/", "分省级、市县、区级。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "贵州省政府采购网", "贵州", "http://www.ccgp-guizhou.gov.cn/", "采购意向公开。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "云南省政府采购网", "云南", "http://www.ccgp-yunnan.gov.cn/", "公告类型筛采购意向公开。省站从境外打不开，公告从全国平台按省补。"],
  ["省级聚合", "西藏自治区政府采购网", "西藏", "http://www.ccgp-xizang.gov.cn/", "首页采购意向公开。省站从境外打不开，公告从全国平台按省补。"],
  ["国家与跨省", "全国公共资源交易平台", "全国", "https://www.ggzy.gov.cn/deal/dealList.html", "31 个省级行政区的采购公告都从这里的省平台搜索补。这个平台没有单独的采购意向栏目。"],
  ["医院补抓", "目标医院官网", "补抓", "", "调研和方案征集经常只发在医院官网，省级平台没有。"],
];

const QUAL = [
  ["入场券", "营业执照", "在有效期内，经营范围覆盖软件开发。"],
  ["入场券", "经审计的财务报告", "近年报告要能在注册会计师行业统一监管平台用验证码查到。"],
  ["入场券", "纳税和社保", "投标截止前一年内，任意一个月的纳税凭据和社保缴纳证明。"],
  ["入场券", "无重大违法记录声明", "近三年的书面声明。投标当天现开，不要用旧稿。"],
  ["入场券", "信用中国和政采网", "失信被执行人、重大税收违法、政府采购严重违法失信，都是一票否决。"],
  ["入场券", "入库和 CA", "陕西走政府采购综合管理平台。宁夏下载标书也常要 CA。"],
  ["窗口", "中小企业声明函", "面向中小企业的医共体包，符合划型就准备声明函。"],
  ["软门槛", "项目经理证书", "系统集成项目管理工程师、数据库系统工程师。"],
  ["软门槛", "ISO 或 CMMI", "多半是评分项，不是资格门槛。没有不要造假。"],
  ["别硬碰", "医疗器械注册证", "PACS、心电往往按二类器械管理。没证就谈联合体。"],
  ["别硬碰", "等保测评机构资质", "那是测评机构的生意，不是自己去当测评机构。"],
];

const HOSPITALS = [
  ["陕西省康复医院", "陕西", "西安", "智慧医院建设调研。官网通知栏目是补抓重点。"],
  ["西安市儿童医院", "陕西", "西安", "智慧医院调研，联系人写的是信息科。"],
  ["西安市第八医院", "陕西", "西安", "急诊预检分诊方案征集，报名地点在信息科。"],
  ["西安市长安区医院", "陕西", "西安", "数据平台一期。"],
  ["安康市中医医院", "陕西", "安康", "HIS、EMR、集成平台维保。"],
];

const PLACES = ["北京", "天津", "河北", "山西", "内蒙古", "辽宁", "吉林", "黑龙江", "上海", "江苏", "浙江", "安徽", "福建", "江西", "山东", "河南", "湖北", "湖南", "广东", "广西", "海南", "重庆", "四川", "贵州", "云南", "西藏", "陕西", "甘肃", "青海", "宁夏", "新疆"];
const RANK = { intent: 4, preview: 3, tender: 2, correction: 1 };
let view = "desk";
let notices = [];
let meta = null;
let selected = null;
let onlyOpen = true;
let onlyChance = localStorage.getItem("biao-only-chance") !== "0";
let stage = "all";
let province = "all";
let query = "";
const qualOn = JSON.parse(localStorage.getItem("biao-qual") || "{}");
const desk = loadDesk();

function loadDesk() {
  const empty = { wordOff: [], extraWords: [], sourceOff: [], sourceGone: [], sourceEdits: {}, extraSources: [], hospitalGone: [], hospitalEdits: {}, extraHospitals: [] };
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem("biao-desk") || "{}") };
  } catch {
    return empty;
  }
}

function saveDesk() {
  localStorage.setItem("biao-desk", JSON.stringify(desk));
}

function uid() {
  return Math.random().toString(36).slice(2, 8);
}

function allWords() {
  const built = [];
  for (const [pack, words] of WORDS) {
    for (const text of words) {
      const id = `${pack}:${text}`;
      built.push({ id, pack, text, exclude: pack === "排除", on: !desk.wordOff.includes(id), mine: false });
    }
  }
  return [...built, ...desk.extraWords];
}

function allSources() {
  const built = SOURCES.map(([layer, name, region, url, note]) => {
    const edit = desk.sourceEdits[name] || {};
    return {
      id: name,
      layer: edit.layer || layer,
      name: edit.name || name,
      region: edit.region ?? region,
      url: edit.url ?? url,
      note: edit.note ?? note,
      on: !desk.sourceOff.includes(name),
      mine: false,
    };
  }).filter((source) => !desk.sourceGone.includes(source.id));
  return [...built, ...desk.extraSources.map((source) => ({ ...source, on: source.on !== false && !desk.sourceOff.includes(source.id) }))];
}

function allHospitals() {
  const built = HOSPITALS.map(([name, provinceName, city, note]) => {
    const edit = desk.hospitalEdits[name] || {};
    return {
      id: name,
      name: edit.name || name,
      province: edit.province || provinceName,
      city: edit.city ?? city,
      site: edit.site || "",
      note: edit.note ?? note,
      mine: false,
    };
  }).filter((hospital) => !desk.hospitalGone.includes(hospital.id));
  return [...built, ...desk.extraHospitals];
}

function saveSource(source, patch) {
  if (source.mine) desk.extraSources = desk.extraSources.map((item) => (item.id === source.id ? { ...item, ...patch } : item));
  else desk.sourceEdits[source.id] = { ...(desk.sourceEdits[source.id] || {}), ...patch };
  saveDesk();
}

function saveHospital(hospital, patch) {
  if (hospital.mine) desk.extraHospitals = desk.extraHospitals.map((item) => (item.id === hospital.id ? { ...item, ...patch } : item));
  else desk.hospitalEdits[hospital.id] = { ...(desk.hospitalEdits[hospital.id] || {}), ...patch };
  saveDesk();
}

function sourceCount(source, totals) {
  if (source.layer === "国家与跨省") return totals.all;
  const hit = PLACES.find((name) => source.region === name || String(source.region).startsWith(name));
  return hit ? totals.counts[hit] || 0 : 0;
}

const nav = document.querySelector("#nav");
const boot = document.querySelector("#boot");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function todayISO() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

function money(item) {
  return item.budgetWan ? `${item.budgetWan} 万` : "金额未写";
}

function windowOf(item, today) {
  const day = String(item.deadline || "").slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return "unknown";
  return day >= today ? "open" : "closed";
}

function whenText(item, today) {
  const day = String(item.deadline || "").slice(0, 10);
  if (!day) return item.stage === "intent" ? `预计 ${item.published || "未写"}` : "截止日未摘录";
  if (day < today) return `${item.deadline} · 已过`;
  if (day === today) return `${item.deadline} · 今天截止`;
  return item.stage === "intent" ? `预计 ${item.deadline}` : item.deadline;
}

function actionOf(item) {
  if (item.stage === "intent") return "还没招标。先联系信息科，问清范围和预算。";
  if (item.stage === "preview") return "发正式招标之前。先对需求，再看要不要投。";
  if (item.stage === "correction") return "这是更正，不是新项目。打开原文看改了时间还是改了需求。";
  return "已经发招标。先核对截止时间，再决定要不要投。";
}

function isChance(item) {
  const title = String(item.title || "").toLowerCase();
  const words = allWords();
  const hit = (word) => word.text && title.includes(String(word.text).toLowerCase());
  if (words.some((word) => word.on && word.exclude && hit(word))) return false;
  if (words.some((word) => word.mine && word.on && !word.exclude && hit(word))) return true;
  if (!item.chance) return false;
  const built = words.filter((word) => !word.mine && !word.exclude && hit(word));
  if (built.length && built.every((word) => !word.on)) return false;
  return true;
}

function chances() {
  return notices.filter(isChance);
}

function hay(item) {
  return `${item.title || ""}${item.buyer || ""}${item.region || ""}${item.contact || ""}${item.summary || ""}`;
}

function inScope(item) {
  return province === "all" || item.province === province;
}

function matched() {
  const scoped = notices.filter(inScope);
  if (onlyChance) {
    const rows = scoped.filter(isChance);
    return query ? rows.filter((item) => hay(item).includes(query)) : rows;
  }
  if (!query) return [];
  return scoped.filter((item) => hay(item).includes(query));
}

function searchHits() {
  const primary = matched();
  if (primary.length || !query || !onlyChance) return { rows: primary, widened: false };
  const wider = notices.filter((item) => inScope(item) && hay(item).includes(query));
  return { rows: wider, widened: wider.length > 0 };
}

function placeCounts() {
  const counts = Object.fromEntries(PLACES.map((name) => [name, 0]));
  const stock = Object.fromEntries(PLACES.map((name) => [name, 0]));
  for (const item of notices) if (stock[item.province] != null) stock[item.province] += 1;
  for (const item of chances()) if (counts[item.province] != null) counts[item.province] += 1;
  return { all: chances().length, notices: notices.length, counts, stock };
}

function searchNote() {
  if (!onlyChance && !query) return "只看机会已关掉。输入行业或关键词，才会在全部公告里搜。医院信息化之外的也能对上。";
  if (!onlyChance) return `正在全部公告里搜「${query}」。再点「全部公告」回到只看机会。`;
  return province === "all" ? "排序按阶段，不按金额。调研和意向压在正式招标前面。二次招标和废标后再来的用红线标出。" : `已切到${province}，列表已更新。再点一次该省取消。`;
}

function emptyNote() {
  if (!onlyChance && !query) return "先输入要搜的词。不输入的话，几千条公告会铺满这一页。";
  if (!onlyChance) return `全部公告里没有「${query}」。换个词，或点「全部公告」回到只看机会。`;
  return province === "all" ? "眼下没有还开着的命中线索。" : `${province}眼下没有还开着的命中线索。`;
}

function setOnlyChance(next) {
  onlyChance = next;
  localStorage.setItem("biao-only-chance", next ? "1" : "0");
  const only = document.querySelector("#only");
  if (only) {
    only.textContent = onlyChance ? "只看机会" : "全部公告";
    only.className = onlyChance ? "btn ink" : "btn line";
  }
  renderDesk();
  if (view === "leads") renderLeads();
}

function chanceSwitch() {
  const button = el("button", onlyChance ? "btn ink" : "btn line", onlyChance ? "只看机会" : "全部公告");
  button.type = "button";
  button.title = onlyChance ? "现在只显示医院信息化机会。点一下可以搜其他行业。" : "现在搜全部公告。点一下回到只看机会。";
  button.addEventListener("click", () => setOnlyChance(!onlyChance));
  return button;
}

function heatOf(title) {
  const text = String(title || "");
  const round = /二次|三次|四次|五次|第\s*[2-9]\s*次|再次招标|重新招标|重新采购/.test(text);
  const failed = /废标|流标/.test(text);
  const many = /三次|四次|五次|第\s*[3-9]\s*次|多次/.test(text) || (round && failed);
  if (many) return { level: 2, label: "多次未成" };
  if (failed) return { level: 2, label: "废标后再来" };
  if (round) return { level: 1, label: "二次招标" };
  return { level: 0, label: "" };
}

function heatStamp(title) {
  const heat = heatOf(title);
  if (!heat.level) return null;
  return el("span", heat.level > 1 ? "stamp hot strong" : "stamp hot", heat.label);
}

function stamp(stageId) {
  const [label, hot] = STAGE[stageId] || [stageId, false];
  return el("span", hot ? "stamp hot" : "stamp", label);
}

function show(name) {
  view = name;
  selected = null;
  for (const button of nav.children) button.setAttribute("aria-current", button.dataset.view === name ? "page" : "false");
  for (const id of NAV.map(([key]) => key)) document.querySelector(`#view-${id}`).hidden = id !== name;
  if (name === "desk") renderDesk();
  if (name === "leads") renderLeads();
}

function leadArticle(item, today, quiet) {
  const heat = heatOf(item.title);
  const article = el("article", quiet ? "lead quiet" : "lead");
  if (heat.level > 1) article.classList.add("heat", "heat-strong");
  else if (heat.level) article.classList.add("heat");
  const top = el("div", "row");
  top.append(stamp(item.stage), el("span", "meta", [item.province, item.region].filter(Boolean).join(" · ")));
  const mark = heatStamp(item.title);
  if (mark) top.append(mark);
  article.append(top, el("h3", "", item.title));
  article.append(el("p", "meta", `${item.buyer || item.source || "采购人未写"} · ${money(item)} · ${whenText(item, today)}`));
  if (item.contact) article.append(el("p", "phone", item.contact));
  if (heat.level > 1) article.append(el("p", "action", "做过、没成。需求多半还在，先看上次为什么废，再决定跟不跟。"));
  else if (heat.level) article.append(el("p", "action", "二次招标。第一次多半流了或改过需求，对照上一轮再联系。"));
  article.append(el("p", "action", actionOf(item)));
  article.append(el("p", "reason", item.reason || ""));
  const button = el("button", quiet ? "btn line" : "btn ink", "处理这条");
  button.type = "button";
  button.addEventListener("click", () => {
    show("leads");
    selected = item.id;
    renderLeads();
  });
  article.append(button);
  return article;
}

function byHeat(a, b) {
  const delta = heatOf(b.item.title).level - heatOf(a.item.title).level;
  if (delta) return delta;
  return RANK[b.item.stage] - RANK[a.item.stage] || (a.item.published < b.item.published ? 1 : -1);
}

function renderMap() {
  const wrap = el("div", "instrument");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 640 460");
  svg.setAttribute("class", "land");
  const country = document.createElementNS("http://www.w3.org/2000/svg", "path");
  country.setAttribute("d", MAP.land);
  country.setAttribute("class", "country");
  svg.append(country);
  wrap.append(svg);
  for (const [name, shape] of Object.entries(MAP.provinces)) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", shape.d);
    path.dataset.place = name;
    const on = province === name;
    path.setAttribute("class", on ? "prov is-on" : province === "all" ? "prov" : "prov dim");
    path.addEventListener("click", () => selectPlace(name));
    svg.append(path);
    const count = placeCounts().counts[name] || 0;
    const stock = placeCounts().stock[name] || 0;
    const button = el("button", on ? "station on" : stock ? "station" : "station quiet", `${name} ${stock}`);
    button.title = `库里 ${stock} 条公告，其中机会 ${count} 条`;
    button.type = "button";
    button.dataset.place = name;
    button.style.setProperty("--x", `${shape.x}%`);
    button.style.setProperty("--y", `${shape.y}%`);
    button.setAttribute("aria-pressed", on ? "true" : "false");
    button.addEventListener("click", () => selectPlace(name));
    wrap.append(button);
  }
  return wrap;
}

function selectPlace(name) {
  province = name === "all" || province === name ? "all" : name;
  renderDesk();
  const jump = document.querySelector("#jump");
  const today = document.querySelector("#today");
  jump?.classList.add("flash");
  today?.classList.add("flash");
  if (view === "leads") renderLeads();
}

function renderSearch(root, today) {
  const found = searchHits();
  const rows = found.rows.slice().sort((a, b) => (a.published < b.published ? 1 : -1));
  root.replaceChildren();
  const head = el("section");
  head.id = "today";
  head.append(el("h2", "section-title", `搜到 ${rows.length} 条`));
  head.append(el("p", "note", found.widened ? `机会里没有「${query}」。下面是全部公告里对上的，不全是医院信息化。` : onlyChance ? `只在机会里搜「${query}」。要看其他行业，点「只看机会」关掉。` : `在全部公告里搜「${query}」。`));
  if (!rows.length) head.append(el("p", "note", "没有对上的公告。换个词再搜。"));
  for (const item of rows.slice(0, 50)) head.append(leadArticle(item, today, windowOf(item, today) === "closed"));
  if (rows.length > 50) head.append(el("p", "note", `对上 ${rows.length} 条，这里先显示 50 条。`));
  root.append(head);
}

function renderDesk() {
  const today = todayISO();
  const root = document.querySelector("#view-desk");
  if (query) {
    renderSearch(root, today);
    return;
  }
  const rows = matched().map((item) => ({ item, win: windowOf(item, today) }));
  const open = rows.filter((row) => row.win === "open").sort(byHeat);
  const unknown = rows.filter((row) => row.win === "unknown").sort(byHeat);
  const closed = rows.filter((row) => row.win === "closed").sort(byHeat);
  const early = open.filter((row) => row.item.stage === "intent" || row.item.stage === "preview").length;
  const soon = open.filter((row) => {
    const day = String(row.item.deadline || "").slice(0, 10);
    return day >= today && day <= addDays(today, 5);
  }).length;
  const heatN = rows.filter((row) => heatOf(row.item.title).level).length;
  root.replaceChildren();
  root.append(renderMap());
  const totals = placeCounts();
  const tally = el("div", "tally");
  const nation = el("button", province === "all" ? "on" : "", "");
  nation.type = "button";
  nation.append("公告", el("b", "num", String(totals.notices)), "机会", el("b", "num", String(totals.all)));
  nation.title = "库里的公告条数，不是全国所有行业的全量。机会是其中医院信息化那一部分。";
  nation.addEventListener("click", () => selectPlace("all"));
  tally.append(nation);
  for (const name of PLACES) {
    const stock = totals.stock[name] || 0;
    const chance = totals.counts[name] || 0;
    const button = el("button", province === name ? "on" : stock ? "" : "zero", "");
    button.type = "button";
    button.title = `库里 ${stock} 条，机会 ${chance} 条`;
    button.append(name, el("b", "num", String(stock)));
    button.addEventListener("click", () => selectPlace(name));
    tally.append(button);
  }
  root.append(tally);
  root.append(el("p", "note", `按钮上的数字是库里的公告，不是全国所有行业的全量。现在库里 ${totals.notices} 条：陕西近 14 天政府采购是全量，其余省份只按关键词从全国平台搜了近一个月。其中算机会的是 ${totals.all} 条。`));
  const where = province === "all" ? "全部省份" : province;
  const jump = el("p", "jump", `${where} · 列表已更新 · 今天 ${open.length} 条${heatN ? `，二次或废标 ${heatN} 条` : ""}`);
  jump.id = "jump";
  root.append(jump);
  const grid = el("div", "desk");
  const main = el("div");
  const stats = el("div", "stats");
  for (const [n, label] of [
    [open.length, "今天该处理"],
    [early, "调研和意向"],
    [soon, "五日内截止"],
    [unknown.length, "截止日未核"],
  ]) {
    const cell = el("div", "stat");
    cell.append(el("b", "num serif", String(n)), el("span", "", label));
    stats.append(cell);
  }
  main.append(stats);
  const now = el("section");
  now.id = "today";
  now.append(el("h2", "section-title", onlyChance ? "今天先处理" : "搜索结果"), el("p", "note", searchNote()));
  const list = el("div");
  const shown = onlyChance ? open : rows.slice(0, 40);
  if (!shown.length) list.append(el("p", "note", emptyNote()));
  else for (const row of shown) list.append(leadArticle(row.item, today, !onlyChance && row.win === "closed"));
  if (!onlyChance && rows.length > 40) list.append(el("p", "note", `对上 ${rows.length} 条，这里先显示 40 条。到线索页可以继续翻。`));
  now.append(list);
  main.append(now);
  if (onlyChance && unknown.length) {
    const box = el("section");
    box.append(el("h2", "section-title", "先打开原文"), el("p", "note", "词是对的，但截止日没摘到。没核对之前不要出差。"));
    const hold = el("div");
    for (const row of unknown.slice(0, 4)) hold.append(leadArticle(row.item, today));
    box.append(hold);
    main.append(box);
  }
  if (onlyChance && closed.length) {
    const box = el("section");
    box.append(el("h2", "serif", "报名已过，当案例"));
    const hold = el("div");
    for (const row of closed.slice(0, 3)) hold.append(leadArticle(row.item, today, true));
    box.append(hold);
    main.append(box);
  }
  const side = el("aside", "side");
  const how = el("section", "card");
  how.append(el("h2", "", "这套台子怎么用"));
  const steps = document.createElement("ol");
  for (const text of [
    "不扫西北所有医院官网。省级采购网和交易平台是基本盘。",
    "全国 31 个省级行政区都在监测。省站从境外打不开，采购公告走全国公共资源交易平台。这个平台没有单独的采购意向栏目。",
    "顺序固定：采购意向，招标预告，正式招标。更正不是新项目。",
    "设备、耗材、物业、维保默认拿掉。",
    "约信息科、交方案、办 CA，页面不会替你做。",
  ]) steps.append(el("li", "", text));
  how.append(steps);
  const last = el("section", "card");
  last.append(el("h2", "", "上次巡检"));
  const when = meta?.scrapedAt
    ? new Intl.DateTimeFormat("zh-CN", { timeZone: "Asia/Shanghai", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(meta.scrapedAt))
    : "还没有";
  last.append(el("p", "note num", when));
  last.append(el("p", "action", `还开着 ${open.length} 条，待核对 ${unknown.length} 条，已过期 ${closed.length} 条。`));
  const probes = el("ul", "probes");
  for (const source of meta?.sources || []) {
    const li = el("li");
    li.append(el("span", "", source.name), el("span", "", source.ok ? "有数据" : "没有"));
    probes.append(li);
  }
  last.append(probes);
  const again = el("button", "btn primary block", "立即巡检");
  again.type = "button";
  again.addEventListener("click", () => scan(again));
  last.append(again);
  side.append(how, last);
  grid.append(main, side);
  root.append(grid);
}

function addDays(iso, days) {
  const date = new Date(`${iso}T00:00:00+08:00`);
  date.setUTCDate(date.getUTCDate() + days);
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}

function renderLeads() {
  const today = todayISO();
  const root = document.querySelector("#view-leads");
  const rows = matched()
    .filter((item) => (stage === "all" ? true : item.stage === stage))
    .filter((item) => (onlyOpen ? windowOf(item, today) !== "closed" : true))
    .sort((a, b) => heatOf(b.title).level - heatOf(a.title).level || RANK[b.stage] - RANK[a.stage] || (a.published < b.published ? 1 : -1));
  root.replaceChildren();
  const filters = el("div", "filters");
  const input = el("input", "field");
  input.placeholder = onlyChance ? "在机会里找医院、医共体、HRP" : "搜其他行业，例如电梯、食堂、CT";
  input.value = query;
  input.addEventListener("input", () => {
    query = input.value.trim();
    if (find.value !== input.value) find.value = input.value;
    renderLeads();
  });
  filters.append(el("label", "", "在台账里找"), input);
  filters.append(chips([["all", "全部阶段"], ...Object.entries(STAGE).map(([id, [label]]) => [id, label])], stage, (id) => {
    stage = id;
    renderLeads();
  }));
  const totals = placeCounts();
  filters.append(chips([["all", `公告 ${totals.notices}`], ...PLACES.map((name) => [name, `${name} ${totals.stock[name] || 0}`])], province, (id) => {
    province = id;
    renderLeads();
    if (view === "desk") renderDesk();
  }));
  filters.append(chanceSwitch());
  filters.append(chips([["open", "还来得及跟"]], onlyOpen ? "open" : "", () => {
    onlyOpen = !onlyOpen;
    renderLeads();
  }, true));
  root.append(filters);
  const split = el("div", "split");
  const list = el("div");
  if (!rows.length) list.append(el("p", "note", emptyNote()));
  for (const item of rows.slice(0, 80)) {
    const button = el("button", selected === item.id ? "pick on" : "pick");
    button.type = "button";
    const top = el("div", "row");
    top.append(stamp(item.stage));
    const mark = heatStamp(item.title);
    if (mark) top.append(mark);
    button.append(top, el("strong", "serif", item.title), el("div", "meta", `${item.province || ""} · ${item.buyer || "采购人未写"} · ${money(item)}`));
    button.addEventListener("click", () => {
      selected = item.id;
      renderLeads();
    });
    list.append(button);
  }
  const item = rows.find((row) => row.id === selected) || null;
  const detail = el("aside", "detail");
  if (!item) detail.append(el("p", "note", "点一条线索，在这里看电话和原文。"));
  else {
    detail.append(stamp(item.stage), el("h2", "", item.title));
    detail.append(el("p", "meta", `${item.buyer || "采购人未写"} · ${item.province || ""} ${item.region || ""} · ${item.source || ""}`));
    detail.append(el("p", "meta", `${money(item)} · ${whenText(item, today)} · 公开于 ${item.published || "未写"}`));
    if (item.contact) detail.append(el("p", "phone", item.contact));
    else detail.append(el("p", "note", item.stage === "intent" ? "采购意向不写电话，等正式公告。" : "公告没写联系方式。"));
    detail.append(el("p", "quote", actionOf(item)));
    detail.append(el("p", "reason", item.reason || ""));
    if (item.url) {
      const link = el("a", "btn line", "打开原文");
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.style.marginTop = "1rem";
      detail.append(link);
    }
  }
  split.append(list, detail);
  root.append(split);
}

function chips(items, current, onPick, multi) {
  const box = el("div", "chips");
  for (const [id, label] of items) {
    const button = el("button", "chip", label);
    button.type = "button";
    const on = multi ? id === "open" && onlyOpen : current === id;
    if (on) button.classList.add("on");
    button.addEventListener("click", () => onPick(id));
    box.append(button);
  }
  return box;
}

function renderSources() {
  const root = document.querySelector("#view-sources");
  root.replaceChildren(el("h2", "page-title", "信源"), el("p", "note", "可以暂停、修改、加一条。改动记在这台浏览器。夜间抓取仍走内置的全国平台，不会因为你在这里改了网址就换入口。"));
  const totals = placeCounts();
  root.append(sourceForm());
  for (const group of ["省级聚合", "国家与跨省", "医院补抓"]) {
    const rows = allSources().filter((source) => source.layer === group);
    if (!rows.length) continue;
    root.append(el("h3", "kicker", group));
    const grid = el("div", "grid two");
    for (const source of rows) {
      const card = el("article", "source");
      const head = el("div", "row");
      head.append(el("h3", "", source.name));
      const pause = el("button", source.on ? "btn ink" : "btn line", source.on ? "监测中" : "已暂停");
      pause.type = "button";
      pause.addEventListener("click", () => {
        desk.sourceOff = source.on ? [...desk.sourceOff, source.id] : desk.sourceOff.filter((id) => id !== source.id);
        saveDesk();
        renderSources();
      });
      head.append(pause);
      card.append(head, el("p", "meta", `${source.region} · 机会 ${sourceCount(source, totals)}`));
      const note = el("textarea", "field");
      note.value = source.note;
      note.rows = 2;
      note.addEventListener("change", () => saveSource(source, { note: note.value }));
      card.append(note);
      const url = el("input", "field");
      url.value = source.url;
      url.placeholder = "网址";
      url.addEventListener("change", () => saveSource(source, { url: url.value.trim() }));
      card.append(url);
      const actions = el("div", "row");
      if (source.url) {
        const link = el("a", "", "打开站点");
        link.href = source.url;
        link.target = "_blank";
        link.rel = "noreferrer";
        actions.append(link);
      }
      const remove = el("button", "btn ghost", "移出");
      remove.type = "button";
      remove.addEventListener("click", () => {
        if (source.mine) desk.extraSources = desk.extraSources.filter((item) => item.id !== source.id);
        else desk.sourceGone = [...desk.sourceGone, source.id];
        saveDesk();
        renderSources();
      });
      actions.append(remove);
      card.append(actions);
      grid.append(card);
    }
    root.append(grid);
  }
}

function sourceForm() {
  const form = el("form", "filters");
  form.append(el("h3", "serif", "加一个信源"));
  const name = el("input", "field");
  name.placeholder = "名称，例如渭南公共资源交易中心";
  name.required = true;
  const url = el("input", "field");
  url.placeholder = "https://";
  const region = el("input", "field");
  region.placeholder = "地区";
  region.value = "陕西";
  const layer = document.createElement("select");
  layer.className = "field";
  for (const [id, label] of [["省级聚合", "省级聚合"], ["国家与跨省", "国家与跨省"], ["医院补抓", "医院补抓"]]) {
    const option = el("option", "", label);
    option.value = id;
    layer.append(option);
  }
  const submit = el("button", "btn ink", "加入");
  submit.type = "submit";
  form.append(name, url, region, layer, submit);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!name.value.trim()) return;
    desk.extraSources.push({ id: uid(), layer: layer.value, name: name.value.trim(), region: region.value.trim() || "未填", url: url.value.trim(), note: "你加的信源。", on: true, mine: true });
    saveDesk();
    renderSources();
  });
  return form;
}

function renderWords() {
  const root = document.querySelector("#view-words");
  root.replaceChildren(el("h2", "page-title", "词库"), el("p", "note", "词后面第一个数字是标题命中条数。这些公告如果本来就是机会，总数不会再加一遍。只有写着「新计入」的，机会总数才会变多。勾成排除的，会从机会里拿掉。"));
  for (const pack of [...new Set(allWords().map((word) => word.pack))]) {
    root.append(el("h3", "kicker", pack));
    const box = el("div", "chips");
    for (const word of allWords().filter((item) => item.pack === pack)) {
      const hits = notices.filter((item) => item.title.toLowerCase().includes(word.text.toLowerCase()));
      const added = word.exclude ? 0 : hits.filter((item) => isChance(item) && !item.chance).length;
      const removed = word.exclude && word.on ? hits.filter((item) => item.chance).length : 0;
      const mark = word.mine ? (removed ? ` · 从机会拿掉 ${removed}` : added ? ` · 新计入 ${added}` : hits.length ? " · 本来就在机会里" : "") : "";
      const button = el("button", word.on ? "chip on" : "chip", `${word.on ? "" : "已停 "}${word.text}  ${hits.length}${mark}`);
      button.type = "button";
      button.addEventListener("click", () => {
        if (word.mine) {
          word.on = !word.on;
          desk.extraWords = desk.extraWords.map((item) => (item.id === word.id ? word : item));
        } else desk.wordOff = word.on ? [...desk.wordOff, word.id] : desk.wordOff.filter((id) => id !== word.id);
        saveDesk();
        renderWords();
        renderDesk();
      });
      box.append(button);
      if (word.mine) {
        const edit = el("button", "chip", "改");
        edit.type = "button";
        edit.addEventListener("click", () => {
          const next = window.prompt("改这个词", word.text);
          if (!next || !next.trim()) return;
          word.text = next.trim();
          desk.extraWords = desk.extraWords.map((item) => (item.id === word.id ? word : item));
          saveDesk();
          renderWords();
          renderDesk();
        });
        const remove = el("button", "chip", "删");
        remove.type = "button";
        remove.addEventListener("click", () => {
          desk.extraWords = desk.extraWords.filter((item) => item.id !== word.id);
          saveDesk();
          renderWords();
          renderDesk();
        });
        box.append(edit, remove);
      }
    }
    root.append(box);
  }
  const form = el("form", "filters");
  const text = el("input", "field");
  text.placeholder = "例如：城市医疗集团";
  text.required = true;
  const pack = el("input", "field");
  pack.placeholder = "分组";
  pack.value = "自定";
  const exclude = el("label", "check");
  const box = document.createElement("input");
  box.type = "checkbox";
  exclude.append(box, "排除");
  const submit = el("button", "btn ink", "加词");
  submit.type = "submit";
  form.append(text, pack, exclude, submit);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = text.value.trim();
    if (!value) return;
    desk.extraWords.push({ id: uid(), pack: pack.value.trim() || "自定", text: value, exclude: box.checked, on: true, mine: true });
    saveDesk();
    renderWords();
    renderDesk();
  });
  root.append(form);
}

function renderHospitals() {
  const root = document.querySelector("#view-hospitals");
  root.replaceChildren(el("h2", "page-title", "目标医院"), el("p", "note", "可以改名称、城市、官网和备注，也可以移出。改动记在这台浏览器。"));
  const adopt = el("button", "btn ink", "从线索收录采购人");
  adopt.type = "button";
  adopt.addEventListener("click", () => {
    const have = new Set(allHospitals().map((item) => item.name));
    let added = 0;
    for (const item of chances()) {
      const name = item.buyer || "";
      if (!/医院|卫生院|医共体/.test(name) || have.has(name)) continue;
      have.add(name);
      desk.extraHospitals.push({ id: uid(), name, province: item.province || "陕西", city: item.region || "", site: "", note: "从线索里的采购人收进来。", mine: true });
      added += 1;
    }
    saveDesk();
    renderHospitals();
    adopt.replaceWith(el("p", "note", added ? `新收了 ${added} 家` : "采购人都已经在名单里"));
  });
  root.append(adopt);
  for (const hospital of allHospitals()) {
    const article = el("article", "hospital");
    const name = el("input", "field");
    name.value = hospital.name;
    const place = el("input", "field");
    place.value = `${hospital.province} ${hospital.city}`.trim();
    const site = el("input", "field");
    site.value = hospital.site;
    site.placeholder = "官网，可空";
    const note = el("input", "field");
    note.value = hospital.note;
    const save = el("button", "btn line", "保存修改");
    save.type = "button";
    save.addEventListener("click", () => {
      const [provinceName, ...rest] = place.value.trim().split(/\s+/);
      saveHospital(hospital, { name: name.value.trim() || hospital.name, province: provinceName || hospital.province, city: rest.join(""), site: site.value.trim(), note: note.value.trim() });
      renderHospitals();
    });
    const remove = el("button", "btn ghost", "移出");
    remove.type = "button";
    remove.addEventListener("click", () => {
      if (hospital.mine) desk.extraHospitals = desk.extraHospitals.filter((item) => item.id !== hospital.id);
      else desk.hospitalGone = [...desk.hospitalGone, hospital.id];
      saveDesk();
      renderHospitals();
    });
    article.append(name, place, site, note, el("div", "row"));
    article.lastChild.append(save, remove);
    if (hospital.site) {
      const link = el("a", "", "医院官网");
      link.href = hospital.site;
      link.target = "_blank";
      link.rel = "noreferrer";
      article.append(link);
    }
    root.append(article);
  }
  const form = el("form", "filters");
  form.append(el("h3", "serif", "加一家医院"));
  const name = el("input", "field");
  name.placeholder = "医院全称";
  name.required = true;
  const place = el("input", "field");
  place.placeholder = "省份 城市";
  place.value = "陕西";
  const site = el("input", "field");
  site.placeholder = "官网，可空";
  const note = el("input", "field");
  note.placeholder = "为什么盯这家";
  const submit = el("button", "btn ink", "加入名单");
  submit.type = "submit";
  form.append(name, place, site, note, submit);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!name.value.trim()) return;
    const [provinceName, ...rest] = place.value.trim().split(/\s+/);
    desk.extraHospitals.push({ id: uid(), name: name.value.trim(), province: provinceName || "陕西", city: rest.join(""), site: site.value.trim(), note: note.value.trim() || "手工加入。", mine: true });
    saveDesk();
    renderHospitals();
  });
  root.append(form);
}

function renderQual() {
  const root = document.querySelector("#view-qual");
  const done = QUAL.filter((_, index) => qualOn[index]).length;
  root.replaceChildren(el("h2", "page-title", "资质备忘"), el("p", "note", `已备 ${done} / ${QUAL.length}。HRP 和通用 ERP 大多只要入场券。影像、心电才会要器械证。等保测评是另一门生意。`));
  let group = "";
  for (const [index, [name, title, detail]] of QUAL.entries()) {
    if (name !== group) {
      group = name;
      root.append(el("h3", "kicker", group));
    }
    const label = el("label", "checkline");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = Boolean(qualOn[index]);
    input.addEventListener("change", () => {
      qualOn[index] = input.checked;
      localStorage.setItem("biao-qual", JSON.stringify(qualOn));
      renderQual();
    });
    const text = el("span");
    text.append(el("span", "", title), el("span", "meta", detail));
    text.firstChild.style.display = "block";
    text.lastChild.style.display = "block";
    label.append(input, text);
    root.append(label);
  }
}

function scan(button) {
  button.disabled = true;
  button.textContent = "正在巡检";
  window.setTimeout(() => {
    button.disabled = false;
    button.textContent = "立即巡检";
    renderDesk();
    boot.hidden = false;
    boot.textContent = "巡检用的是已经抓到的公告，浏览器里不会再去翻省站。工作日早上会自动再抓一次。";
  }, 500);
}

document.querySelector("#scan").addEventListener("click", (event) => scan(event.currentTarget));
const find = document.querySelector("#find");
document.querySelector("#search").addEventListener("submit", (event) => {
  event.preventDefault();
  query = find.value.trim();
  show("desk");
});
find.addEventListener("input", () => {
  query = find.value.trim();
  if (view !== "desk") show("desk");
  else renderDesk();
});
document.querySelector("#only").addEventListener("click", () => setOnlyChance(!onlyChance));

for (const [id, label] of NAV) {
  const button = el("button", "", label);
  button.type = "button";
  button.dataset.view = id;
  button.addEventListener("click", () => show(id));
  nav.append(button);
}

try {
  const [metaRes, dataRes] = await Promise.all([fetch("data/meta.json"), fetch("data/notices.json")]);
  if (!metaRes.ok || !dataRes.ok) throw new Error(`数据没有读到（${metaRes.status} / ${dataRes.status}）`);
  meta = await metaRes.json();
  notices = await dataRes.json();
  boot.hidden = true;
  renderDesk();
  renderLeads();
  renderSources();
  renderWords();
  renderHospitals();
  renderQual();
  show("desk");
} catch (error) {
  boot.hidden = false;
  boot.textContent = `台面没有转起来：${error instanceof Error ? error.message : "读取失败"}`;
}
