// Aplica a escolha explícita de tema antes da primeira pintura (sem flash).
// Sem escolha salva, remove o atributo e vale o prefers-color-scheme do CSS.
try {
  var theme = localStorage.getItem("theme");
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
} catch {}
