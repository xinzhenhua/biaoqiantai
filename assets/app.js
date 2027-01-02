const STAGE = {
  intent: "采购意向",
  preview: "采购前公示",
  tender: "采购公告",
  correction: "公告更正",
};

const RANK = { intent: 4, preview: 3, tender: 2, correction: 1 };
const PLACES = ["陕西", "甘肃", "青海", "宁夏", "新疆"];

const stagesEl = document.querySelector("#stages");
const placesEl = document.querySelector("#places");
const listEl = document.querySelector("#list");
const onlyEl = document.querySelector("#only");
const qEl = document.querySelector("#q");
let stage = "all";
let place = "all";
let notices = [];

function yuan(n) {
  if (n == null) return "";
  return `${n} 万`;
}

function readableSummary(text) {
  const summary = String(text || "").replace(/\s+/g, " ").trim();
  if (!summary || /#noticeArea|line-height|font-family|\{[^}]{8,}\}/.test(summary)) return "";
  return summary;
}

function line(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
}

function contactLine(item) {
  const text = item.contact || (item.stage === "intent" ? "采购意向不写电话，等正式公告" : "公告没写联系方式");
  const el = document.createElement("p");
  el.className = "who";
  const url = (text.match(/https?:\/\/\S+/) || [])[0];
  if (!url) {
    el.textContent = text;
    return el;
  }
  el.append(text.slice(0, text.indexOf(url)));
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.textContent = "打开原文";
  el.append(link);
  return el;
}

function renderSources(meta) {
  const box = document.querySelector("#sources");
  box.replaceChildren(
    ...meta.sources.map((source) => {
      const el = document.createElement("span");
      el.className = source.ok ? "ok" : "bad";
      el.textContent = `${source.name} · ${source.note}`;
      return el;
    }),
  );
  document.querySelector("#lead").textContent = meta.lead || "";
}

function paintWatch() {
  const chances = notices.filter((item) => item.chance);
  const byPlace = Object.fromEntries(PLACES.map((name) => [name, 0]));
  const byStage = Object.fromEntries(Object.keys(STAGE).map((name) => [name, 0]));
  for (const item of chances) {
    if (byPlace[item.province] != null) byPlace[item.province] += 1;
    if (byStage[item.stage] != null) byStage[item.stage] += 1;
  }
  document.querySelector("#figure").textContent = String(chances.length);
  document.querySelector("#split").textContent = Object.entries(STAGE)
    .map(([id, label]) => `${label} ${byStage[id]}`)
    .join("   ");
  for (const el of document.querySelectorAll("[data-count]")) {
    const n = byPlace[el.dataset.count] || 0;
    el.textContent = String(n);
    el.closest(".station").classList.toggle("quiet", n === 0);
  }
  for (const el of document.querySelectorAll(".station")) el.classList.toggle("on", el.dataset.place === place);
}

function render() {
  const q = qEl.value.trim();
  const rows = notices
    .filter((item) => (onlyEl.checked ? item.chance : true))
    .filter((item) => (stage === "all" ? true : item.stage === stage))
    .filter((item) => (place === "all" ? true : item.province === place))
    .filter((item) => !q || `${item.title}${item.buyer}${item.region}${item.summary}${item.contact || ""}`.includes(q))
    .sort((a, b) => RANK[b.stage] - RANK[a.stage] || (a.published < b.published ? 1 : -1));
  document.querySelector("#count").textContent = place === "all" && stage === "all" && !q ? "" : `当前 ${rows.length} 条`;
  document.querySelector("#hint").textContent =
    stage === "correction" ? "公告更正不是新项目。已经发出的采购公告改了时间、预算或需求，才列在这里。" : "";
  paintWatch();
  if (!rows.length) {
    listEl.replaceChildren(line("p", "empty", "这组条件下没有公告。"));
    return;
  }
  listEl.replaceChildren(
    ...rows.map((item) => {
      const article = document.createElement("article");
      const heading = document.createElement("h2");
      const link = document.createElement("a");
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = item.title;
      heading.append(link);
      const money = yuan(item.budgetWan);
      const when = item.deadline ? ` · ${item.stage === "intent" ? "预计" : "截止"} ${item.deadline}` : "";
      const placeText = [item.province, item.region].filter(Boolean).join(" · ");
      const who = item.buyer || item.source || "";
      article.append(
        heading,
        line(
          "p",
          "meta",
          `${STAGE[item.stage] || item.stage} · ${placeText || "地区未写"}${who ? " · " + who : ""}${money ? " · " + money : ""} · ${item.published}${when}`,
        ),
      );
      if (item.chance || item.contact) article.append(contactLine(item));
      const summary = readableSummary(item.summary);
      const why = item.stage === "correction" ? `这是公告更正，不是新项目。${item.reason}` : item.reason;
      if (why || summary) {
        const more = document.createElement("details");
        more.className = "card-more";
        const summaryEl = document.createElement("summary");
        summaryEl.textContent = "为什么留在台上";
        more.append(summaryEl);
        if (why) more.append(line("p", "why", why));
        if (summary) more.append(line("p", "sum", summary));
        article.append(more);
      }
      return article;
    }),
  );
}

function selectStage(id, button) {
  stage = id;
  for (const el of stagesEl.children) el.classList.toggle("on", el === button);
  render();
}

function selectPlace(id) {
  place = place === id ? "all" : id;
  for (const el of placesEl.children) el.classList.toggle("on", (el.dataset.place || "all") === place);
  render();
}

for (const [id, label] of [["all", "全部阶段"], ...Object.entries(STAGE)]) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.className = id === "all" ? "on" : "";
  button.addEventListener("click", () => selectStage(id, button));
  stagesEl.append(button);
}

for (const [id, label] of [["all", "全国"], ...PLACES.map((name) => [name, name])]) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.place = id;
  button.textContent = label;
  button.className = id === "all" ? "on" : "";
  button.addEventListener("click", () => selectPlace(id === "all" ? "all" : id));
  placesEl.append(button);
}

for (const el of document.querySelectorAll(".station")) {
  el.addEventListener("click", () => selectPlace(el.dataset.place));
}

onlyEl.addEventListener("change", render);
qEl.addEventListener("input", render);

const [meta, data] = await Promise.all([
  fetch("data/meta.json").then((res) => res.json()),
  fetch("data/notices.json").then((res) => res.json()),
]);
notices = data;
const scanned = meta.scrapedAt ? new Date(meta.scrapedAt) : null;
document.querySelector("#asof").textContent = scanned
  ? `上次巡检 ${new Intl.DateTimeFormat("zh-CN", { timeZone: "Asia/Shanghai", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(scanned)} · ${meta.from} 至 ${meta.to}`
  : "";
renderSources(meta);
render();
