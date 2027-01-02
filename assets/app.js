import { MAP } from "./map.js?v=20270102e";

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
let showNoise = false;
let stage = "all";
let province = "all";
let query = "";
const qualOn = JSON.parse(localStorage.getItem("biao-qual") || "{}");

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

function chances() {
  return notices.filter((item) => item.chance);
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
    const button = el("button", on ? "station on" : "station", name);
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
  province = province === name ? "all" : name;
  renderDesk();
  const jump = document.querySelector("#jump");
  const today = document.querySelector("#today");
  jump?.classList.add("flash");
  today?.classList.add("flash");
  if (view === "leads") renderLeads();
}

function renderDesk() {
  const today = todayISO();
  const rows = chances()
    .filter((item) => province === "all" || item.province === province)
    .map((item) => ({ item, win: windowOf(item, today) }));
  const open = rows.filter((row) => row.win === "open").sort(byHeat);
  const unknown = rows.filter((row) => row.win === "unknown").sort(byHeat);
  const closed = rows.filter((row) => row.win === "closed").sort(byHeat);
  const early = open.filter((row) => row.item.stage === "intent" || row.item.stage === "preview").length;
  const soon = open.filter((row) => {
    const day = String(row.item.deadline || "").slice(0, 10);
    return day >= today && day <= addDays(today, 5);
  }).length;
  const heatN = rows.filter((row) => heatOf(row.item.title).level).length;
  const root = document.querySelector("#view-desk");
  root.replaceChildren();
  root.append(renderMap());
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
  now.append(el("h2", "section-title", "今天先处理"), el("p", "note", province === "all" ? "排序按阶段，不按金额。调研和意向压在正式招标前面。二次招标和废标后再来的用红线标出。" : `已切到${province}，列表已更新。再点一次该省取消。`));
  const list = el("div");
  if (!open.length) list.append(el("p", "note", province === "all" ? "眼下没有还开着的命中线索。" : `${province}眼下没有还开着的命中线索。`));
  else for (const row of open) list.append(leadArticle(row.item, today));
  now.append(list);
  main.append(now);
  if (unknown.length) {
    const box = el("section");
    box.append(el("h2", "section-title", "先打开原文"), el("p", "note", "词是对的，但截止日没摘到。没核对之前不要出差。"));
    const hold = el("div");
    for (const row of unknown.slice(0, 4)) hold.append(leadArticle(row.item, today));
    box.append(hold);
    main.append(box);
  }
  if (closed.length) {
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
  const rows = notices
    .filter((item) => (showNoise ? true : item.chance))
    .filter((item) => (stage === "all" ? true : item.stage === stage))
    .filter((item) => (province === "all" ? true : item.province === province))
    .filter((item) => (onlyOpen ? windowOf(item, today) !== "closed" : true))
    .filter((item) => !query || `${item.title}${item.buyer}${item.region}${item.contact || ""}`.includes(query))
    .sort((a, b) => heatOf(b.title).level - heatOf(a.title).level || RANK[b.stage] - RANK[a.stage] || (a.published < b.published ? 1 : -1));
  root.replaceChildren();
  const filters = el("div", "filters");
  const input = el("input", "field");
  input.placeholder = "医院、医共体、HRP";
  input.value = query;
  input.addEventListener("input", () => {
    query = input.value.trim();
    renderLeads();
  });
  filters.append(el("label", "", "在台账里找"), input);
  filters.append(chips([["all", "全部阶段"], ...Object.entries(STAGE).map(([id, [label]]) => [id, label])], stage, (id) => {
    stage = id;
    renderLeads();
  }));
  filters.append(chips([["all", "全部"], ...PLACES.map((name) => [name, name])], province, (id) => {
    province = id;
    renderLeads();
    if (view === "desk") renderDesk();
  }));
  filters.append(chips([["open", "还来得及跟"], ["noise", "看降噪"]], onlyOpen ? "open" : showNoise ? "noise" : "", (id) => {
    if (id === "open") onlyOpen = !onlyOpen;
    if (id === "noise") showNoise = !showNoise;
    renderLeads();
  }, true));
  root.append(filters);
  const split = el("div", "split");
  const list = el("div");
  if (!rows.length) list.append(el("p", "note", "这组条件下没有线索。关掉「还来得及跟」，或打开「看降噪」。"));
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
    const on = multi ? (id === "open" ? onlyOpen : id === "noise" ? showNoise : false) : current === id;
    if (on) button.classList.add("on");
    button.addEventListener("click", () => onPick(id));
    box.append(button);
  }
  return box;
}

function renderSources() {
  const root = document.querySelector("#view-sources");
  root.replaceChildren(el("h2", "page-title", "信源"), el("p", "note", "第一层是省级平台。省站从境外打不开的，用全国公共资源交易平台补。医院官网只补抓已经值得跟的目标。"));
  for (const group of ["省级聚合", "国家与跨省", "医院补抓"]) {
    root.append(el("h3", "kicker", group));
    const grid = el("div", "grid two");
    for (const [layer, name, region, url, note] of SOURCES.filter((row) => row[0] === group)) {
      const card = el("article", "source");
      card.append(el("h3", "", name), el("p", "meta", region), el("p", "action", note));
      if (url) {
        const link = el("a", "", "打开站点");
        link.href = url;
        link.target = "_blank";
        link.rel = "noreferrer";
        card.append(link);
      }
      grid.append(card);
    }
    root.append(grid);
  }
}

function renderWords() {
  const root = document.querySelector("#view-words");
  root.replaceChildren(el("h2", "page-title", "词库"), el("p", "note", "用产品词，不用「信息化」这种大词当主力。右边的数字是这次巡检里标题命中的条数。"));
  for (const [pack, words] of WORDS) {
    root.append(el("h3", "kicker", pack));
    const box = el("div", "chips");
    for (const word of words) {
      const n = notices.filter((item) => item.title.toLowerCase().includes(word.toLowerCase())).length;
      box.append(el("span", "chip on", `${word}  ${n}`));
    }
    root.append(box);
  }
}

function renderHospitals() {
  const root = document.querySelector("#view-hospitals");
  root.replaceChildren(el("h2", "page-title", "目标医院"), el("p", "note", "只放已经值得跟的医院。不要把西北每一家医院都加进来。"));
  for (const [name, provinceName, city, note] of HOSPITALS) {
    const article = el("article", "hospital");
    article.append(el("h3", "", name), el("p", "meta", `${provinceName} · ${city}`), el("p", "action", note));
    root.append(article);
  }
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
