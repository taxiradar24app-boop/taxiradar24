// Funciones puras para mantener la compatibilidad con el modo antiguo.
export const THEME_MODE_KEY = "themeMode";
export const THEME_PREFERENCE_KEY = "themeModePreference";
export const SYSTEM_DARK_QUERY = "(prefers-color-scheme: dark)";

export const isExplicitThemeMode = (mode) => mode === "light" || mode === "dark";
export const isThemePreference = (preference) =>
  isExplicitThemeMode(preference) || preference === "system";

export function readThemePreference(storage) {
  try {
    if (!storage) return "light";
    const mode = storage.getItem(THEME_MODE_KEY);
    return isExplicitThemeMode(mode) ? mode : "light";
  } catch {
    return "light";
  }
}

export function resolveThemeMode(preference, systemMode) {
  if (preference === "system") return systemMode === "dark" ? "dark" : "light";
  return isExplicitThemeMode(preference) ? preference : "light";
}

export function persistThemePreference(storage, preference, resolvedMode) {
  if (!storage || !isThemePreference(preference) || !isExplicitThemeMode(resolvedMode)) return;
  // themeMode conserva SIEMPRE light/dark para los consumidores anteriores.
  storage.setItem(THEME_MODE_KEY, resolvedMode);
  if (preference === "system") storage.setItem(THEME_PREFERENCE_KEY, "system");
  else storage.removeItem(THEME_PREFERENCE_KEY);
}
