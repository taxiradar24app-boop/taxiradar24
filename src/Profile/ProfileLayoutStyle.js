import styled, { css } from "styled-components";

const color = (key) => ({ theme }) => theme.academyUI.colors[key];
const panel = css`
  box-sizing: border-box;
  min-width: 0;
  background: ${color("surface")};
  border: 1px solid ${color("border")};
  border-radius: 18px;
  box-shadow: ${({ theme }) => theme.academyUI.shadow.card};
`;

export const PageWrapper = styled.div`
  --profile-gutter: ${({ theme }) => theme.academyUI.layout.gutter};
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: calc(100dvh - 76px);
  margin: 0;
  padding: clamp(24px, 3vw, 36px) max(var(--profile-gutter), calc((100% - 1120px) / 2)) 52px;
  background: ${color("background")};
  color: ${color("text")};
  color-scheme: ${({ theme }) => theme.mode === "dark" ? "dark" : "light"};
  font-family: inherit;
  font-size: 1rem;
  line-height: 1.55;
  overflow-wrap: anywhere;
`;

export const HeaderSection = styled.div`
  ${panel}
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  padding: clamp(18px, 3vw, 28px);
  margin-bottom: clamp(22px, 4vw, 34px);
  @media (max-width: 520px) { flex-wrap: wrap; gap: 12px; }
`;

export const UserInfo = styled.div`
  display: flex;
  align-items: center;
  min-width: 0;
  gap: clamp(12px, 2vw, 18px);
  & > div:last-child { min-width: 0; }
`;

export const Avatar = styled.div`
  width: clamp(48px, 5vw, 64px);
  height: clamp(48px, 5vw, 64px);
  flex-shrink: 0;
  border-radius: 16px;
  display: grid;
  place-items: center;
  background: ${color("primarySoft")};
  color: ${color("primarySoftText")};
  font-size: 1.45rem;
  font-weight: 800;
  line-height: 1;
`;

export const UserName = styled.div`
  color: ${color("text")};
  font-size: clamp(1.15rem, 2vw, 1.45rem);
  font-weight: 750;
  line-height: 1.25;
  letter-spacing: -.025em;
  overflow-wrap: anywhere;
`;

export const UserEmail = styled.div`
  font-size: .94rem;
  color: ${color("textSecondary")};
  margin-top: 4px;
  overflow-wrap: anywhere;
`;

export const DatesRow = styled.div`
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  color: ${color("textMuted")};
  font-size: .85rem;
`;

export const PlanBadge = styled.div`
  flex: 0 0 auto;
  padding: 7px 12px;
  border-radius: 8px;
  font-size: .78rem;
  font-weight: 800;
  letter-spacing: .04em;
  background: ${({ theme, $pro }) => theme.academyUI.colors[$pro ? "successSoft" : "primarySoft"]};
  color: ${({ theme, $pro }) => theme.academyUI.colors[$pro ? "success" : "primarySoftText"]};
`;

export const Section = styled.section`
  min-width: 0;
  margin-top: 20px;
`;
export const SectionTitle = styled.h2`
  color: ${color("text")};
  margin: 0 0 7px;
  font-size: clamp(1.45rem, 2.8vw, 2rem);
  font-weight: 750;
  line-height: 1.25;
  letter-spacing: -.035em;
`;
export const SectionSub = styled.div`
  color: ${color("textSecondary")};
  font-size: .96rem;
  margin-bottom: 20px;
`;

export const SettingsCard = styled.div`
  ${panel}
  overflow: hidden;
`;
export const SettingsRow = styled.div`
  display: grid;
  grid-template-columns: minmax(130px, .75fr) minmax(0, 1.6fr) minmax(130px, 1fr);
  align-items: center;
  gap: 18px;
  min-width: 0;
  padding: clamp(16px, 2.1vw, 24px);
  & > * { min-width: 0; }
  &:not(:last-child) { border-bottom: 1px solid ${color("border")}; }
  @media (max-width: 820px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.7fr);
    gap: 8px 14px;
    align-items: start;
  }
  @media (max-width: 520px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 6px;
  }
`;
export const RowLabel = styled.div`
  color: ${color("textSecondary")};
  font-size: .9rem;
  font-weight: 650;
  line-height: 1.35;
`;
export const RowValue = styled.div`
  color: ${color("textSecondary")};
  font-size: 1rem;
  line-height: 1.5;
`;
export const RowValueStrong = styled.div`
  color: ${color("text")};
  font-size: 1.04rem;
  line-height: 1.4;
  font-weight: 700;
  letter-spacing: -.015em;
  overflow-wrap: anywhere;
`;
export const RowHint = styled.div`
  color: ${color("textMuted")};
  font-size: .88rem;
  line-height: 1.55;
  margin-top: 4px;
`;
export const ActionFeedback = styled(RowHint)`
  margin-top: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  background: ${({ theme, $error }) => theme.academyUI.colors[$error ? "dangerSoft" : "successSoft"]};
  color: ${({ theme, $error }) => theme.academyUI.colors[$error ? "danger" : "success"]};
`;
export const RowActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: flex-end;
  @media (max-width: 820px) { grid-column: 2; justify-content: flex-start; }
  @media (max-width: 520px) { grid-column: 1; margin-top: 6px; }
`;
export const Button = styled.button`
  box-sizing: border-box;
  max-width: 100%;
  min-height: 44px;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid ${color("border")};
  background: ${color("surface")};
  color: ${color("text")};
  font: inherit;
  font-size: .86rem;
  font-weight: 650;
  line-height: 1.3;
  cursor: pointer;
  overflow-wrap: anywhere;
  &:not(:disabled):hover {
    border-color: ${color("primary")};
    background: ${color("primarySoft")};
    color: ${color("primarySoftText")};
  }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; }
  &:disabled {
    color: ${color("textMuted")};
    background: ${color("surfaceAlt")};
    cursor: not-allowed;
  }
`;
export const PrimaryButton = styled(Button)`
  color: ${color("primaryText")};
  background: ${color("primary")};
  border-color: ${color("primary")};
  &:not(:disabled):hover {
    color: ${color("primaryText")};
    background: ${color("primaryHover")};
    border-color: ${color("primaryHover")};
  }
`;
export const StatusPill = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 6px 10px;
  border-radius: 8px;
  font-size: .78rem;
  font-weight: 700;
  line-height: 1.3;
  background: ${({ theme, $ok }) => theme.academyUI.colors[$ok ? "successSoft" : "surfaceAlt"]};
  color: ${({ theme, $ok }) => theme.academyUI.colors[$ok ? "success" : "textSecondary"]};
  border: 1px solid ${color("border")};
`;

/* Preserve legacy exports even though UserProgressCard now uses ProgressLayoutStyle. */
export const Card = styled.div`
  ${panel}
  position: relative;
  padding: 22px;
  overflow: hidden;
`;
export const CardTitle = styled.div`
  color: ${color("text")};
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 8px;
`;
export const CardValue = styled.div`
  color: ${color("primarySoftText")};
  font-size: 1.5rem;
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 6px;
`;
export const CardSubtitle = styled.div`
  color: ${color("textSecondary")};
  font-size: .88rem;
  margin-bottom: 6px;
`;
export const CardMeta = styled.div`
  color: ${color("textMuted")};
  font-size: .8rem;
`;
export const LockedOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: ${color("surfaceAlt")};
  display: grid;
  place-items: center;
  padding: 12px;
  color: ${color("primarySoftText")};
  text-align: center;
  font-size: .88rem;
  font-weight: 750;
`;
