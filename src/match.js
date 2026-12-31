const PRODUCT = [
  "医共体",
  "HRP",
  "ERP",
  "业务财务",
  "数据平台",
  "集成平台",
  "智慧医院",
  "智慧医疗",
  "HIS",
  "EMR",
  "电子病历",
  "医院信息系统",
  "数字化医院",
  "全面预算",
  "信息化",
  "信息系统",
  "软件",
];

const NOISE = ["救护车", "腹腔镜", "磁共振", "心电", "医用气体", "医疗废物", "灭菌", "食堂", "餐饮", "电梯", "空调", "消防", "被服", "物业", "污水", "眼科设备", "教学设备"];

function hits(text, words) {
  const lower = text.toLowerCase();
  return words.filter((word) => lower.includes(word.toLowerCase()));
}

export function classify(title) {
  const text = String(title || "").replace(/工业和信息化部/g, "");
  const found = hits(text, PRODUCT);
  const noise = hits(text, NOISE);
  const software = found.filter((word) => !["医共体"].includes(word));
  if (!found.length || (noise.length && software.length === 0)) {
    return { chance: false, reason: noise.length ? "设备或后勤，不是软件项目" : "标题里没有信息化或管理系统", tags: [] };
  }
  return { chance: true, reason: `命中 ${found.slice(0, 3).join("、")}`, tags: found };
}
