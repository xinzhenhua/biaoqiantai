import type { ProbeHit } from "./engine.ts";

function isPublicHttp(raw: string) {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return false;
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (!host || host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) return false;
  if (host === "0.0.0.0" || host === "::1" || host.includes(":")) return false;
  const ipv4 = /^(\d+)\.(\d+)\.(\d+)\.(\d+)$/.exec(host);
  if (ipv4) {
    const a = Number(ipv4[1]);
    const b = Number(ipv4[2]);
    if (a === 10 || a === 127 || a === 0) return false;
    if (a === 169 && b === 254) return false;
    if (a === 192 && b === 168) return false;
    if (a === 172 && b >= 16 && b <= 31) return false;
  }
  return true;
}

export async function probeSources(urls: { id: string; url: string }[]): Promise<ProbeHit[]> {
  const rows = urls.slice(0, 8);
  return Promise.all(
    rows.map(async (row): Promise<ProbeHit> => {
      const started = Date.now();
      if (!isPublicHttp(row.url)) {
        return { id: row.id, ok: false, status: 0, ms: 0, title: "", error: "已拒绝非公开地址" };
      }
      try {
        const res = await fetch(row.url, {
          method: "GET",
          redirect: "follow",
          signal: AbortSignal.timeout(8000),
          headers: {
            "User-Agent": "Mozilla/5.0 (compatible; Biaoqiantai/1.0)",
            Accept: "text/html,application/xhtml+xml",
          },
        });
        let title = "";
        try {
          const reader = res.body?.getReader();
          if (reader) {
            const { value } = await reader.read();
            await reader.cancel().catch(() => undefined);
            if (value) {
              const text = new TextDecoder("utf-8", { fatal: false }).decode(value.slice(0, 6000));
              title = text.match(/<title[^>]*>([^<]{1,80})/i)?.[1]?.replace(/\s+/g, " ").trim() ?? "";
            }
          }
        } catch {
          title = "";
        }
        const ok = res.status >= 200 && res.status < 400;
        return { id: row.id, ok, status: res.status, ms: Date.now() - started, title, error: "" };
      } catch (error) {
        const message = error instanceof Error ? error.name : "失败";
        return { id: row.id, ok: false, status: 0, ms: Date.now() - started, title: "", error: message };
      }
    }),
  );
}
