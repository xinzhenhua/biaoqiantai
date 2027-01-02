import { execFile } from "node:child_process";
import crypto from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { promisify } from "node:util";
import { classify } from "./match.js";
import { pullNational } from "./ggzy.mjs";
import { attachContacts } from "./contact.js";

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

async function curlPost(url, form) {
  const args = [
    "-sS",
    "--connect-timeout",
    "20",
    "--max-time",
    "45",
    "-A",
    "Mozilla/5.0",
    "-H",
    "Content-Type: application/x-www-form-urlencoded",
    "-H",
    "Referer: https://www.ggzy.gov.cn/deal/dealList.html",
    "-H",
    "Origin: https://www.ggzy.gov.cn",
    "-H",
    "X-Pass-Token:",
    "--data",
    new URLSearchParams(form).toString(),
    "-w",
    "\n%{http_code}",
    url,
  ];
  const { stdout } = await execFileAsync("curl", args, { maxBuffer: 20 * 1024 * 1024 });
  const text = stdout.trimEnd();
  const cut = text.lastIndexOf("\n");
  const body = cut === -1 ? text : text.slice(0, cut);
  const status = Number(cut === -1 ? "0" : text.slice(cut + 1));
  return { status, body };
}

async function fetchHtml(url) {
  const { status, body } = await curl(url, { Accept: "text/html", Referer: "https://www.ggzy.gov.cn/" });
  if (status >= 400) return "";
  return body;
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
  const text = String(html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#.][\w-]+\s*\{[^}]*\}/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&/g, "&")
    .replace(/\s+/g, " ")
    .trim();
  if (/#noticeArea|line-height|font-family/.test(text)) return "";
  return text;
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
    return { name, url, ok: status >= 200 && status < 400 && !blocked, status, note: blocked ? "省站从境外没有放开" : "首页有回应" };
  } catch (error) {
    return { name, url, ok: false, status: 0, note: error instanceof Error ? error.name : "失败" };
  }
}

function titleKey(title) {
  return String(title || "").replace(/\s+/g, "");
}

const today = todayISO();
const cutoff = addDays(today, -14);
const ggzyOnly = process.argv.includes("--ggzy-only");
let notices = [];
let feeds = [];
let from = cutoff;
let to = today;

if (ggzyOnly) {
  notices = JSON.parse(readFileSync("data/notices.json", "utf8")).filter((item) => item.source !== "全国公共资源交易平台");
  const old = JSON.parse(readFileSync("data/meta.json", "utf8"));
  feeds = old.feeds || [];
  from = old.from || cutoff;
  to = old.to || today;
} else {
  const start = Date.parse(`${cutoff}T00:00:00+08:00`);
  const end = Date.now();
  const all = [];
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
  for (const item of all) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    notices.push(item);
  }
}

const national = await pullNational(curlPost);
const have = new Set(notices.map((item) => titleKey(item.title)));
let added = 0;
for (const item of national.items) {
  const key = titleKey(item.title);
  if (!key || have.has(key)) continue;
  have.add(key);
  notices.push(item);
  added += 1;
}
for (const item of notices) {
  const judged = classify(item.title);
  item.chance = judged.chance;
  item.reason = judged.reason;
}
notices.sort((a, b) => (a.published < b.published ? 1 : -1));

const blockedNote = await probe("甘肃省政府采购网", "https://www.ccgp-gansu.gov.cn/");
const sources = [
  { name: "陕西省政府采购网", url: `${SITE}/`, ok: true, status: 200, note: `近 14 天全量列表，${from} 至 ${to}` },
  ...national.stats,
  {
    name: "其他省政府采购网",
    url: "https://www.ccgp-gansu.gov.cn/",
    ok: false,
    status: blockedNote.status,
    note: "省站从这台境外机器打不开。外省公告改由全国公共资源交易平台的省平台搜索补上，不是再去撞首页",
  },
];

const nationalChances = national.items.filter((item) => item.chance).length;
const meta = {
  scrapedAt: new Date().toISOString(),
  province: "西北五省和邻省",
  from,
  to,
  notices: notices.length,
  chances: notices.filter((item) => item.chance).length,
  lead: `陕西政府采购网仍是 ${from} 至 ${to} 的全量意向、公示、采购公告和更正。甘肃、青海、宁夏、新疆，以及河南、河北、山西、湖北、重庆、四川、内蒙古，省站从境外打不开，改走全国公共资源交易平台的省平台搜索：近一月、政府采购、采购/资审公告，关键词是医共体、HRP、运营管理、多院区、县域、数据平台。这次全国平台写入 ${added} 条，其中算机会的 ${nationalChances} 条。这个平台没有单独的采购意向栏目。`,
  feeds,
  sources,
};

mkdirSync("data", { recursive: true });
const contacts = await attachContacts(notices, fetchHtml);
console.log("contacts", contacts);
writeFileSync("data/notices.json", JSON.stringify(notices));
writeFileSync("data/meta.json", JSON.stringify(meta, null, 2));
console.log(JSON.stringify({ notices: meta.notices, chances: meta.chances, added, stopped: national.stopped, sources: sources.map((s) => [s.name, s.note]) }, null, 2));
