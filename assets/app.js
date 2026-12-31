const STAGE = {
  intent: "采购意向",
  preview: "采购前公示",
  tender: "采购公告",
  correction: "更正",
};

const RANK = { intent: 4, preview: 3, tender: 2, correction: 1 };

const stagesEl = document.querySelector("#stages");
const listEl = document.querySelector("#list");
const onlyEl = document.querySelector("#only");
const qEl = document.querySelector("#q");
let stage = "all";
let notices = [];

function yuan(n) {
  if (n == null) return "";
  return `${n} 万`;
}

function renderSources(meta) {
  const box = document.querySelector("#sources");
  box.replaceChildren(
    ...meta.sources.map((source) => {
      const el = document.createElement("span");
      el.className = source.ok ? "ok" : "bad";
      el.textContent = `${source.name} · ${source.ok ? "列表已抓" : source.note}`;
      return el;
    }),
  );
  document.querySelector("#lead").textContent =
    `陕西 ${meta.from} 至 ${meta.to} 的意向、公示、采购公告和更正，按标题和意向明细筛选。抓到 ${meta.notices} 条，其中机会 ${meta.chances} 条。其余省站这次没有放开列表。`;
}

function line(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
}

function render() {
  const q = qEl.value.trim();
  const rows = notices
    .filter((item) => (onlyEl.checked ? item.chance : true))
    .filter((item) => (stage === "all" ? true : item.stage === stage))
    .filter((item) => !q || `${item.title}${item.buyer}${item.region}${item.summary}`.includes(q))
    .sort((a, b) => RANK[b.stage] - RANK[a.stage] || (a.published < b.published ? 1 : -1));
  document.querySelector("#count").textContent = `当前 ${rows.length} 条`;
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
      const when = item.deadline ? ` · ${item.stage === "intent" ? "预计" : "时间"} ${item.deadline}` : "";
      article.append(
        heading,
        line("p", "meta", `${STAGE[item.stage]} · ${item.region || "陕西"} · ${item.buyer || "采购人未写"}${money ? " · " + money : ""} · ${item.published}${when}`),
        line("p", "why", item.reason),
      );
      if (item.summary) article.append(line("p", "sum", item.summary));
      return article;
    }),
  );
}

for (const [id, label] of [["all", "全部阶段"], ...Object.entries(STAGE)]) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.className = id === "all" ? "on" : "";
  button.addEventListener("click", () => {
    stage = id;
    for (const el of stagesEl.children) el.classList.toggle("on", el === button);
    render();
  });
  stagesEl.append(button);
}
onlyEl.addEventListener("change", render);
qEl.addEventListener("input", render);

const [meta, data] = await Promise.all([
  fetch("data/meta.json").then((res) => res.json()),
  fetch("data/notices.json").then((res) => res.json()),
]);
notices = data;
renderSources(meta);
render();
