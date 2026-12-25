import styled, { css } from "styled-components";

const color = (key) => ({ theme }) => theme.academyUI.colors[key];
const panel = css`
  background: ${color("surface")};
  border: 1px solid ${color("border")};
  border-radius: 16px;
  box-shadow: ${({ theme }) => theme.academyUI.shadow.card};
  min-width: 0;
`;

export const PageWrapper = styled.div`
  --progress-gutter: ${({ theme }) => theme.academyUI.layout.gutter};
  --progress-max: ${({ theme }) => theme.academyUI.layout.maxWidth};
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: calc(100dvh - 76px);
  margin: 0 auto;
  padding: clamp(24px, 3vw, 36px)
    max(var(--progress-gutter), calc((100% - var(--progress-max)) / 2 + var(--progress-gutter)))
    44px;
  background: ${color("background")};
  color: ${color("text")};
  color-scheme: ${({ theme }) => theme.mode === "dark" ? "dark" : "light"};
  font-size: 1rem;
  line-height: 1.55;
`;

export const HeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  margin-bottom: 12px;
  @media (max-width: 520px) {
    align-items: flex-start;
    flex-wrap: wrap;
  }
`;

export const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
  & > div:last-child { min-width: 0; }
`;

export const Avatar = styled.div`
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 14px;
  background: ${color("primarySoft")};
  color: ${color("primarySoftText")};
  font-size: 1.15rem;
  font-weight: 800;
`;

export const UserName = styled.div`
  color: ${color("text")};
  font-size: 1.15rem;
  font-weight: 750;
  line-height: 1.25;
  overflow-wrap: anywhere;
`;

export const UserEmail = styled.div`
  color: ${color("textSecondary")};
  font-size: .9rem;
  margin-top: 3px;
  overflow-wrap: anywhere;
`;

export const PlanBadge = styled.div`
  flex-shrink: 0;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: .78rem;
  font-weight: 800;
  letter-spacing: .04em;
  background: ${({ theme, $pro }) => theme.academyUI.colors[$pro ? "successSoft" : "primarySoft"]};
  color: ${({ theme, $pro }) => theme.academyUI.colors[$pro ? "success" : "primarySoftText"]};
`;

export const DatesRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px 18px;
  color: ${color("textSecondary")};
  font-size: .88rem;
  margin-bottom: 24px;
`;

export const Section = styled.section`
  min-width: 0;
  margin-top: clamp(24px, 4vw, 36px);
`;

export const SectionTitle = styled.h3`
  color: ${color("text")};
  font-size: clamp(1.15rem, 2vw, 1.4rem);
  line-height: 1.3;
  font-weight: 750;
  margin: 0 0 13px;
  letter-spacing: -.025em;
`;

export const GeneralProgressCard = styled.div`
  ${panel}
  padding: clamp(18px, 3vw, 26px);
`;

export const GeneralProgressTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  & > div:first-child { min-width: 0; }
  @media (max-width: 560px) {
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 10px;
  }
`;

export const GeneralProgressTitle = styled.div`
  color: ${color("text")};
  font-size: 1.08rem;
  font-weight: 700;
  line-height: 1.35;
`;

export const GeneralProgressSub = styled.div`
  color: ${color("textSecondary")};
  font-size: .9rem;
  margin-top: 6px;
  max-width: 560px;
`;

export const GeneralProgressValue = styled.div`
  color: ${color("primarySoftText")};
  font-size: clamp(1.8rem, 4vw, 2.7rem);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  flex-shrink: 0;
`;

export const ProgressBarTrack = styled.div`
  width: 100%;
  height: 10px;
  overflow: hidden;
  border-radius: 99px;
  background: ${color("surfaceAlt")};
  margin-top: 18px;
`;

export const ProgressBarFill = styled.div`
  height: 100%;
  border-radius: inherit;
  background: ${color("primary")};
  transition: width .3s ease;
  @media (prefers-reduced-motion: reduce) { transition: none; }
`;

export const MiniStatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-top: 22px;
  @media (max-width: 440px) { gap: 8px; }
`;

export const MiniStat = styled.div`
  min-width: 0;
  border-left: 1px solid ${color("border")};
  padding-left: 14px;
  &:first-child { border-left: 0; padding-left: 0; }
  @media (max-width: 440px) { padding-left: 8px; }
`;

export const MiniStatLabel = styled.div`
  color: ${color("textSecondary")};
  font-size: .8rem;
  line-height: 1.35;
  margin: 0 0 4px;
  overflow-wrap: anywhere;
`;

export const MiniStatValue = styled.div`
  color: ${color("text")};
  font-size: 1.06rem;
  font-weight: 750;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
`;

export const ModuleProgressPanel = styled.div`
  ${panel}
  display: flex;
  flex-direction: column;
  padding: 5px clamp(16px, 3vw, 24px);
`;

export const ModuleProgressRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(40px, auto) minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 14px 0;
  & + & { border-top: 1px solid ${color("border")}; }
  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 7px 10px;
  }
`;

export const ModuleProgressInfo = styled.div`
  min-width: 0;
  overflow-wrap: anywhere;
`;

export const ModuleProgressName = styled.div`
  color: ${color("text")};
  font-size: 1rem;
  font-weight: 750;
  line-height: 1.35;
`;

export const ModuleProgressMeta = styled.div`
  color: ${color("textSecondary")};
  font-size: .84rem;
  margin-top: 3px;
`;

export const ModuleProgressPercent = styled.div`
  color: ${color("primarySoftText")};
  font-size: .88rem;
  font-weight: 750;
  font-variant-numeric: tabular-nums;
  text-align: right;
`;

export const ModuleProgressTrack = styled.div`
  width: 100%;
  height: 8px;
  overflow: hidden;
  border-radius: 99px;
  background: ${color("surfaceAlt")};
  @media (max-width: 640px) { grid-column: 1 / -1; }
`;

export const ModuleProgressFill = styled(ProgressBarFill)``;

export const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  @media (max-width: 1100px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 520px) { grid-template-columns: 1fr; gap: 10px; }
`;

export const UpgradeHint = styled.div`
  color: ${color("textSecondary")};
  font-size: .9rem;
  margin-top: 12px;
`;

// Tarjetas propias de progreso. No se altera ProfileLayoutStyle ni otros perfiles.
export const ProgressDetailCard = styled.article`
  ${panel}
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: clamp(16px, 2vw, 21px);
  overflow-wrap: anywhere;
`;

export const ProgressDetailTitle = styled.h4`
  color: ${color("text")};
  font-size: 1rem;
  font-weight: 750;
  line-height: 1.3;
  margin: 0;
`;

export const ProgressDetailValue = styled.div`
  color: ${color("primarySoftText")};
  font-size: 1.5rem;
  font-weight: 800;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
`;

export const ProgressDetailSubtitle = styled.p`
  color: ${color("text")};
  font-size: .88rem;
  margin: 0;
`;

export const ProgressDetailMeta = styled.p`
  color: ${color("textSecondary")};
  font-size: .8rem;
  margin: 0;
`;

export const ProgressLockBadge = styled.span`
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  border-radius: 8px;
  background: ${color("primarySoft")};
  color: ${color("primarySoftText")};
  padding: 6px 10px;
  font-size: .8rem;
  font-weight: 750;
  line-height: 1.3;
`;
