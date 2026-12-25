import styled, { css } from "styled-components";

const color = (name) => ({ theme }) => theme.academyUI.colors[name];
const doneColor = (yes, no) => ({ theme, $done }) => theme.academyUI.colors[$done ? yes : no];
const card = css`
  box-sizing: border-box;
  min-width: 0;
  border: 1px solid ${color("border")};
  border-radius: 18px;
  background: ${color("surface")};
  box-shadow: ${({ theme }) => theme.academyUI.shadow.card};
`;

export const Page = styled.div`
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  padding: clamp(24px, 4vw, 40px) ${({ theme }) => theme.academyUI.layout.gutter} 56px;
  color: ${color("text")};
  background: ${color("background")};
  color-scheme: ${({ theme }) => theme.mode === "dark" ? "dark" : "light"};
  overflow-wrap: anywhere;
`;
export const Wrapper = styled.div`
  width: 100%;
  min-width: 0;
  max-width: 1040px;
`;
export const HeroCard = styled.section`
  ${card}
  padding: clamp(20px, 3.5vw, 32px);
`;
export const TopBadge = styled.div`
  display: inline-flex;
  padding: 7px 11px;
  border-radius: 8px;
  background: ${color("primarySoft")};
  color: ${color("primarySoftText")};
  font-size: .8rem;
  font-weight: 750;
`;
export const HeroTitle = styled.h1`
  margin: 14px 0 8px;
  color: ${color("text")};
  font-size: clamp(1.8rem, 3.8vw, 2.6rem);
  font-weight: 800;
  letter-spacing: -.035em;
  line-height: 1.16;
`;
export const HeroSubtitle = styled.p`
  max-width: 68ch;
  margin: 0;
  color: ${color("textSecondary")};
  font-size: 1rem;
  line-height: 1.6;
`;
export const ProgressBlock = styled.div`
  margin-top: 22px;
`;
export const ProgressHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
`;
export const ProgressLabel = styled.div`
  color: ${color("text")};
  font-size: .95rem;
  font-weight: 700;
`;
export const ProgressMeta = styled.div`
  color: ${color("textSecondary")};
  font-size: .86rem;
  font-variant-numeric: tabular-nums;
`;
export const ProgressTrack = styled.div`
  width: 100%;
  height: 10px;
  overflow: hidden;
  border-radius: 999px;
  background: ${color("surfaceAlt")};
`;
export const ProgressFill = styled.div`
  height: 100%;
  width: ${({ $value = 0 }) => `${$value}%`};
  border-radius: inherit;
  background: ${color("primary")};
  transition: width .3s ease;
  @media (prefers-reduced-motion: reduce) { transition: none; }
`;
export const MainGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, .9fr);
  gap: 18px;
  margin-top: 20px;
  align-items: start;
  @media (max-width: 820px) { grid-template-columns: minmax(0, 1fr); gap: 12px; }
`;
export const Panel = styled.section`
  ${card}
  padding: clamp(16px, 3vw, 24px);
`;
export const SectionTitle = styled.h2`
  color: ${color("text")};
  margin: 0 0 8px;
  font-size: clamp(1.18rem, 2.1vw, 1.45rem);
  font-weight: 750;
  line-height: 1.27;
  letter-spacing: -.02em;
`;
export const SectionText = styled.p`
  margin: 0 0 16px;
  color: ${color("textSecondary")};
  font-size: .94rem;
  line-height: 1.55;
`;
export const StepsList = styled.div`
  display: grid;
  gap: 10px;
`;
export const StepCard = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
  padding: clamp(12px, 2vw, 16px);
  border-radius: 12px;
  background: ${doneColor("successSoft", "surfaceAlt")};
  border: 1px solid ${color("border")};
`;
export const StepIcon = styled.div`
  flex: 0 0 36px;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  background: ${doneColor("surface", "primarySoft")};
  color: ${doneColor("success", "primarySoftText")};
  border-radius: 10px;
  font-size: .92rem;
  font-weight: 800;
`;
export const StepContent = styled.div`
  flex: 1;
  min-width: 0;
`;
export const StepTitle = styled.div`
  margin-bottom: 4px;
  color: ${color("text")};
  font-size: 1rem;
  font-weight: 750;
  line-height: 1.35;
`;
export const StepDescription = styled.div`
  color: ${color("textSecondary")};
  font-size: .88rem;
  line-height: 1.55;
`;
export const StepStatus = styled.div`
  margin-top: 8px;
  color: ${doneColor("success", "warning")};
  font-size: .82rem;
  font-weight: 700;
`;
export const ActionGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 8px;
  margin-top: 12px;
  min-width: 0;
  & > * { max-width: 100%; }
`;
export const Button = styled.button`
  box-sizing: border-box;
  max-width: 100%;
  min-height: 44px;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid ${color("border")};
  cursor: pointer;
  color: ${color("text")};
  background: ${color("surface")};
  font: inherit;
  font-size: .88rem;
  font-weight: 650;
  line-height: 1.3;
  overflow-wrap: anywhere;
  &:not(:disabled):hover { border-color: ${color("primary")}; background: ${color("primarySoft")}; color: ${color("primarySoftText")}; }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; }
  &:disabled { color: ${color("textMuted")}; background: ${color("surfaceAlt")}; cursor: not-allowed; }
`;
export const PrimaryButton = styled(Button)`
  background: ${color("primary")};
  color: ${color("primaryText")};
  border-color: ${color("primary")};
  &:not(:disabled):hover { background: ${color("primaryHover")}; color: ${color("primaryText")}; border-color: ${color("primaryHover")}; }
`;
export const SecondaryButton = styled(Button)``;
export const GhostNote = styled.div`
  margin-top: 12px;
  padding: 10px;
  border-radius: 8px;
  background: ${({ theme, $error }) => theme.academyUI.colors[$error ? "dangerSoft" : "surface"]};
  color: ${({ theme, $error }) => theme.academyUI.colors[$error ? "danger" : "textSecondary"]};
  font-size: .86rem;
  line-height: 1.5;
`;
export const SideCard = styled.div`
  padding: 14px;
  border-radius: 10px;
  background: ${color("surfaceAlt")};
  border: 1px solid ${color("border")};
`;
export const SideCardTitle = styled.h3`
  color: ${color("text")};
  margin: 0 0 6px;
  font-size: 1rem;
  font-weight: 700;
`;
export const SideCardText = styled.p`
  color: ${color("textSecondary")};
  margin: 0;
  font-size: .9rem;
  line-height: 1.55;
`;
export const ReadyPanel = styled(Panel)`
  border-color: ${color("success")};
`;
export const ReadyBadge = styled(TopBadge)`
  background: ${color("successSoft")};
  color: ${color("success")};
`;
export const ReadyTitle = styled(SectionTitle)`
  margin: 14px 0 8px;
`;
export const ReadyText = styled(SectionText)`
  margin-bottom: 16px;
`;
export const EnterButton = styled(PrimaryButton)`
  width: 100%;
  min-height: 48px;
`;
export const Countdown = styled.div`
  color: ${color("textSecondary")};
  margin-top: 12px;
  font-size: .84rem;
  line-height: 1.5;
`;
export const LoadingWrap = styled(Page)`
  display: grid;
  place-items: center;
`;
export const LoadingCard = styled.div`
  ${card}
  width: min(100%, 520px);
  padding: 24px;
  text-align: center;
`;
export const LoadingTitle = styled.div`
  color: ${color("text")};
  font-size: 1.3rem;
  font-weight: 750;
`;
export const LoadingText = styled.div`
  color: ${color("textSecondary")};
  margin-top: 8px;
  font-size: .94rem;
  line-height: 1.55;
`;
