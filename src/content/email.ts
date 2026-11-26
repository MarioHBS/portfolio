/**
 * Ofuscação do e-mail de contato (D-008). Protege só contra coleta ingênua: quem decodifica o
 * base64 invertido lê o endereço. `user` e `domain` são ASCII (o esquema garante), então `btoa` basta.
 */

/** Roda no servidor: o endereço nunca vai ao HTML em claro. */
export function encodeEmail(email: { user: string; domain: string }): string {
  const reversed = [...`${email.user}@${email.domain}`].reverse().join("");
  return btoa(reversed);
}

/** Roda no navegador (e nos testes). Devolve `null` se não for base64 ou não resultar em `x@y`. */
export function decodeEmail(encoded: string): string | null {
  try {
    const address = [...atob(encoded)].reverse().join("");
    return /^[^@\s]+@[^@\s]+$/.test(address) ? address : null;
  } catch {
    return null;
  }
}
