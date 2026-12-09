const LOCAL_URL = "http://localhost:3000";

/**
 * Endereço público do site, sem barra final (spec 008, §4.1). Lido no build.
 * `SITE_URL` vence; na Vercel vale o domínio de produção do projeto. Na Vercel, sem nenhum dos
 * dois, o build falha: um preview nunca publica endereço local.
 */
export function resolveSiteUrl(env: Record<string, string | undefined> = process.env): string {
  const explicit = env.SITE_URL?.trim();
  if (explicit) return parseSiteUrl(explicit);
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return parseSiteUrl(`https://${vercel}`);
  if (env.VERCEL === "1") {
    throw new Error("Sem SITE_URL nem VERCEL_PROJECT_PRODUCTION_URL no build da Vercel (spec 008, §4.1).");
  }
  return LOCAL_URL;
}

function parseSiteUrl(value: string): string {
  const invalid = new Error(`SITE_URL inválida: "${value}". Use https://host, sem caminho.`);
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw invalid;
  }
  const secure = url.protocol === "https:" || (url.protocol === "http:" && url.hostname === "localhost");
  if (!secure || url.pathname !== "/" || url.search || url.hash || url.username || url.password) throw invalid;
  return url.origin;
}
