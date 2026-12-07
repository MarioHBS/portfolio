"use client";

import { useTranslations } from "next-intl";
import { useLayoutEffect, useSyncExternalStore } from "react";
import styles from "./ThemeToggle.module.css";

type Mode = "system" | "light" | "dark";

const ORDER: Mode[] = ["system", "light", "dark"];
const STORAGE_KEY = "theme";
const CHANGE_EVENT = "themechange";

function readMode(): Mode {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function applyMode(mode: Mode) {
  try {
    if (mode === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // Sem armazenamento (modo privado, por exemplo): a escolha vale só nesta página.
  }
  if (mode === "system") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.dataset.theme = mode;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Cicla sistema → claro → escuro → sistema. Antes de montar (`null`) o rótulo é neutro. */
export default function ThemeToggle() {
  const t = useTranslations("Common.theme");
  const mode = useSyncExternalStore<Mode | null>(subscribe, readMode, () => null);
  const label = mode ? `${t("label")} · ${t(mode)}` : t("label");

  // A troca de idioma recria o <html> sem o data-theme e o theme-init.js não roda de novo:
  // reaplica a escolha salva antes da pintura.
  useLayoutEffect(() => {
    const stored = readMode();
    if (stored !== "system") document.documentElement.dataset.theme = stored;
  }, []);

  function cycle() {
    const current = mode ?? "system";
    applyMode(ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]);
  }

  return (
    <button type="button" className={styles.button} onClick={cycle} aria-label={label}>
      {label}
    </button>
  );
}
