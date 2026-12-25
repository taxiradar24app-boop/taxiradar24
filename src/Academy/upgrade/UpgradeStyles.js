// Planes Academia: mismos tokens que portada, DEMO y PRO.
import styled from "styled-components";

const color = (key) => ({ theme }) => theme.academyUI.colors[key];

export const UpgradeWrapper = styled.div`
  box-sizing: border-box;
  width: min(calc(100% - var(--landing-gutter) - var(--landing-gutter)), calc(var(--landing-max) - var(--landing-gutter) - var(--landing-gutter)));
  min-width: 0;
  margin: 0 auto;
  padding: clamp(24px, 4vw, 48px) 0 42px;
`;

export const HeroTag = styled.p`
  margin: 0 0 10px;
  color: ${color("primarySoftText")};
  font-size: .78rem;
  font-weight: 800;
  letter-spacing: .08em;
  text-transform: uppercase;
`;

export const HeroTitle = styled.h1`
  color: ${color("text")};
  margin: 0;
  font-size: clamp(2rem, 4vw, 3.3rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -.045em;
  overflow-wrap: anywhere;
`;

export const HeroSubtitle = styled.p`
  max-width: 800px;
  margin: 13px 0 24px;
  color: ${color("textSecondary")};
  font-size: clamp(.95rem, 1.6vw, 1.07rem);
  line-height: 1.6;
`;

export const NoticeBox = styled.div`
  min-width: 0;
  margin: 0 0 24px;
  padding: 16px 19px;
  border-radius: 12px;
  border: 1px solid ${color("border")};
  border-left: 4px solid ${({ theme, $ready }) => theme.academyUI.colors[$ready ? "success" : "primary"]};
  background: ${({ theme, $ready }) => theme.academyUI.colors[$ready ? "successSoft" : "surface"]};
`;

export const NoticeTitle = styled.div`
  color: ${color("text")};
  margin-bottom: 4px;
  font-size: .98rem;
  font-weight: 750;
  line-height: 1.35;
`;

export const NoticeText = styled.p`
  color: ${color("textSecondary")};
  margin: 0;
  font-size: .9rem;
  line-height: 1.5;
`;

export const PlansSection = styled.section`
  width: 100%;
  min-width: 0;
`;

export const PlansContainer = styled.div`
  width: 100%;
  min-width: 0;
`;

export const PlansGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: stretch;
  gap: 14px;
  @media (max-width: 1050px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 560px) { grid-template-columns: minmax(0, 1fr); gap: 12px; }
`;

export const PlanCard = styled.article`
  min-width: 0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: clamp(16px, 2vw, 23px);
  border-radius: 16px;
  background: ${color("surface")};
  border: 1px solid ${color("border")};
  border-top: 3px solid ${({ theme, $pro, pro }) => theme.academyUI.colors[$pro || pro ? "primary" : "border"]};
  box-shadow: ${({ theme }) => theme.academyUI.shadow.card};
  overflow-wrap: anywhere;
`;

export const LockPill = styled.span`
  display: inline-flex;
  align-self: flex-start;
  background: ${color("surfaceAlt")};
  color: ${color("textSecondary")};
  padding: 5px 9px;
  border-radius: 7px;
  font-size: .72rem;
  font-weight: 700;
  line-height: 1.3;
`;

export const PlanTitle = styled.h2`
  margin: 0 0 12px;
  color: ${color("text")};
  font-size: 1.18rem;
  font-weight: 750;
  line-height: 1.25;
  letter-spacing: -.025em;
`;

export const PlanPrice = styled.div`
  color: ${color("text")};
  margin: 0;
  font-size: clamp(1.9rem, 2.8vw, 2.45rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -.045em;
  font-variant-numeric: tabular-nums;
`;

export const PlanPeriod = styled.div`
  margin: 5px 0 0;
  color: ${color("textSecondary")};
  font-size: .83rem;
  line-height: 1.4;
`;

export const PlanList = styled.ul`
  width: 100%;
  padding: 15px 0 0;
  margin: 17px 0 18px;
  border-top: 1px solid ${color("border")};
  list-style: none;
  display: grid;
  gap: 9px;
`;

export const PlanItem = styled.li`
  position: relative;
  min-width: 0;
  padding-left: 18px;
  color: ${color("textSecondary")};
  font-size: .89rem;
  line-height: 1.45;
  overflow-wrap: anywhere;
  &::before {
    content: "✓";
    color: ${color("success")};
    position: absolute;
    top: 0;
    left: 0;
    font-weight: 800;
  }
`;

export const Savings = styled.strong`
  color: ${color("success")};
  font-weight: 750;
`;

export const PlanButtonWrap = styled.div`
  margin-top: auto;
  padding-top: 14px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  > button { width: 100%; }
`;

// Conservar disabled/onClick de los botones: solo cambia su apariencia.
export const PlanAction = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  min-width: 0;
  padding: 10px 15px;
  border-radius: 10px;
  border: 1px solid ${({ theme, $secondary }) => theme.academyUI.colors[$secondary ? "border" : "primary"]};
  background: ${({ theme, $secondary }) => theme.academyUI.colors[$secondary ? "surface" : "primary"]};
  color: ${({ theme, $secondary }) => theme.academyUI.colors[$secondary ? "text" : "primaryText"]};
  font: inherit;
  font-size: .92rem;
  font-weight: 750;
  line-height: 1.3;
  text-align: center;
  cursor: pointer;
  touch-action: manipulation;
  &:hover:not(:disabled) {
    background: ${({ theme, $secondary }) => theme.academyUI.colors[$secondary ? "surfaceAlt" : "primaryHover"]};
  }
  &:disabled {
    cursor: not-allowed;
    background: ${color("surfaceAlt")};
    color: ${color("textMuted")};
    border-color: ${color("border")};
  }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; }
`;

export const PlanHint = styled.p`
  margin: 13px 0 0;
  color: ${color("textSecondary")};
  font-size: .84rem;
  line-height: 1.5;
`;

export const ProBenefits = styled.section`
  margin-top: 24px;
  padding: clamp(18px, 3vw, 24px);
  border: 1px solid ${color("border")};
  border-radius: 16px;
  background: ${color("surface")};
  h2 {
    margin: 0 0 15px;
    color: ${color("text")};
    font-size: 1.13rem;
    line-height: 1.3;
    font-weight: 750;
  }
`;

export const BenefitsGrid = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 13px 18px;
  @media (max-width: 820px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 520px) { grid-template-columns: minmax(0, 1fr); }
`;

export const ClosingBox = styled.div`
  margin-top: 24px;
  padding: clamp(18px, 3vw, 25px);
  background: ${color("surfaceAlt")};
  border: 1px solid ${color("border")};
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 18px;
`;

// Export conservado por compatibilidad con los estilos anteriores.
export const ClosingTag = styled.div`
  color: ${color("primarySoftText")};
  font-size: .76rem;
  font-weight: 750;
  text-transform: uppercase;
`;

export const ClosingTitle = styled.h2`
  margin: 0 0 5px;
  color: ${color("text")};
  font-size: 1.12rem;
  line-height: 1.3;
  font-weight: 750;
`;

export const ClosingText = styled.p`
  margin: 0;
  color: ${color("textSecondary")};
  font-size: .9rem;
  line-height: 1.45;
`;

export const ClosingButtons = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  @media (max-width: 560px) {
    width: 100%;
    flex-direction: column;
    > button { width: 100%; }
  }
`;
