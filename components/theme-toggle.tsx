"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { themeKey } from "@/lib/theme";

const themeEvent = "portfolio-theme-change";

function subscribe(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key !== themeKey && event.key !== null) return;
    document.documentElement.dataset.theme = event.newValue === "light" ? "light" : "dark";
    onChange();
  }

  window.addEventListener(themeEvent, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(themeEvent, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function isLight() {
  return document.documentElement.dataset.theme === "light";
}

export function ThemeToggle() {
  const light = useSyncExternalStore(subscribe, isLight, () => false);

  function toggle() {
    const nextTheme = isLight() ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem(themeKey, nextTheme);
    } catch {
      // The current page still supports switching when storage is unavailable.
    }
    window.dispatchEvent(new Event(themeEvent));
  }

  return (
    <button type="button" className="theme-toggle" role="switch" aria-checked={light} aria-label="Light mode" onClick={toggle}>
      <span className="theme-track" aria-hidden="true">
        <span className="theme-thumb" />
        <Moon size={15} strokeWidth={1.75} />
        <Sun size={15} strokeWidth={1.75} />
      </span>
    </button>
  );
}
