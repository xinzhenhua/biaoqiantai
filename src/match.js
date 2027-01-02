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
  "多院区",
  "运营管理",
  "县域",
  "财务",
  "物资",
];

const SOFT_WORDS = new Set([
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
  "多院区",
  "信息化",
  "信息系统",
  "软件",
]);

const HARD = /设备|耗材|饮片|保洁|物业|废物|消防|后勤|冷藏|体检车|保养|维修|污水|电梯|食堂|餐饮|救护车|腹腔镜|灭菌|试剂|被服|空调|磁共振|心电|教学设备|眼科/;
const SOFT_RE = /信息化|信息系统|软件|数智|智慧|数据平台|互联互通|一张网|云资源|审方|系统建设|系统升级|系统购置|HRP|HIS|EMR|电子病历|财务管理|物资管理/;

export const SEARCH_WORDS = ["医共体", "HRP", "运营管理", "多院区", "县域", "数据平台", "财务", "物资"];

function hits(text, words) {
  const lower = text.toLowerCase();
  return words.filter((word) => lower.includes(word.toLowerCase()));
}

export function classify(title) {
  const text = String(title || "").replace(/工业和信息化(?:部|厅|局|委员会|委)/g, "");
  const found = hits(text, PRODUCT);
  if (!found.length) return { chance: false, reason: "标题里没有信息化或管理系统", tags: [] };
  if (/维保/.test(text) || (/运维|运行维护|维护服务|维护项目/.test(text) && !/运维管理系统|运维管理平台/.test(text))) {
    return { chance: false, reason: "维保类，已排除", tags: found };
  }
  const specific = found.filter((word) => SOFT_WORDS.has(word));
  const soft = specific.length > 0 || SOFT_RE.test(text);
  if (HARD.test(text) && !soft) return { chance: false, reason: "设备或后勤，不是软件项目", tags: found };
  if (!soft) {
    return {
      chance: false,
      reason: found.includes("医共体") ? "医共体项目，但标题不是信息化或系统" : "只有“县域”或“运营管理”，看不出医院信息化",
      tags: found,
    };
  }
  return { chance: true, reason: `命中 ${found.slice(0, 3).join("、")}`, tags: found };
}
