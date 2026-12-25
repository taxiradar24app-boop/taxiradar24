// Academia TaxiRadar24 · 03.03.09 — Audioteca compartida DEMO / PRO
// Los controles nativos, sus fuentes y lógica permanecen en los componentes.
import styled from "styled-components";

const color = (key) => ({ theme }) => theme.academyUI.colors[key];
const layout = (key) => ({ theme }) => theme.academyUI.layout[key];

export const PageWrapper = styled.div`
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 100vh;
  background: ${color("background")};
  color: ${color("text")};
  padding: clamp(24px, 4vw, 48px) ${layout("gutter")} 64px;
`;

export const PageContainer = styled.div`
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  max-width: ${layout("maxWidth")};
  margin: 0 auto;
`;

export const PageTitle = styled.h1`
  color: ${color("text")};
  font-size: clamp(1.9rem, 3.8vw, 2.85rem);
  line-height: 1.14;
  letter-spacing: -0.035em;
  font-weight: 800;
  margin: 0 0 12px;
  overflow-wrap: anywhere;
`;

export const IntroText = styled.p`
  max-width: 82ch;
  margin: 0 0 clamp(22px, 3vw, 32px);
  color: ${color("textSecondary")};
  font-size: 1rem;
  line-height: 1.65;
`;

export const RateBar = styled.div`
  box-sizing: border-box;
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
  width: fit-content;
  max-width: 100%;
  margin: 0 0 24px;
  padding: 8px 10px;
  border: 1px solid ${color("border")};
  border-radius: 12px;
  background: ${color("surface")};
`;

export const RateLabel = styled.span`
  color: ${color("textSecondary")};
  font-weight: 650;
  font-size: .9rem;
  margin: 0 4px;
`;

export const RateButton = styled.button`
  box-sizing: border-box;
  min-height: 44px;
  min-width: 52px;
  border: 1px solid ${({ theme, active }) => theme.academyUI.colors[active ? "primary" : "border"]};
  background: ${({ theme, active }) => theme.academyUI.colors[active ? "primarySoft" : "surface"]};
  color: ${({ theme, active }) => theme.academyUI.colors[active ? "primarySoftText" : "textSecondary"]};
  padding: 8px 13px;
  border-radius: 9px;
  cursor: pointer;
  font: inherit;
  font-size: .9rem;
  font-weight: 750;

  &:hover { border-color: ${color("primary")}; }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; }
`;

export const AudioGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(14px, 2vw, 22px);
  align-items: stretch;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const AudioCard = styled.div`
  box-sizing: border-box;
  position: relative;
  min-width: 0;
  min-height: 190px;
  background: ${({ theme, locked }) => theme.academyUI.colors[locked ? "surfaceAlt" : "surface"]};
  color: ${color("text")};
  border: 1px solid ${color("border")};
  padding: clamp(16px, 2vw, 24px);
  border-radius: 16px;
  box-shadow: ${({ theme, locked }) => locked ? "none" : theme.academyUI.shadow.card};
  display: flex;
  flex-direction: column;
  gap: 12px;
  /* Se conserva la restricción de interacción de las tarjetas bloqueadas. */
  pointer-events: ${({ locked }) => locked ? "none" : "auto"};
  transition: border-color .16s ease, box-shadow .16s ease;

  &:focus-within {
    border-color: ${color("focus")};
  }
  @media (prefers-reduced-motion: reduce) { transition: none; }
`;

export const AudioTitle = styled.h3`
  color: ${color("text")};
  margin: 0;
  font-size: clamp(1.05rem, 1.55vw, 1.2rem);
  font-weight: 750;
  line-height: 1.4;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
`;

export const AudioDescription = styled.p`
  color: ${color("textSecondary")};
  margin: 0;
  font-size: .95rem;
  line-height: 1.65;
  flex-grow: 1;
  overflow-wrap: anywhere;
`;

export const AudioMeta = styled.p`
  color: ${color("textMuted")};
  margin: 0;
  font-size: .875rem;
  line-height: 1.5;
  strong { color: ${color("primarySoftText")}; font-weight: 800; }
  span { overflow-wrap: anywhere; }
`;

// Indicador visual del porcentaje ya calculado y guardado por AudioScreen.
export const AudioProgress = styled.progress`
  appearance: none;
  -webkit-appearance: none;
  display: block;
  width: 100%;
  height: 7px;
  border: 0;
  border-radius: 999px;
  margin: 0 0 2px;
  background: ${color("surfaceAlt")};
  overflow: hidden;
  color: ${color("primary")};
  accent-color: ${color("primary")};

  &::-webkit-progress-bar {
    background: ${color("surfaceAlt")};
    border-radius: 999px;
  }
  &::-webkit-progress-value {
    background: ${color("primary")};
    border-radius: 999px;
  }
  &::-moz-progress-bar {
    background: ${color("primary")};
    border-radius: 999px;
  }
`;

export const AudioPlayer = styled.audio`
  box-sizing: border-box;
  display: block;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  height: 54px;
  border-radius: 999px;
  margin-top: 2px;
  color-scheme: ${({ theme }) => theme.mode === "dark" ? "dark" : "light"};

  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; }
`;

export const LockedOverlay = styled.div`
  position: absolute;
  inset: 0;
  border-radius: inherit;
`;

export const LockedBadge = styled.div`
  position: relative;
  align-self: flex-start;
  box-sizing: border-box;
  max-width: 100%;
  margin-top: auto;
  padding: 7px 12px;
  border: 1px solid ${color("border")};
  border-radius: 8px;
  background: ${color("surface")};
  color: ${color("textSecondary")};
  font-size: .8rem;
  font-weight: 750;
  line-height: 1.4;
  overflow-wrap: anywhere;
`;

export const StatusText = styled.p`
  box-sizing: border-box;
  color: ${({ theme, error }) => theme.academyUI.colors[error ? "danger" : "textSecondary"]};
  background: ${({ theme, error }) => theme.academyUI.colors[error ? "dangerSoft" : "surfaceAlt"]};
  border: 1px solid ${color("border")};
  border-radius: 9px;
  padding: 9px 12px;
  font-size: .875rem;
  line-height: 1.5;
  margin: 0;
  overflow-wrap: anywhere;
`;

export const ManualLoadButton = styled.button`
  box-sizing: border-box;
  min-height: 44px;
  width: fit-content;
  max-width: 100%;
  border: 1px solid ${color("border")};
  background: ${color("primarySoft")};
  color: ${color("primarySoftText")};
  padding: 9px 15px;
  border-radius: 9px;
  cursor: pointer;
  font: inherit;
  font-size: .9rem;
  font-weight: 750;

  &:hover { border-color: ${color("primary")}; }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; }
  @media (max-width: 420px) { width: 100%; }
`;

export const CTABox = styled.div`
  box-sizing: border-box;
  margin: 32px 0 0;
  padding: clamp(18px, 3vw, 28px);
  border: 1px solid ${color("border")};
  border-radius: 16px;
  background: ${color("surfaceAlt")};
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
`;

export const CTAText = styled.p`
  flex: 1 1 20rem;
  margin: 0;
  color: ${color("textSecondary")};
  font-size: 1rem;
  line-height: 1.65;
  strong { color: ${color("text")}; font-weight: 750; }
`;

export const CTAButton = styled.button`
  box-sizing: border-box;
  min-height: 44px;
  max-width: 100%;
  background: ${color("primary")};
  color: ${color("primaryText")};
  border: 1px solid ${color("primary")};
  padding: 12px 18px;
  border-radius: 10px;
  cursor: pointer;
  font: inherit;
  font-size: .95rem;
  font-weight: 750;
  &:hover { background: ${color("primaryHover")}; }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; }
  @media (max-width: 600px) { width: 100%; }
`;
