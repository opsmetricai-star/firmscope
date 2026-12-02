const local = /\/\/(localhost|127\.0\.0\.1)\b/;

/** A configured public address wins. A leftover localhost value never overrides a live request. */
export function pickSiteUrl(configured: string | undefined, host: string | null, proto: string | null) {
  if (configured && !local.test(configured)) return configured.replace(/\/+$/, "");
  if (host) return `${proto ?? (/^(localhost|127\.)/.test(host) ? "http" : "https")}://${host}`;
  return configured ?? "";
}
