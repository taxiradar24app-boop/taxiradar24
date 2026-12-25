// Academia TaxiRadar24 · 03.03.10 — Simulador unificado DEMO y PRO
import styled from "styled-components";

const color = (key) => ({ theme }) => theme.academyUI.colors[key];
const layout = (key) => ({ theme }) => theme.academyUI.layout[key];
const shadow = (key) => ({ theme }) => theme.academyUI.shadow[key];

export const Page = styled.div`
  /* Variables locales para los estilos de presentación que conserva el JSX. */
  --sim-text: ${color("text")};
  --sim-secondary: ${color("textSecondary")};
  --sim-muted: ${color("textMuted")};
  --sim-surface-alt: ${color("surfaceAlt")};
  --sim-border: ${color("border")};
  --sim-primary-soft: ${color("primarySoft")};
  --sim-primary-text: ${color("primarySoftText")};
  --sim-success: ${color("success")};
  --sim-success-soft: ${color("successSoft")};
  --sim-danger: ${color("danger")};
  --sim-danger-soft: ${color("dangerSoft")};

  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 100vh;
  background: ${color("background")};
  color: ${color("text")};
  padding: clamp(24px, 4vw, 48px) ${layout("gutter")} 64px;
`;

export const Shell = styled.div`
  width: 100%;
  min-width: 0;
  max-width: ${layout("maxWidth")};
  margin: 0 auto;
`;

export const Content = styled.div`
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
`;

export const HeroTitle = styled.h1`
  margin: 0 0 12px;
  color: ${color("text")};
  font-size: clamp(1.9rem, 3.8vw, 2.85rem);
  letter-spacing: -0.035em;
  font-weight: 800;
  line-height: 1.14;
  overflow-wrap: anywhere;
`;

export const HeroSub = styled.p`
  margin: 0 0 clamp(20px, 3vw, 28px);
  color: ${color("textSecondary")};
  font-size: 1rem;
  line-height: 1.65;
  max-width: 88ch;
`;

export const Card = styled.div`
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  background: ${color("surface")};
  color: ${color("text")};
  border: 1px solid ${color("border")};
  border-radius: 16px;
  padding: clamp(16px, 2.6vw, 28px);
  box-shadow: ${shadow("card")};
  overflow-wrap: anywhere;
`;

export const Row = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
  min-width: 0;
`;

export const Chip = styled.button`
  box-sizing: border-box;
  min-height: 76px;
  min-width: 0;
  max-width: 100%;
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid ${({ theme, active }) => theme.academyUI.colors[active ? "primary" : "border"]};
  background: ${({ theme, active }) => theme.academyUI.colors[active ? "primarySoft" : "surface"]};
  color: ${({ theme, active }) => theme.academyUI.colors[active ? "primarySoftText" : "text"]};
  font: inherit;
  font-weight: 700;
  line-height: 1.35;
  cursor: pointer;
  text-align: left;
  white-space: normal;

  &:hover:not(:disabled) {
    border-color: ${color("primary")};
  }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; }
  &:disabled {
    background: ${color("surfaceAlt")};
    color: ${color("textMuted")};
    border-color: ${color("border")};
    cursor: not-allowed;
  }
`;

export const CTA = styled.button`
  box-sizing: border-box;
  min-height: 44px;
  max-width: 100%;
  padding: 12px 18px;
  border-radius: 10px;
  border: 1px solid ${color("primary")};
  background: ${color("primary")};
  color: ${color("primaryText")};
  font: inherit;
  font-weight: 750;
  line-height: 1.4;
  cursor: pointer;
  white-space: normal;

  &:hover:not(:disabled) { background: ${color("primaryHover")}; }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; }
  &:disabled {
    border-color: ${color("border")};
    background: ${color("surfaceAlt")};
    color: ${color("textMuted")};
    cursor: not-allowed;
  }
  @media (max-width: 480px) { flex: 1 1 auto; }
`;

export const Ghost = styled.button`
  box-sizing: border-box;
  min-height: 44px;
  max-width: 100%;
  padding: 12px 16px;
  border-radius: 10px;
  border: 1px solid ${color("border")};
  background: ${color("surface")};
  color: ${color("text")};
  font: inherit;
  font-weight: 650;
  line-height: 1.4;
  cursor: pointer;
  white-space: normal;

  &:hover:not(:disabled) { border-color: ${color("primary")}; background: ${color("surfaceAlt")}; }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; }
  &:disabled {
    color: ${color("textMuted")};
    background: ${color("surfaceAlt")};
    cursor: not-allowed;
  }
  @media (max-width: 480px) { flex: 1 1 auto; }
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background: ${color("border")};
  margin: 20px 0;
`;

export const QMeta = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
  align-items: center;
  margin-bottom: 20px;
`;

export const QIndex = styled.div`
  color: ${color("primarySoftText")};
  background: ${color("primarySoft")};
  border-radius: 8px;
  padding: 6px 10px;
  font-weight: 750;
  font-size: .9rem;
  line-height: 1.35;
`;

export const QMetaRight = styled.div`
  color: ${color("textSecondary")};
  font-size: .9rem;
  font-weight: 600;
  line-height: 1.5;
`;

export const QText = styled.div`
  color: ${color("text")};
  font-size: clamp(1.15rem, 2.1vw, 1.4rem);
  font-weight: 700;
  line-height: 1.55;
  letter-spacing: -0.015em;
  max-width: 78ch;
  overflow-wrap: anywhere;
`;

export const Options = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
`;

export const Option = styled.button`
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 52px;
  display: block;
  text-align: left;
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid ${({ theme, selected, state }) => theme.academyUI.colors[state === "correct" ? "success" : state === "wrong" ? "danger" : selected ? "primary" : "border"]};
  background: ${({ theme, selected, state }) => theme.academyUI.colors[state === "correct" ? "successSoft" : state === "wrong" ? "dangerSoft" : selected ? "primarySoft" : "surface"]};
  color: ${({ theme, selected, state }) => theme.academyUI.colors[state === "correct" ? "success" : state === "wrong" ? "danger" : selected ? "primarySoftText" : "text"]};
  font: inherit;
  font-weight: 500;
  line-height: 1.65;
  cursor: pointer;
  white-space: normal;
  overflow-wrap: anywhere;

  strong {
    font-weight: 800;
    color: inherit;
  }

  &:hover:not(:disabled) { border-color: ${({ theme, state }) => theme.academyUI.colors[state === "correct" ? "success" : state === "wrong" ? "danger" : "primary"]}; }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; }
`;

export const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 20px;
  flex-wrap: wrap;
`;

export const Progress = styled.div`
  box-sizing: border-box;
  margin-top: 20px;
  height: 8px;
  border-radius: 999px;
  background: ${color("surfaceAlt")};
  border: 1px solid ${color("border")};
  overflow: hidden;
`;

export const ProgressFill = styled.div`
  height: 100%;
  width: ${({ value }) => `${value}%`};
  border-radius: 999px;
  background: ${color("primary")};
  transition: width .2s ease;
  @media (prefers-reduced-motion: reduce) { transition: none; }
`;
