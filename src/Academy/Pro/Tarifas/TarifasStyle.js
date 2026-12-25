import styled, { css } from "styled-components";

const color = (key) => ({ theme }) => theme.academyUI.colors[key];
const card = css`
  min-width: 0;
  width: 100%;
  box-sizing: border-box;
  background: ${color("surface")};
  color: ${color("text")};
  border: 1px solid ${color("border")};
  border-radius: 18px;
  padding: clamp(18px, 3vw, 28px);
  box-shadow: ${({ theme }) => theme.academyUI.shadow.card};
`;

export const PageWrapper = styled.div`
  --lesson-gutter: ${({ theme }) => theme.academyUI.layout.gutter};
  --lesson-max: ${({ theme }) => theme.academyUI.layout.maxWidth};
  box-sizing: border-box;
  min-height: calc(100dvh - 76px);
  width: 100%;
  min-width: 0;
  background: ${color("background")};
  color: ${color("text")};
  color-scheme: ${({ theme }) => theme.mode === "dark" ? "dark" : "light"};
  padding: clamp(20px, 3vw, 36px) 0 42px;
  line-height: 1.65;
`;

export const PageContainer = styled.div`
  width: min(calc(100% - var(--lesson-gutter) - var(--lesson-gutter)), calc(var(--lesson-max) - var(--lesson-gutter) - var(--lesson-gutter)));
  min-width: 0;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const HeroCard = styled.section`
  ${card}
  padding: clamp(22px, 4vw, 36px);
`;

export const Eyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 6px 10px;
  border-radius: 8px;
  margin-bottom: 13px;
  background: ${color("primarySoft")};
  color: ${color("primarySoftText")};
  font-size: .76rem;
  font-weight: 800;
  letter-spacing: .05em;
  text-transform: uppercase;
  line-height: 1.4;
`;

export const Title = styled.h1`
  margin: 0 0 12px;
  font-size: clamp(1.7rem, 3.6vw, 2.5rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -.035em;
  color: ${color("text")};
  overflow-wrap: anywhere;
`;

export const IntroText = styled.p`
  margin: 0;
  max-width: 920px;
  font-size: 1rem;
  line-height: 1.7;
  color: ${color("textSecondary")};
`;

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr);
  gap: 14px;
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;

export const TipBox = styled.div`
  min-width: 0;
  background: ${color("successSoft")};
  border: 1px solid ${color("border")};
  border-left: 4px solid ${color("success")};
  padding: 17px 19px;
  border-radius: 14px;
  color: ${color("text")};
  line-height: 1.65;
  strong { color: ${color("success")}; }
`;

export const MemoryBox = styled.div`
  min-width: 0;
  background: ${color("warningSoft")};
  border: 1px solid ${color("border")};
  border-left: 4px solid ${color("warning")};
  padding: 17px 19px;
  border-radius: 14px;
  color: ${color("text")};
  line-height: 1.65;
  strong { color: ${color("warning")}; }
`;

export const SectionCard = styled.section`
  ${card}
`;

export const Subtitle = styled.h2`
  margin: 0 0 13px;
  font-size: clamp(1.15rem, 2.4vw, 1.45rem);
  font-weight: 750;
  line-height: 1.35;
  letter-spacing: -.02em;
  color: ${color("text")};
  overflow-wrap: anywhere;
`;

export const Paragraph = styled.p`
  font-size: .98rem;
  line-height: 1.7;
  margin: 0 0 14px;
  color: ${color("textSecondary")};
`;

export const Divider = styled.hr`
  border: none;
  border-bottom: 1px solid ${color("border")};
  margin: 16px 0 0;
`;

export const List = styled.ul`
  padding-left: 20px;
  margin: 0;
`;

export const ListItem = styled.li`
  font-size: .97rem;
  line-height: 1.68;
  margin-bottom: 10px;
  color: ${color("textSecondary")};
  overflow-wrap: anywhere;
  &:last-child { margin-bottom: 0; }
  strong { color: ${color("text")}; font-weight: 750; }
`;

export const SummaryBox = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 10px;
`;

export const SummaryRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, auto);
  gap: 14px;
  align-items: center;
  padding: 14px 16px;
  border-radius: 12px;
  background: ${color("surfaceAlt")};
  border: 1px solid ${color("border")};
  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
    padding: 12px;
  }
`;

export const SummaryLabel = styled.span`
  color: ${color("text")};
  font-size: .95rem;
  line-height: 1.5;
  font-weight: 650;
  overflow-wrap: anywhere;
`;

export const SummaryValue = styled.span`
  color: ${color("success")};
  font-size: .95rem;
  line-height: 1.5;
  font-weight: 750;
  font-variant-numeric: tabular-nums;
  text-align: right;
  overflow-wrap: anywhere;
  @media (max-width: 640px) { text-align: left; }
`;

export const ButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;
  @media (max-width: 640px) { flex-direction: column; }
`;

const action = css`
  font-family: inherit;
  font-size: .95rem;
  font-weight: 750;
  line-height: 1.3;
  min-height: 46px;
  padding: 12px 19px;
  border-radius: 11px;
  border: 1px solid transparent;
  cursor: pointer;
  touch-action: manipulation;
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; }
`;

export const CTAButton = styled.button`
  ${action}
  background: ${color("primary")};
  color: ${color("primaryText")};
  &:hover { background: ${color("primaryHover")}; }
`;

export const SecondaryButton = styled.button`
  ${action}
  background: ${color("surface")};
  color: ${color("text")};
  border-color: ${color("border")};
  &:hover { color: ${color("primarySoftText")}; border-color: ${color("focus")}; }
`;

export const Link = styled.a`
  color: ${color("primarySoftText")};
  text-decoration: underline;
  font-weight: 650;
  overflow-wrap: anywhere;
  &:hover { color: ${color("text")}; }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; }
`;
