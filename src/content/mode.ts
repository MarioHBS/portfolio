/**
 * Modo conservador do site (D-012, ADR-007): liga só quando `SITE_CONSERVATIVE_MODE` vale `true`
 * (depois de `trim` e minúsculas). Ausente, vazio ou qualquer outro valor deixa desligado.
 * Roda só em código de servidor, no build; a variável não tem o prefixo `NEXT_PUBLIC_`.
 */
export function isConservativeMode(env: Record<string, string | undefined> = process.env): boolean {
  return env.SITE_CONSERVATIVE_MODE?.trim().toLowerCase() === "true";
}
