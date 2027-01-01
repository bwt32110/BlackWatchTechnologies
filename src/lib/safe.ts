/** Small checks for everything that comes from outside. The database repeats the important ones. */

/** Where to go after log-in. Only a path on this site: "//evil.com", "/\evil.com" and "@evil.com" all fall back. */
export function safeNext(next: string | null | undefined, fallback = "/dashboard"): string {
  if (!next || !/^\/(?![/\\])/.test(next) || /[\\\u0000-\u001f]/.test(next)) return fallback;
  try {
    const u = new URL(next, "https://x.invalid");
    return u.origin === "https://x.invalid" ? u.pathname + u.search + u.hash : fallback;
  } catch {
    return fallback;
  }
}

/** A plain web link, or null. Never "javascript:", "data:" or a link with a hidden user name. */
export function webLink(raw: unknown): string | null {
  const s = typeof raw === "string" ? raw.trim() : "";
  if (!s || s.length > 400 || /[\s<>"']/.test(s)) return null;
  try {
    const u = new URL(s);
    return (u.protocol === "https:" || u.protocol === "http:") && !u.username && !u.password && u.hostname.includes(".") ? s : null;
  } catch {
    return null;
  }
}

/** Text from a form: always a string, trimmed, without control characters, never longer than max. */
export function text(raw: unknown, max: number): string {
  return (typeof raw === "string" ? raw : "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, max);
}

export const isUuid = (s: unknown): s is string =>
  typeof s === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s);

export const MAX_CV_BYTES = 4 * 1024 * 1024;

/**
 * Is this really a PDF, and a quiet one? The name and the type a browser sends can be faked, so the bytes are read.
 * PDFs that run scripts, start programs or carry other files inside are refused.
 */
export function checkPdf(bytes: Uint8Array): "ok" | "not_pdf" | "too_big" | "unsafe" {
  if (bytes.length > MAX_CV_BYTES) return "too_big";
  const body = new TextDecoder("latin1").decode(bytes);
  if (!body.startsWith("%PDF-") || !body.slice(-2048).includes("%%EOF")) return "not_pdf";
  // "#4a" style escapes can hide a name such as /JavaScript
  const names = body.replace(/#([0-9a-f]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
  return /\/(JavaScript|JS|Launch|EmbeddedFiles?|RichMedia|XFA|OpenAction\s*<<[^>]*\/S\s*\/(?!GoTo))\b/.test(names) ? "unsafe" : "ok";
}
