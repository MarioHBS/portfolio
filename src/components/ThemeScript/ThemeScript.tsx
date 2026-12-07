"use client";

// Aplica o tema salvo antes da primeira pintura. No HTML gerado o <script> é executável; quando o
// React o recria no navegador (troca de idioma, 404 em desenvolvimento) ele nunca roda, então vira
// bloco de dados para não gerar aviso. Padrão do guia "preventing-flash-before-hydration" do Next.
export default function ThemeScript() {
  return (
    // eslint-disable-next-line @next/next/no-sync-scripts -- precisa bloquear a pintura (sem flash de tema)
    <script
      src="/theme-init.js"
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
    />
  );
}
