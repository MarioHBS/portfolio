/**
 * Contagem de visitas (D-013, spec 008, §4.5): só em build na Vercel. `SITE_ANALYTICS=true` existe
 * para os testes. Fora disso, o pacote carregaria em desenvolvimento um script de outro host.
 */
export function isAnalyticsEnabled(env: Record<string, string | undefined> = process.env): boolean {
  return env.VERCEL === "1" || env.SITE_ANALYTICS === "true";
}
