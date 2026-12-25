import styled from "styled-components";
import { Landing, ModuleGrid, ModuleCard } from "../../Styles/academyLandingStyles";

export const Dashboard = styled(Landing)`
  min-height: calc(100dvh - 76px);
`;
export const Welcome = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, .8fr);
  align-items: center;
  gap: 24px;
  padding: clamp(24px, 4vw, 48px) 0 32px;
  @media (max-width: 760px) { grid-template-columns: 1fr; gap: 18px; }
`;
export const WelcomeTitle = styled.h1`
  color: var(--landing-ink);
  font-size: clamp(2rem, 3.8vw, 3.2rem);
  letter-spacing: -.045em;
  line-height: 1.15;
  margin: 0;
  overflow-wrap: anywhere;
  span { color: var(--landing-accent); }
`;
export const ProgressCard = styled.aside`
  min-width: 0;
  padding: 22px;
  border: 1px solid var(--landing-line);
  border-radius: 18px;
  background: var(--landing-paper);
  box-shadow: var(--landing-shadow);
  h2 { font-size: 1rem; margin: 0; color: var(--landing-ink); }
  p { color: var(--landing-muted); margin: 5px 0 0; }
`;
export const ProgressLine = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`;
export const ProgressValue = styled.strong`
  color: var(--landing-accent);
  font-size: clamp(1.7rem, 3vw, 2.5rem);
  font-variant-numeric: tabular-nums;
`;
export const Track = styled.div`
  height: 9px;
  border-radius: 99px;
  overflow: hidden;
  margin-top: 20px;
  background: var(--landing-alt);
`;
export const Fill = styled.div`
  height: 100%;
  border-radius: inherit;
  background: var(--landing-blue);
`;
export const DashboardGrid = styled(ModuleGrid)`
  margin-top: 20px;
  @media (max-width: 560px) { grid-template-columns: 1fr; }
`;
export const ModuleButton = styled(ModuleCard)`
  width: 100%;
  color: var(--landing-ink);
  cursor: pointer;
  text-align: left;
  &:hover { border-color: var(--landing-accent); }
  & > span:last-child { color: var(--landing-accent); }
`;
