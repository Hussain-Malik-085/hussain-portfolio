export const themeKey = "portfolio-theme";

export const initializeTheme = `
  try {
    if (localStorage.getItem(${JSON.stringify(themeKey)}) === "light") {
      document.documentElement.dataset.theme = "light";
    }
  } catch {}
`;
