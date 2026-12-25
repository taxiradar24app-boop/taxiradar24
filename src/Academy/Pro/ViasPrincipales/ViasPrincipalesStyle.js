import styled from "styled-components";

const color = (name) => ({ theme }) => theme.academyUI.colors[name];
const selected = (on, off) => ({ theme, $active }) =>
  theme.academyUI.colors[$active ? on : off];

export const PageWrapper = styled.div`
  --vias-map-height: clamp(480px, 67vh, 640px);
  --vias-surface: ${color("surface")};
  --vias-surface-alt: ${color("surfaceAlt")};
  --vias-text: ${color("text")};
  --vias-muted: ${color("textSecondary")};
  --vias-border: ${color("border")};
  --vias-primary: ${color("primary")};
  --vias-primary-hover: ${color("primaryHover")};
  --vias-primary-text: ${color("primaryText")};
  --vias-primary-soft: ${color("primarySoft")};
  --vias-primary-soft-text: ${color("primarySoftText")};
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 100vh;
  background: ${color("background")};
  color: ${color("text")};
  padding: clamp(20px, 3vw, 36px) ${({ theme }) => theme.academyUI.layout.gutter} 48px;

  @media (max-width: 900px) {
    --vias-map-height: clamp(320px, 52svh, 460px);
  }
  @media (max-width: 480px) {
    --vias-map-height: 330px;
    padding-top: 20px;
  }
`;

export const PageFrame = styled.div`
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  max-width: ${({ theme }) => theme.academyUI.layout.maxWidth};
  margin: 0 auto;
`;

export const IntroSection = styled.section`
  margin-bottom: clamp(16px, 2.5vw, 24px);
`;

export const IntroTitle = styled.h1`
  margin: 0 0 8px;
  color: ${color("text")};
  font-size: clamp(1.7rem, 3.3vw, 2.55rem);
  font-weight: 750;
  line-height: 1.18;
  letter-spacing: -0.035em;
`;

export const IntroSubtitle = styled.p`
  max-width: 800px;
  margin: 0;
  color: ${color("textSecondary")};
  font-size: 1rem;
  line-height: 1.6;
`;

/* Preserve legacy exported components without fixed dark colors. */
export const IntroBadge = styled.span`
  display: inline-flex;
  margin-bottom: 8px;
  color: ${color("primarySoftText")};
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;
export const IntroStepsBox = styled.div`
  margin: 12px 0;
  padding: 14px;
  border-radius: 12px;
  background: ${color("surface")};
  border: 1px solid ${color("border")};
`;
export const IntroStepsTitle = styled.h2`
  margin: 0 0 8px;
  font-size: 0.95rem;
  color: ${color("text")};
`;
export const IntroStepsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 8px;
`;
export const IntroStepItem = styled.li`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  color: ${color("textSecondary")};
`;
export const StepNumber = styled.span`
  display: inline-grid;
  place-items: center;
  width: 24px;
  height: 24px;
  flex: 0 0 24px;
  border-radius: 8px;
  background: ${color("primarySoft")};
  color: ${color("primarySoftText")};
  font-weight: 700;
`;
export const BenefitText = styled.p`
  margin: 0;
  color: ${color("textSecondary")};
  font-size: 0.9rem;
  line-height: 1.6;
`;

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(300px, 350px);
  gap: clamp(12px, 2vw, 20px);
  align-items: start;
  min-width: 0;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
export const MapWrapper = styled.div`
  box-sizing: border-box;
  background: ${color("surfaceAlt")};
  width: 100%;
  min-width: 0;
  height: var(--vias-map-height, 420px);
  position: relative;
  isolation: isolate;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid ${color("border")};
  box-shadow: ${({ theme }) => theme.academyUI.shadow.card};

  /* The cartography and Leaflet controls remain unfiltered in both themes. */
  & > div { box-sizing: border-box; }
  & button:focus-visible {
    outline: 2px solid ${color("focus")};
    outline-offset: 3px;
  }
`;

export const MapFallback = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  padding: 20px;
  color: ${color("textSecondary")};
  background: ${color("surfaceAlt")};
`;

export const SidebarColumn = styled.aside`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: var(--vias-map-height, 420px);
  overflow: hidden;
  padding: 16px;
  gap: 12px;
  background: ${color("surface")};
  border: 1px solid ${color("border")};
  border-radius: 18px;
  box-shadow: ${({ theme }) => theme.academyUI.shadow.card};

  @media (max-width: 900px) {
    height: auto;
    overflow: visible;
  }
`;

export const SidebarTitle = styled.h2`
  margin: 0;
  color: ${color("text")};
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.3;
`;
export const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  flex: 0 0 auto;
  @media (max-width: 340px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
export const SidebarItem = styled.button`
  box-sizing: border-box;
  min-width: 0;
  min-height: 44px;
  width: 100%;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid ${selected("primary", "border")};
  background: ${selected("primarySoft", "surfaceAlt")};
  color: ${selected("primarySoftText", "textSecondary")};
  font: inherit;
  font-size: 0.82rem;
  font-weight: 650;
  line-height: 1.3;
  text-align: left;
  overflow-wrap: anywhere;
  cursor: pointer;
  &:hover { border-color: ${color("primary")}; color: ${color("primarySoftText")}; }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 2px; }
`;

export const ListColumn = styled.div`
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-top: 1px solid ${color("border")};
  padding-top: 12px;

  @media (max-width: 900px) {
    flex: none;
  }
`;
export const SectionTitle = styled.h3`
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.35;
  color: ${color("text")};
  margin: 0;
  overflow-wrap: anywhere;
`;
export const EmptyMessage = styled.p`
  margin: 0;
  padding: 12px;
  background: ${color("surfaceAlt")};
  color: ${color("textSecondary")};
  border-radius: 10px;
  font-size: 0.9rem;
  line-height: 1.5;
`;
export const DirectionsList = styled.ul`
  list-style: none;
  padding: 3px 4px 3px 3px;
  margin: 0;
  min-height: 0;
  overflow-y: auto;
  display: grid;
  align-content: start;
  gap: 6px;
  @media (max-width: 900px) {
    overflow: visible;
  }
`;
export const DirectionItem = styled.li`
  margin: 0;
  padding: 0;
  min-width: 0;
`;
export const DirectionButton = styled.button`
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
  border: 1px solid ${selected("primary", "border")};
  border-radius: 10px;
  background: ${selected("primarySoft", "surface")};
  color: ${selected("primarySoftText", "text")};
  padding: 10px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  text-align: left;
  line-height: 1.45;
  overflow-wrap: anywhere;
  cursor: pointer;
  & > span { min-width: 0; }
  & > span:last-child { color: ${color("primarySoftText")}; flex: 0 0 auto; }
  &:hover { background: ${color("primarySoft")}; border-color: ${color("primary")}; }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 2px; }
`;
