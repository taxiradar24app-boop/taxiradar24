// Academia TaxiRadar24 · 03.03.08 — Reglamento.
// Estilos exclusivamente visuales. La lógica de acceso permanece intacta.
import styled from "styled-components";

const color = (key) => ({ theme }) => theme.academyUI.colors[key];
const layout = (key) => ({ theme }) => theme.academyUI.layout[key];
const shadow = (key) => ({ theme }) => theme.academyUI.shadow[key];

export const Page = styled.div`
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 100vh;
  background: ${color("background")};
  color: ${color("text")};
  padding: clamp(24px, 4vw, 48px) ${layout("gutter")} 64px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const HeaderDemo = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: ${layout("maxWidth")};
  margin: 0 auto clamp(24px, 4vw, 38px);
  padding: 0 0 22px;
  border-bottom: 1px solid ${color("border")};
`;

export const Title = styled.h1`
  color: ${color("text")};
  font-size: clamp(1.9rem, 3.8vw, 2.85rem);
  line-height: 1.14;
  letter-spacing: -0.035em;
  font-weight: 800;
  margin: 0 0 12px;
  overflow-wrap: anywhere;
`;

export const Subtitle = styled.p`
  color: ${color("textSecondary")};
  font-size: 1rem;
  line-height: 1.65;
  max-width: 74ch;
  margin: 0 0 12px;
`;

export const SubInfo = styled.p`
  margin: 8px 0 0;
  color: ${color("textMuted")};
  font-size: 0.9rem;
  line-height: 1.55;
`;

export const GridLayout = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: ${layout("maxWidth")};
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(250px, 320px);
  gap: clamp(18px, 3vw, 32px);
  align-items: start;
  @media (max-width: 880px) { grid-template-columns: minmax(0, 1fr); }
`;

export const LeftColumn = styled.div`
  width: 100%;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  @media (max-width: 560px), (min-width: 881px) and (max-width: 1020px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const RightColumn = styled.div`
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ArticleCard = styled.div`
  box-sizing: border-box;
  position: relative;
  min-width: 0;
  width: 100%;
  min-height: 148px;
  padding: clamp(16px, 2vw, 22px);
  display: flex;
  flex-direction: column;
  gap: 12px;
  border-radius: 16px;
  border: 1px solid ${color("border")};
  background: ${color("surface")};
  color: ${color("text")};
  box-shadow: ${shadow("card")};
  cursor: pointer;
  transition: border-color .16s ease, box-shadow .16s ease;
  &:hover { border-color: ${color("primary")}; box-shadow: ${shadow("elevated")}; }
  &:focus-visible, &:focus-within { outline: 2px solid ${color("focus")}; outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { transition: none; }
`;

export const LockOverlay = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  box-sizing: border-box;
  border-radius: inherit;
  background: ${color("surfaceAlt")};
  border: 1px solid ${color("border")};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding: 12px;
  text-align: center;
  color: ${color("text")};
  font-weight: 700;
`;

export const LockIcon = styled.div`
  font-size: 1.3rem;
  line-height: 1;
  color: ${color("textSecondary")};
`;

export const UnlockCTA = styled.button`
  box-sizing: border-box;
  max-width: 100%;
  min-height: 44px;
  padding: 9px 16px;
  border: 1px solid ${color("border")};
  border-radius: 10px;
  cursor: pointer;
  background: ${color("surface")};
  color: ${color("primarySoftText")};
  font: inherit;
  line-height: 1.25;
  font-size: .9rem;
  font-weight: 750;
  &:hover { background: ${color("primarySoft")}; border-color: ${color("primary")}; }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 2px; }
`;

export const ArticleHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`;

export const ArticleNumber = styled.div`
  width: 42px;
  height: 42px;
  flex: 0 0 42px;
  border-radius: 12px;
  background: ${color("primarySoft")};
  color: ${color("primarySoftText")};
  font-size: 1rem;
  font-weight: 800;
  display: grid;
  place-items: center;
`;

export const ArticleTitle = styled.h3`
  color: ${color("text")};
  margin: 0;
  font-size: 1.125rem;
  font-weight: 750;
  line-height: 1.35;
  overflow-wrap: anywhere;
`;

export const ArticleDescription = styled.p`
  color: ${color("textSecondary")};
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.55;
`;

export const ArticleFooter = styled.div`
  margin-top: auto;
  padding-top: 6px;
  color: ${color("textMuted")};
  font-size: 0.875rem;
  line-height: 1.5;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 12px;
`;

export const SidebarBox = styled.div`
  box-sizing: border-box;
  min-width: 0;
  background: ${color("surface")};
  border: 1px solid ${color("border")};
  padding: clamp(16px, 2.2vw, 24px);
  border-radius: 16px;
  box-shadow: ${shadow("card")};
`;

export const SidebarTitle = styled.h3`
  color: ${color("text")};
  margin: 0 0 10px;
  font-size: 1.05rem;
  line-height: 1.4;
  font-weight: 750;
`;

export const SidebarText = styled.p`
  color: ${color("textSecondary")};
  font-size: 0.925rem;
  line-height: 1.65;
  margin: 0 0 10px;
  &:last-child { margin-bottom: 0; }
`;

export const SidebarList = styled.ul`
  padding-left: 1.15rem;
  color: ${color("textSecondary")};
  font-size: 0.925rem;
  line-height: 1.65;
  margin: 8px 0 0;
  li { margin-bottom: 6px; }
  li:last-child { margin-bottom: 0; }
  li::marker { color: ${color("primarySoftText")}; }
`;

export const OfficialDocs = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 12px;
  margin-top: 18px;
  color: ${color("textSecondary")};
  font-size: 0.875rem;
  line-height: 1.5;
`;

export const DocsLabel = styled.span`
  color: ${color("textMuted")};
`;

export const DocLink = styled.a`
  color: ${color("primarySoftText")};
  text-decoration: underline;
  text-underline-offset: 3px;
  font-weight: 650;
  &:hover { text-decoration-thickness: 2px; }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; border-radius: 2px; }
`;

