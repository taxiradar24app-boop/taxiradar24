// ======================================================================
// 🎨 TAXIRADAR24 — THEME SYSTEM (FINAL PRO)
// ======================================================================

/* =====================================================
🛠 TOOLS ZONE (NO ROMPE NADA — EXTENSIÓN DEL THEME)
===================================================== */

const toolsStyles = {
  colors: {
    brand: "#00A8F3",
    brandStrong: "#0094DA",
    brandSoft: "rgba(0,168,243,0.16)",

    accent: "#00F5FF",

    success: "#10A37F",
    warning: "#FFC83D",
    danger: "#FF5C7A",

    bgCard: "rgba(10,22,40,0.92)",
    bgPanel: "#10233D",

    textStrong: "#FFFFFF",
  },

  gradients: {
    brand: "linear-gradient(135deg, #00A8F3 0%, #00F5FF 100%)",
  },

  table: {
    headBg: "#102742",
    rowHover: "rgba(0,168,243,0.08)",
  },

  pills: {
    info: {
      bg: "rgba(0,168,243,0.14)",
      color: "#6FDBFF",
    },
    success: {
      bg: "rgba(16,163,127,0.14)",
      color: "#6EE7B7",
    },
    warning: {
      bg: "rgba(255,200,61,0.14)",
      color: "#FFD978",
    },
  },

  status: {
    onTime: "#10A37F",
    delayed: "#FFC83D",
    landed: "#00A8F3",
    tubo: "#00F5FF",
    canceled: "#FF5C7A",
  },
};

/* =====================================================
🎨 PALETA BASE GLOBAL
===================================================== */

export const baseColors = {
  backBlue: "rgba(10, 15, 30, 0.55)",
  blue: "#162c66",
  blueSoft: "#0b1f3b",
  blueDeep: "#0A1528",
  blueSoftText: "#0a7d9c",

  green: "#10a37f",
  greenLight: "#2ce3b5",
  greeLogo: "#58E63D",
  yellow: "#FFC83D",

  // 🔥 Tools (por si lo necesitas global)
  toolsOrange: "#ff6a00",
  toolsOrangeSoft: "#ff8c33",
  toolsOrangeDark: "#cc5500",

  white: "#ffffff",
  black: "#000000",

  grey: "#9ca3af",
  greyLight: "#e5e7eb",
  greyDark: "#404552",

  success: "#10a37f",
  warning: "#f59e0b",
  danger: "#dc2626",

  academy: {
    surface: "#0e1a33",
    surfaceSoft: "#132447",
    surfaceLight: "#1a2f55",

    textMain: "#e6edf7",
    textSoft: "#b9c3d6",
    textMuted: "#9ca3af",

    accentKey: "#FFC83D",
    accentAcademy: "#10a37f",
  },
};

/* =====================================================
🧱 TOKENS COMPARTIDOS
===================================================== */

const sharedSpacing = {
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  xxl: "48px",
};

const sharedFontSizes = {
  xs: "0.8125rem",
  sm: "0.9375rem",
  md: "1rem",
  lg: "1.125rem",
  xl: "1.75rem",
  xxl: "2.25rem",
  hero: "2.75rem",
};

const sharedFontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  heavy: 800,
};

const sharedLineHeights = {
  tight: 1.15,
  heading: 1.22,
  title: 1.28,
  body: 1.65,
  relaxed: 1.75,
};

const sharedLetterSpacings = {
  tighter: "-0.03em",
  tight: "-0.02em",
  normal: "-0.01em",
  wide: "0em",
};

const sharedRadius = {
  sm: "8px",
  md: "14px",
  lg: "20px",
  xl: "28px",
  pill: "999px",
};

const sharedBreakpoints = {
  mobile: "480px",
  tablet: "768px",
  desktop: "1024px",
};

const sharedTypography = {
  family:
    '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
};

const sharedEffects = {
  glassBlur: "14px",
  glassBorderLight: "1px solid rgba(255,255,255,0.14)",
  glassBorderDark: "1px solid rgba(255,255,255,0.08)",
};

/* =====================================================
ACADEMIA — SISTEMA VISUAL 03.03.01
Tokens aislados: no modifican colors, pro, tools ni los estilos heredados.
===================================================== */
const academyUIShared = {
  radius: { sm: "8px", md: "12px", lg: "18px", xl: "24px" },
  layout: {
    maxWidth: "1260px",
    gutter: "clamp(16px, 3vw, 36px)",
    headerHeight: "76px",
  },
  typography: {
    heading: "clamp(2.5rem, 5.3vw, 4.8rem)",
    section: "clamp(1.65rem, 3vw, 2.15rem)",
    body: "1rem",
  },
};

export const academyUILight = {
  ...academyUIShared,
  colors: {
    background: "#f5f5f5",
    surface: "#ffffff",
    surfaceAlt: "#ededed",
    text: "#111111",
    textReading: "#171717",
    textSecondary: "#303030",
    textMuted: "#454545",
    border: "#d7d7d7",
    primary: "#2563eb",
    primaryHover: "#1d4ed8",
    primaryText: "#ffffff",
    primarySoft: "#e9f1ff",
    primarySoftText: "#1d4ed8",
    success: "#15733e",
    successSoft: "#e4f6ed",
    warning: "#95600a",
    warningSoft: "#fff0d4",
    danger: "#b91c1c",
    dangerSoft: "#fee2e2",
    focus: "#2563eb",
    heroBg: "#222222",
    heroText: "#ffffff",
    heroMuted: "#e5e5e5",
    module: {
      blue: { bg: "#e5eeff", fg: "#1d4ed8" },
      violet: { bg: "#f0e9ff", fg: "#6940ba" },
      cyan: { bg: "#ddf6f9", fg: "#10657a" },
      green: { bg: "#dcf4e8", fg: "#167043" },
      amber: { bg: "#fff0d4", fg: "#95600a" },
      slate: { bg: "#e9e9e9", fg: "#484848" },
    },
  },
  shadow: {
    card: "0 6px 24px rgba(0, 0, 0, 0.06)",
    elevated: "0 16px 42px rgba(0, 0, 0, 0.12)",
  },
};

export const academyUIDark = {
  ...academyUIShared,
  colors: {
    background: "#0b0b0b",
    surface: "#191919",
    surfaceAlt: "#262626",
    text: "#ffffff",
    textReading: "#f2f2f2",
    textSecondary: "#e5e5e5",
    textMuted: "#c7c7c7",
    border: "#383838",
    primary: "#e5e5e5",
    primaryHover: "#ffffff",
    primaryText: "#171717",
    primarySoft: "#303030",
    primarySoftText: "#ededed",
    success: "#72d8a2",
    successSoft: "#163c32",
    warning: "#ffd082",
    warningSoft: "#4a3927",
    danger: "#fca5a5",
    dangerSoft: "#502a35",
    focus: "#e5e5e5",
    heroBg: "#222222",
    heroText: "#ffffff",
    heroMuted: "#e5e5e5",
    module: {
      blue: { bg: "#303030", fg: "#ededed" },
      violet: { bg: "#382f55", fg: "#b6a0f7" },
      cyan: { bg: "#1c4451", fg: "#71d8df" },
      green: { bg: "#1a493b", fg: "#72d8a2" },
      amber: { bg: "#4a3927", fg: "#ffd082" },
      slate: { bg: "#2e2e2e", fg: "#cccccc" },
    },
  },
  shadow: {
    card: "0 6px 24px rgba(0, 0, 0, 0.15)",
    elevated: "0 16px 42px rgba(0, 0, 0, 0.32)",
  },
};

/* =====================================================
☀️ LIGHT THEME
===================================================== */

export const lightTheme = {
  mode: "light",
  academyUI: academyUILight,
  colors: { ...baseColors },

  background: "#f5f7fb",
  pageBg: "rgba(10, 15, 30, 0.55)",
  topbar: "#edf2f7",
  border: "rgba(0,0,0,0.08)",
  card: "#ffffff",
  cardAlt: "#f5f8fc",

  text: "#111827",
  textSoft: "#4b5563",
  textMuted: "#6b7280",

  pro: {
    background: "#f7fafc",
    pageBg: "rgba(10, 15, 30, 0.55)",
    topbar: "#e9eef4",
    card: "#ffffff",
    cardAlt: "#f1f5fa",
    border: "rgba(0,0,0,0.08)",

    text: "#111827",
    textSoft: "#4b5563",
    textMuted: "#6b7280",
  },

  spacing: sharedSpacing,
  fontSizes: sharedFontSizes,
  fontWeights: sharedFontWeights,
  lineHeights: sharedLineHeights,
  letterSpacings: sharedLetterSpacings,
  borderRadius: sharedRadius,
  breakpoints: sharedBreakpoints,
  typography: sharedTypography,
  effects: sharedEffects,

  shadows: {
    card: "0 8px 24px rgba(15, 23, 42, 0.08)",
    menu: "0 18px 44px rgba(15, 23, 42, 0.14)",
    glass: "0 12px 40px rgba(15, 23, 42, 0.12)",
    highlight: "0 10px 30px rgba(16, 163, 127, 0.12)",
  },

  glass: {
    bg: "rgba(255,255,255,0.68)",
    bgSoft: "rgba(255,255,255,0.52)",
    border: "1px solid rgba(255,255,255,0.7)",
    text: "#111827",
  },

  // 🔥 NUEVO (TOOLS)
  tools: toolsStyles,
};

/* =====================================================
🌙 DARK THEME
===================================================== */

export const darkTheme = {
  mode: "dark",
  academyUI: academyUIDark,
  colors: { ...baseColors },

  background: "#0b1220",
  pageBg: "#0f1a2b",
  topbar: "#112034",
  border: "rgba(255,255,255,0.07)",
  card: "#13263f",
  cardAlt: "#0f1e34",

  text: "#e8edf3",
  textSoft: "#b7c3d0",
  textMuted: "#8fa1b6",

  pro: {
    background: "#0b1220",
    pageBg: "#0f1a2b",
    topbar: "#112034",

    card: "#13263f",
    cardAlt: "#0f1e34",
    border: "rgba(255,255,255,0.07)",

    text: "#e8edf3",
    textSoft: "#b7c3d0",
    textMuted: "#8fa1b6",
  },

  spacing: sharedSpacing,
  fontSizes: sharedFontSizes,
  fontWeights: sharedFontWeights,
  lineHeights: sharedLineHeights,
  letterSpacings: sharedLetterSpacings,
  borderRadius: sharedRadius,
  breakpoints: sharedBreakpoints,
  typography: sharedTypography,
  effects: sharedEffects,

  shadows: {
    card: "0 10px 26px rgba(0,0,0,0.40)",
    menu: "0 18px 48px rgba(0,0,0,0.55)",
    glass: "0 16px 40px rgba(0,0,0,0.35)",
    highlight: "0 12px 34px rgba(16, 163, 127, 0.18)",
  },

  glass: {
    bg: "rgba(8, 19, 37, 0.58)",
    bgSoft: "rgba(13, 32, 51, 0.42)",
    border: "1px solid rgba(255,255,255,0.08)",
    text: "#e8edf3",
  },

  // 🔥 NUEVO (TOOLS)
  tools: toolsStyles,
};

/* =====================================================
EXPORT
===================================================== */

const themes = {
  light: lightTheme,
  dark: darkTheme,
};

export default themes;