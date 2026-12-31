import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { KEYWORDS, LEADS, SOURCES } from "./catalog.ts";
import {
  draftFromTitle,
  probeLabel,
  scoreLead,
  scriptFor,
  todayISO,
  windowOf,
  yuan,
  type Lead,
} from "./engine.ts";
import { probeSources } from "./probe.ts";

const STAGE_RANK = { research: 5, intent: 4, preview: 3, tender: 2, correction: 1, award: 0 };

function loadExtra(path: string | undefined): Lead[] {
  if (!path) return [];
  const text = readFileSync(path, "utf8");
  return text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => draftFromTitle(line));
}

function arg(name: string) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

const today = todayISO();
const extra = loadExtra(arg("--titles"));
const leads = [...LEADS, ...extra].filter((lead) => !lead.sample);
const rows = leads
  .map((lead) => ({ lead, score: scoreLead(lead, KEYWORDS, today), win: windowOf(lead, today) }))
  .filter((row) => !row.score.noise);

const open = rows
  .filter((row) => row.win === "open")
  .sort((a, b) => STAGE_RANK[b.lead.stage] - STAGE_RANK[a.lead.stage] || b.score.score - a.score.score);
const unknown = rows.filter((row) => row.win === "unknown").sort((a, b) => b.score.score - a.score.score);
const closed = rows.filter((row) => row.win === "closed");

const sources = SOURCES.filter((source) => source.url).slice(0, 8);
const probes = await probeSources(sources.map((source) => ({ id: source.id, url: source.url })));
const names = new Map(SOURCES.map((source) => [source.id, source.name]));

function block(title: string, list: typeof open) {
  if (!list.length) return `## ${title}\n\n无。\n`;
  return [
    `## ${title}`,
    "",
    ...list.map((row) => {
      const link = row.lead.url ? `[原文](${row.lead.url})` : "原文待核对";
      return [
        `### ${row.lead.title}`,
        "",
        `- ${row.lead.province}${row.lead.city ? " · " + row.lead.city : ""} · ${row.lead.buyer}`,
        `- ${yuan(row.lead.budgetYuan, row.lead.budgetEstimated)} · ${row.lead.deadline || "截止日未摘录"} · ${link}`,
        `- ${row.score.action}`,
        `- ${row.score.reason}`,
        "",
        "对接话术：",
        "",
        `> ${scriptFor(row.lead)}`,
        "",
      ].join("\n");
    }),
  ].join("\n");
}

const lines = [
  `# 标前简报 ${today}`,
  "",
  `还开着 ${open.length} 条，待核对 ${unknown.length} 条，已过期 ${closed.length} 条。`,
  "",
  block("今天先处理", open),
  block("先打开原文", unknown.slice(0, 8)),
  "## 信源探活",
  "",
  ...probes.map((probe) => `- ${names.get(probe.id) ?? probe.id}：${probeLabel(probe)}`),
  "",
  "政府网站经常拒绝机房访问。探活失败不等于没有公告。新标题写进 titles.txt，一行一条，再跑一次。",
  "",
];

const body = lines.join("\n");
mkdirSync("out", { recursive: true });
writeFileSync("out/latest.md", body);
writeFileSync(
  "out/latest.json",
  JSON.stringify(
    {
      date: today,
      open: open.length,
      unknown: unknown.length,
      closed: closed.length,
      probes,
    },
    null,
    2,
  ),
);
process.stdout.write(body);
