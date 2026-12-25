
import styled from "styled-components";

import {
  HeroTitle,
  Section,
  ModuleGrid,
} from "../../Styles/academyLandingStyles";

export const ShopIntro = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  align-items: center;
  gap: clamp(24px, 5vw, 64px);
  padding: clamp(32px, 5vw, 64px)
    0 clamp(24px, 4vw, 44px);

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

export const ShopTitle = styled(HeroTitle)`
  font-size: clamp(2.1rem, 4.5vw, 3.65rem);
  line-height: 1.1;
  overflow-wrap: anywhere;

  @media (max-width: 800px) {
    font-size: clamp(2.05rem, 7vw, 3.3rem);
  }

  @media (max-width: 380px) {
    font-size: 2rem;
  }
`;

export const ShopAccess = styled.aside`
  min-width: 0;
  padding: clamp(20px, 3vw, 30px);
  background: var(--landing-paper);
  color: var(--landing-ink);
  border: 1px solid var(--landing-line);
  border-radius: 20px;
  box-shadow: var(--landing-shadow);

  h2 {
    margin: 0 0 18px;
    font-size: 1.35rem;
    line-height: 1.25;
    letter-spacing: -0.025em;
  }
`;

export const AccessOption = styled.div`
  & + & {
    border-top: 1px solid var(--landing-line);
    padding-top: 16px;
    margin-top: 18px;
  }

  h3 {
    margin: 0;
    font-size: 1rem;
    line-height: 1.3;
  }

  p {
    margin: 5px 0 13px;
    color: var(--landing-muted);
    font-size: 0.9rem;
    line-height: 1.5;
  }

  button {
    width: 100%;
  }
`;

export const ShopFeatures = styled(Section)`
  padding-top: 18px;
`;

export const FeatureGrid = styled(ModuleGrid)`
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;
