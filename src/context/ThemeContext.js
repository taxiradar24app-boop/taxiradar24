// src/context/ThemeContext.js
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { lightTheme, darkTheme } from "./../Styles/themes";
import {
  SYSTEM_DARK_QUERY,
  isThemePreference,
  persistThemePreference,
  readThemePreference,
  resolveThemeMode,
} from "./themePreference";

export const ThemeContext = createContext();
export const useThemeMode = () => useContext(ThemeContext);

function getBrowserStorage() {
  try { return typeof window !== "undefined" ? window.localStorage : null; }
  catch { return null; }
}

function getSystemMode() {
  try {
    return typeof window !== "undefined" && window.matchMedia?.(SYSTEM_DARK_QUERY)?.matches
      ? "dark"
      : "light";
  } catch { return "light"; }
}

export const ThemeProvider = ({ children }) => {
  // El valor se lee antes del primer render para no sobrescribir la preferencia al iniciar.
  const [preference, setPreference] = useState(() => readThemePreference(getBrowserStorage()));
  const [systemMode, setSystemMode] = useState(getSystemMode);
  const mode = resolveThemeMode(preference, systemMode);
  const theme = mode === "dark" ? darkTheme : lightTheme;

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined;
    const media = window.matchMedia(SYSTEM_DARK_QUERY);
    const handleChange = (event) => setSystemMode(event.matches ? "dark" : "light");
    handleChange(media);

    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", handleChange);
      return () => media.removeEventListener("change", handleChange);
    }
    if (typeof media.addListener === "function") {
      media.addListener(handleChange);
      return () => media.removeListener(handleChange);
    }
    return undefined;
  }, []);

  useEffect(() => {
    try { persistThemePreference(getBrowserStorage(), preference, mode); }
    catch (err) { console.warn("No se pudo guardar el modo de tema:", err); }
  }, [preference, mode]);

  // tr24-theme-sync: sincroniza el navegador con el selector existente.
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.setAttribute("data-tr24-theme", mode);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme.academyUI.colors.background);
  }, [mode, theme]);

  const setThemePreference = useCallback((next) => {
    if (isThemePreference(next)) setPreference(next);
  }, []);

  // API antigua: alterna entre light y dark, incluso si estaba seleccionado sistema.
  const toggleTheme = useCallback(() => {
    setPreference((current) => resolveThemeMode(current, systemMode) === "light" ? "dark" : "light");
  }, [systemMode]);

  // mode sigue siendo únicamente light o dark, como antes. preference es el nuevo selector.
  const value = useMemo(() => ({
    mode, toggleTheme, theme, preference, setThemePreference,
  }), [mode, toggleTheme, theme, preference, setThemePreference]);

  return (
    <ThemeContext.Provider value={value}>
      <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
