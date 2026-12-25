// src/Academy/componentsAcademy/SidebarProAcademiaStyle.js
// ======================================================================
// 📚 SidebarProAcademiaStyle.js — PRO | TAXIRADAR24 ENTERPRISE
// ✅ Dark fijo
// ✅ Sidebar izquierda o derecha según Layout
// ✅ En móvil siempre arriba
// ✅ PRO + DEMO visual unificados
// ======================================================================

import styled from "styled-components";

const sidebarColor = (key) => ({ theme }) => theme.academyUI.colors[key];
const sidebarStateColor = (active, normal) =>
  ({ theme, $isCurrent }) => theme.academyUI.colors[$isCurrent ? active : normal];

/* ============================================================
   🟦 WRAPPER PRINCIPAL
============================================================ */
export const SidebarWrapper = styled.aside`
  width: 28%;
  max-width: 340px;
  flex-shrink: 0;

  background: ${sidebarColor("surface")};
  color: ${sidebarColor("textReading")};
  border: 1px solid ${sidebarColor("border")};
  border-radius: 20px;
  padding: 24px 18px;
  position: sticky;
  top: 24px;
  box-shadow: ${({ theme }) => theme.academyUI.shadow.card};

  @media (max-width: 992px) {
    width: 100%;
    max-width: 100%;
    position: relative;
    top: 0;
    order: -1;
    padding: 18px 14px;
    border-radius: 18px;
  }
`;

/* ============================================================
   🟦 SECCIONES
============================================================ */
export const SidebarSection = styled.div`
  margin-bottom: 26px;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const SidebarTitle = styled.h3`
  margin: 0 0 10px 0;
  color: ${sidebarColor("text")};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  line-height: ${({ theme }) => theme.lineHeights.title};
  letter-spacing: ${({ theme }) => theme.letterSpacings.tight};
`;

export const SidebarText = styled.p`
  margin: 0 0 16px 0;
  color: ${sidebarColor("textReading")};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.regular};
  line-height: ${({ theme }) => theme.lineHeights.body};
  letter-spacing: 0;

  strong {
    color: ${sidebarColor("text")};
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
  }
`;

/* ============================================================
   🟦 CHIPS
============================================================ */
export const ChipsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const Chip = styled.button`
  padding: 9px 14px;
  background: ${sidebarStateColor("primary", "surfaceAlt")};
  border: 1px solid ${sidebarStateColor("primary", "border")};
  border-radius: 10px;
  color: ${sidebarStateColor("primaryText", "text")};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1.2;
  letter-spacing: 0;
  cursor: pointer;
  transition:
    background 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease,
    transform 0.18s ease,
    box-shadow 0.25s ease;

  -webkit-tap-highlight-color: transparent;
  appearance: none;
  -webkit-appearance: none;
  touch-action: manipulation;

  &:hover:not(:disabled) {
    background: ${sidebarStateColor("primaryHover", "primarySoft")};
    border-color: ${sidebarStateColor("primaryHover", "focus")};
    color: ${sidebarStateColor("primaryText", "primarySoftText")};
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid ${sidebarColor("focus")};
    outline-offset: 3px;
  }

  &:disabled {
    cursor: default;
    opacity: 1;
  }
`;

export const ChipActive = styled(Chip)`
  background: ${sidebarColor("primary")};
  border-color: ${sidebarColor("primary")};
  color: ${sidebarColor("primaryText")};

  &:hover:not(:disabled) {
    background: ${sidebarColor("primaryHover")};
    border-color: ${sidebarColor("primaryHover")};
    color: ${sidebarColor("primaryText")};
  }
`;

export const ChipActiveDone = styled(ChipActive)`
  position: relative;
  padding-right: 30px;

  &::after {
    content: "✓";
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    color: currentColor;
    font-weight: 900;
  }
`;

export const ChipDone = styled(Chip)`
  background: ${sidebarColor("successSoft")};
  border-color: ${sidebarColor("success")};
  color: ${sidebarColor("success")};
  position: relative;
  padding-right: 30px;

  &::after {
    content: "✓";
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    color: currentColor;
    font-weight: 900;
  }

  &:hover:not(:disabled) {
    background: ${sidebarColor("successSoft")};
    border-color: ${sidebarColor("success")};
    color: ${sidebarColor("success")};
  }
`;

export const ChipRetry = styled(Chip)`
  background: ${sidebarColor("warningSoft")};
  border-color: ${sidebarColor("warning")};
  color: ${sidebarColor("warning")};
  position: relative;
  padding-right: 30px;

  &::after {
    content: "!";
    position: absolute;
    right: 11px;
    top: 50%;
    transform: translateY(-50%);
    color: currentColor;
    font-weight: 900;
  }

  &:hover:not(:disabled) {
    background: ${sidebarColor("warningSoft")};
    border-color: ${sidebarColor("warning")};
    color: ${sidebarColor("warning")};
  }
`;

/* ============================================================
   🟦 DEMO PREVIEW
============================================================ */
export const DemoDivider = styled.div`
  width: 100%;
  height: 1px;
  margin: 18px 0 22px;
  background: ${sidebarColor("border")};
`;

export const DemoBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const DemoTitle = styled.h4`
  margin: 0;
  color: ${sidebarColor("text")};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  text-align: center;
`;

export const DemoCopy = styled.p`
  margin: 0;
  color: ${sidebarColor("textReading")};
  font-size: ${({ theme }) => theme.fontSizes.md};
  line-height: ${({ theme }) => theme.lineHeights.body};
  text-align: center;
`;

export const FeatureList = styled.ul`
  margin: 0;
  padding-left: 18px;

  li {
    color: ${sidebarColor("textReading")};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    line-height: ${({ theme }) => theme.lineHeights.body};
    margin-bottom: 8px;
  }

  li::marker {
    color: ${sidebarColor("success")};
  }
`;

export const PreviewRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
`;

export const PreviewPill = styled.span`
  padding: 8px 12px;
  border-radius: 999px;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  border: 1px solid ${sidebarColor("border")};
  background: ${sidebarColor("surfaceAlt")};
  color: ${sidebarColor("text")};
`;

export const PreviewPillProgress = styled(PreviewPill)`
  background: ${sidebarColor("warningSoft")};
  border-color: ${sidebarColor("warning")};
  color: ${sidebarColor("warning")};
`;

export const PreviewPillDone = styled(PreviewPill)`
  background: ${sidebarColor("successSoft")};
  border-color: ${sidebarColor("success")};
  color: ${sidebarColor("success")};
`;

export const DemoButton = styled.button`
  width: 100%;
  border: none;
  cursor: pointer;
  border-radius: 999px;
  padding: 16px 20px;
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${sidebarColor("primaryText")};
  background: ${sidebarColor("primary")};
  transition: transform 0.18s ease, background 0.18s ease;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    background: ${sidebarColor("primaryHover")};
  }

  &:focus-visible {
    outline: 2px solid ${sidebarColor("focus")};
    outline-offset: 3px;
  }

  &:active {
    transform: translateY(0);
  }
`;