export type Province = "陕西" | "甘肃" | "青海" | "宁夏" | "新疆";

export type Stage = "research" | "intent" | "preview" | "tender" | "correction" | "award";

export type LeadStatus = "new" | "contact" | "proposal" | "bid" | "drop";

export type Layer = "province" | "national" | "hospital";

export type Window = "open" | "unknown" | "closed";

export interface Lead {
  id: string;
  title: string;
  buyer: string;
  province: Province;
  city: string;
  stage: Stage;
  budgetYuan: number | null;
  budgetEstimated: boolean;
  publishedOn: string;
  deadline: string;
  sourceId: string;
  url: string;
  summary: string;
  smeOnly: boolean;
  deviceBarrier: boolean;
  sample: boolean;
  verified: boolean;
  contact: string;
}

export interface Keyword {
  id: string;
  pack: string;
  text: string;
  weight: number;
  exclude: boolean;
}

export interface Source {
  id: string;
  name: string;
  layer: Layer;
  region: string;
  url: string;
  note: string;
}

export interface Hospital {
  id: string;
  name: string;
  province: Province;
  city: string;
  site: string;
  note: string;
}

export interface ProbeHit {
  id: string;
  ok: boolean;
  status: number;
  ms: number;
  title: string;
  error: string;
}

export interface ScanLog {
  at: string;
  hit: number;
  noise: number;
  unknown: number;
  probes: ProbeHit[];
}

export interface Score {
  score: number;
  noise: boolean;
  includes: string[];
  excludes: string[];
  action: string;
  reason: string;
}

export const PROVINCES: Province[] = ["陕西", "甘肃", "青海", "宁夏", "新疆"];

export const STAGE_LABEL: Record<Stage, string> = {
  research: "调研征集",
  intent: "采购意向",
  preview: "招标预告",
  tender: "正式招标",
  correction: "更正公告",
  award: "中标结果",
};

export const STATUS_LABEL: Record<LeadStatus, string> = {
  new: "新线索",
  contact: "已联系",
  proposal: "已交方案",
  bid: "准备投标",
  drop: "放弃",
};

const STAGE_BASE: Record<Stage, number> = {
  research: 46,
  intent: 36,
  preview: 24,
  tender: 16,
  correction: 10,
  award: 2,
};

export function todayISO() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function diffDays(from: string, to: string) {
  const a = Date.parse(`${from}T00:00:00+08:00`);
  const b = Date.parse(`${to.slice(0, 10)}T00:00:00+08:00`);
  return Math.round((b - a) / 86_400_000);
}

export function formatWhen(iso: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date(iso));
}

export function yuan(n: number | null, estimated = false) {
  if (n == null) return "预算未摘录";
  const wan = n / 10_000;
  const digits = wan >= 10 ? 10 : 100;
  const text = String(Math.round(wan * digits) / digits);
  return `${estimated ? "约 " : ""}${text} 万`;
}

export function normTitle(s: string) {
  return s.replace(/\s+/g, "").replace(/[【】[\]()（）]/g, "").toLowerCase();
}

export function uid(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function detectStage(title: string): Stage {
  if (/中标|成交公告|结果公告/.test(title)) return "award";
  if (/更正|变更公告|澄清/.test(title)) return "correction";
  if (/调研|方案征集|市场征集|意见征集|需求调查|征集公告/.test(title)) return "research";
  if (/意向/.test(title)) return "intent";
  if (/预告|招标计划|拟建/.test(title)) return "preview";
  return "tender";
}

export function guessProvince(text: string): Province {
  if (/新疆|乌鲁木齐|喀什|和田|伊犁|叶城|麦盖提|阿克苏/.test(text)) return "新疆";
  if (/青海|西宁|海东|格尔木|玉树/.test(text)) return "青海";
  if (/宁夏|银川|吴忠|灵武|石嘴山|固原|中卫/.test(text)) return "宁夏";
  if (/甘肃|兰州|天水|陇西|永昌|碌曲|七里河|白银|酒泉|张掖|武威|庆阳|平凉|定西/.test(text)) return "甘肃";
  return "陕西";
}

export function guessBuyer(title: string) {
  const m = title.match(/(.{2,40}?(?:医院|保健院|卫生院|卫健委|卫生健康委员会|医疗集团|医共体))/);
  return m?.[1]?.replace(/^【规则样例】/, "") ?? "待补充采购人";
}

export function windowOf(lead: Lead, today: string | null): Window {
  if (lead.stage === "award") return "closed";
  if (!today) return "unknown";
  const deadline = lead.deadline.slice(0, 10);
  if (lead.stage === "research" || lead.stage === "intent") {
    if (deadline && deadline < today) return "closed";
    return "open";
  }
  if (!deadline) return "unknown";
  return deadline >= today ? "open" : "closed";
}

function hit(text: string, word: string) {
  return text.toLowerCase().includes(word.toLowerCase());
}

export function scoreLead(lead: Lead, keywords: Keyword[], today: string | null): Score {
  const text = `${lead.title}\n${lead.buyer}`;
  const includes = keywords.filter((k) => !k.exclude && hit(text, k.text));
  const excludes = keywords.filter((k) => k.exclude && hit(text, k.text));
  const strong = includes.some((k) => k.weight >= 3);
  const noise = includes.length === 0 || (excludes.length > 0 && !strong);

  let score = STAGE_BASE[lead.stage];
  score += Math.min(28, includes.reduce((sum, k) => sum + k.weight * 4, 0));
  if (lead.smeOnly && !noise) score += 8;
  if (lead.deviceBarrier && !strong) score -= 18;
  if (lead.budgetYuan != null && !lead.budgetEstimated && lead.budgetYuan >= 300_000 && lead.budgetYuan <= 8_000_000) {
    score += 6;
  }
  if (lead.budgetYuan != null && lead.budgetYuan < 80_000) score -= 10;
  if (today && lead.deadline) {
    const days = diffDays(today, lead.deadline);
    const timed = lead.stage === "tender" || lead.stage === "preview" || lead.stage === "correction";
    if (days < 0 && timed) score -= 30;
    else if (days >= 0 && days <= 7 && (lead.stage === "tender" || lead.stage === "preview")) score += 10;
  }
  if (lead.sample) score -= 8;

  const names = includes.slice(0, 3).map((k) => k.text);
  const reason = noise
    ? excludes.length
      ? `排除词：${excludes.map((k) => k.text).join("、")}`
      : "没有命中产品词"
    : names.length
      ? `命中 ${names.join("、")}`
      : "命中词库";

  return { score, noise, includes: names, excludes: excludes.map((k) => k.text), action: actionFor(lead, noise, today), reason };
}

function actionFor(lead: Lead, noise: boolean, today: string | null) {
  if (noise && (lead.deviceBarrier || /等级保护测评|PACS|心电/.test(lead.title))) {
    return "先别单独投。这是器械或等保测评赛道，没有相应资质就不要占报名精力。";
  }
  if (noise) return "没命中你们的产品词。留在降噪里，不要派人跟。";
  const win = windowOf(lead, today);
  if (lead.deviceBarrier) {
    return "主体能跟，但影像、心电这类包要器械证。只谈非器械部分，并先看公告接不接受联合体。";
  }
  if (lead.stage === "research") {
    return lead.contact
      ? `按公告联系${lead.contact}，交一页方案摘要：多单位财务、物资和数据怎么互通。`
      : "这是最早的窗口。按公告把方案摘要送到信息科，不要等正式招标。";
  }
  if (lead.stage === "intent") return "预算已有、需求未定。用技术交流的名义联系采购单位，不要干等招标文件。";
  if (lead.stage === "preview") return "预告阶段先核对资质、CA 和是否接受联合体，同时约信息科。";
  if (lead.stage === "correction") return "先读更正了什么，再决定投标策略要不要改。";
  if (lead.stage === "award") return "记下中标方。以后做分包或联合体时，这是名单，不是新项目。";
  if (win === "closed") return "报名已过。当成本地案例，看谁中标，用来找集成商伙伴。";
  if (win === "unknown") return "截止日还没核到。先打开原文，确认还接不接受报名，再决定派不派人。";
  return "正式招标还开着。核对截止时间、CA 和信用记录，资格过得去再投。";
}

export function scriptFor(lead: Lead) {
  const who = lead.contact || "信息科或采购办";
  return `${lead.buyer}${who}您好，我们是西安的软件团队，做医院多单位数据互通和运营管理，包括医共体资源共享、HRP、财务物资资产一体化。看到贵院「${lead.title}」，希望约一次短交流，带一页方案摘要，不占用招标流程。方便的话请告知对接人。`;
}

export function draftFromTitle(title: string): Lead {
  const clean = title.trim();
  return {
    id: uid("m"),
    title: clean,
    buyer: guessBuyer(clean),
    province: guessProvince(clean),
    city: "",
    stage: detectStage(clean),
    budgetYuan: null,
    budgetEstimated: false,
    publishedOn: todayISO(),
    deadline: "",
    sourceId: "manual",
    url: "",
    summary: "手工录入。阶段和省份按标题自动判断，预算和截止日写在备注里。",
    smeOnly: /中小企业/.test(clean),
    deviceBarrier: /PACS|心电|影像|内镜|医疗器械/.test(clean),
    sample: false,
    verified: false,
    contact: /调研|方案征集|征集/.test(clean) ? "信息科" : "",
  };
}

export function probeLabel(hit: ProbeHit) {
  if (hit.status >= 200 && hit.status < 400) return "首页可打开";
  if (hit.status === 403 || hit.status === 412 || hit.status === 418 || hit.status === 429) {
    return "站点在，拒绝了自动访问";
  }
  if (hit.status === 405) return "站点在，不接受这次请求";
  if (hit.status >= 400) return `有回应 ${hit.status}`;
  return "超时或连不上";
}
