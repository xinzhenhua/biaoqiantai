function plain(html) {
  return String(html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&/g, "&")
    .replace(/名\s*称/g, "名称")
    .replace(/地\s*址/g, "地址")
    .replace(/联\s*系\s*方\s*式/g, "联系方式")
    .replace(/联\s*系\s*电\s*话/g, "联系电话")
    .replace(/联\s*系\s*人/g, "联系人")
    .replace(/\s+/g, " ")
    .trim();
}

function section(text, startRe, endRe) {
  const start = startRe.exec(text);
  if (!start) return "";
  const rest = text.slice(start.index + start[0].length);
  const end = endRe.exec(rest);
  return (end ? rest.slice(0, end.index) : rest).slice(0, 420);
}

function phones(block) {
  if (!block) return [];
  const found = block.match(/1[3-9]\d{9}|0\d{2,3}-\d{7,8}/g) || [];
  return [...new Set(found)].filter((phone) => phone !== "029-96702");
}

function cleanName(name) {
  const text = String(name || "").trim();
  if (!text || phones(text).length) return "";
  return text;
}

function named(block, label) {
  if (!block) return "";
  const name = cleanName((block.match(/名称[:：]\s*(.+?)(?=\s+地址|\s+联系|$)/) || [])[1]);
  const person = cleanName((block.match(/联系人[:：]\s*(\S{1,20})/) || [])[1]);
  const phone = phones(block)[0] || "";
  if (!name && !person && !phone) return "";
  return [label, name, person, phone].filter(Boolean).join(" ");
}

function unitContact(text) {
  const name = cleanName((text.match(/采购单位名称[:：]\s*(.{2,40}?)(?=\s+采购单位联系人|\s+采购单位联系方式|$)/) || [])[1]);
  const person = cleanName((text.match(/采购单位联系人[:：]\s*(\S{1,20})/) || [])[1]);
  const phone = (text.match(/采购单位联系方式[:：]\s*(1[3-9]\d{9}|0\d{2,3}-\d{7,8})/) || [])[1] || "";
  if (!name && !person && !phone) return "";
  return ["采购人", name, person, phone].filter(Boolean).join(" ");
}

function originLink(html) {
  const source = String(html || "");
  const direct = source.match(/href="(https?:\/\/[^"]+)"[^>]*>\s*原文链接地址/);
  if (direct) return direct[1];
  const wrapped = source.match(/class=['"]detail_url['"][\s\S]{0,400}?href="(https?:\/\/[^"]+)"/);
  return wrapped ? wrapped[1] : "";
}

export function detailUrl(url) {
  return String(url || "").replace("/information/deal/html/a/", "/information/deal/html/b/");
}

export function extractContact(html) {
  const text = plain(html);
  const buyer = section(text, /1\s*[.．、]?\s*采购人信息/, /2\s*[.．、]?\s*采购代理/);
  const agent = section(text, /2\s*[.．、]?\s*采购代理机构信息/, /3\s*[.．、]?\s*项目联系/);
  const project = section(text, /3\s*[.．、]?\s*项目联系方式/, /相关附件|技术支持|\d{4}\s*年/);
  const parts = [];
  const buyerLine = named(buyer, "采购人");
  const agentLine = named(agent, "代理");
  if (buyerLine) parts.push(buyerLine);
  if (agentLine) parts.push(agentLine);
  const person = cleanName((project.match(/(?:项目)?联系人[:：]\s*(\S{1,20})/) || [])[1]);
  const phone = phones(project)[0] || "";
  if ((person || phone) && !(person && agentLine.includes(person))) parts.push(["项目", person, phone].filter(Boolean).join(" "));
  if (!parts.length) {
    const unit = unitContact(text);
    if (unit) parts.push(unit);
  }
  if (!parts.length) {
    const single = section(text, /1\s*[.．、]\s*采购人(?!信息)/, /2\s*[.．、]\s*财政|六、附件/);
    const org = cleanName((text.match(/一、项目信息[:：]\s*采购人[:：]\s*(.{2,40}?)(?=\s+项目名称)/) || [])[1]);
    const line = named(single, "采购人");
    if (line) parts.push(org && !line.includes(org) ? line.replace("采购人", `采购人 ${org}`) : line);
  }
  if (parts.length) return parts.join("；");
  const loosePerson = cleanName((text.match(/项目联系人[:：]\s*(\S{1,20})/) || [])[1]);
  const loosePhone = phones(section(text, /项目联系/, /相关附件|技术支持|\d{4}\s*年/))[0] || "";
  if (loosePerson || loosePhone) return ["项目", loosePerson, loosePhone].filter(Boolean).join(" ");
  const origin = originLink(html);
  if (origin) return `电话在原文：${origin}`;
  return "";
}

export async function attachContacts(notices, fetchHtml) {
  const urls = [...new Set(notices.filter((item) => item.chance && !item.contact).map((item) => item.url))];
  const found = new Map();
  let next = 0;
  async function worker() {
    while (next < urls.length) {
      const index = next;
      next += 1;
      const url = urls[index];
      try {
        const html = await fetchHtml(detailUrl(url));
        found.set(url, extractContact(html));
      } catch {
        found.set(url, "");
      }
    }
  }
  await Promise.all([worker(), worker(), worker()]);
  let filled = 0;
  for (const item of notices) {
    if (!found.has(item.url)) continue;
    item.contact = found.get(item.url);
    if (item.contact) filled += 1;
  }
  return { pages: urls.length, filled };
}
