"use client";

import { memo, useEffect, useState } from "react";

declare global {
  var updateDOM: () => void;
}

type ColorSchemePreference = "system" | "dark" | "light";

const STORAGE_KEY = "nextjs-blog-starter-theme";
const modes: ColorSchemePreference[] = ["system", "dark", "light"];

const LABELS: Record<ColorSchemePreference, string> = {
  system: "자동",
  light: "라이트",
  dark: "다크",
};

export const NoFOUCScript = (storageKey: string) => {
  const [SYSTEM, DARK, LIGHT] = ["system", "dark", "light"];

  const modifyTransition = () => {
    const css = document.createElement("style");
    css.textContent = "*,*:after,*:before{transition:none !important;}";
    document.head.appendChild(css);

    return () => {
      getComputedStyle(document.body);
      setTimeout(() => document.head.removeChild(css), 1);
    };
  };

  const media = matchMedia(`(prefers-color-scheme: ${DARK})`);

  window.updateDOM = () => {
    const restoreTransitions = modifyTransition();
    const mode = localStorage.getItem(storageKey) ?? SYSTEM;
    const systemMode = media.matches ? DARK : LIGHT;
    const resolvedMode = mode === SYSTEM ? systemMode : mode;
    const classList = document.documentElement.classList;
    if (resolvedMode === DARK) classList.add(DARK);
    else classList.remove(DARK);
    document.documentElement.setAttribute("data-mode", mode);
    restoreTransitions();
  };
  window.updateDOM();
  media.addEventListener("change", window.updateDOM);
};

let updateDOM: () => void;

export const ThemeToggle = () => {
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<ColorSchemePreference>(
    () =>
      ((typeof localStorage !== "undefined"
        ? localStorage.getItem(STORAGE_KEY)
        : null) ?? "system") as ColorSchemePreference,
  );

  useEffect(() => {
    updateDOM = window.updateDOM;
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        setMode(e.newValue as ColorSchemePreference);
      }
    };
    addEventListener("storage", onStorage);
    setMounted(true);
    return () => removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, mode);
    if (typeof window !== "undefined" && typeof window.updateDOM === "function") {
      window.updateDOM();
    }
  }, [mode]);

  const handleModeSwitch = () => {
    const index = modes.indexOf(mode);
    setMode(modes[(index + 1) % modes.length]);
  };

  return (
    <button
      type="button"
      suppressHydrationWarning
      onClick={handleModeSwitch}
      aria-label="화면 테마 전환 (자동 / 다크 / 라이트)"
      className="mono border border-rule px-2.5 py-1 text-[11px] tracking-[0.12em] text-ink-3 transition-colors hover:border-stamp hover:text-stamp"
    >
      {mounted ? LABELS[mode] : "자동"}
    </button>
  );
};

const Script = memo(() => (
  <script
    dangerouslySetInnerHTML={{
      __html: `(${NoFOUCScript.toString()})('${STORAGE_KEY}')`,
    }}
  />
));

export const ThemeSwitcher = () => {
  return <Script />;
};
