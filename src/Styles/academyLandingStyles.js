import styled from "styled-components";

// Portada aislada sobre los tokens ya incorporados en 03.03.01.
// No se cambia homeStyles.js ni los estilos de DEMO, PRO o Tools.
const ui = (theme) => theme.academyUI;

export const Landing = styled.main`
  --landing-bg: ${({ theme }) => ui(theme).colors.background};
  --landing-paper: ${({ theme }) => ui(theme).colors.surface};
  --landing-alt: ${({ theme }) => ui(theme).colors.surfaceAlt};
  --landing-ink: ${({ theme }) => ui(theme).colors.text};
  --landing-muted: ${({ theme }) => ui(theme).colors.textSecondary};
  --landing-line: ${({ theme }) => ui(theme).colors.border};
  --landing-blue: ${({ theme }) => ui(theme).colors.primary};
  --landing-blue-hover: ${({ theme }) => ui(theme).colors.primaryHover};
  --landing-accent: ${({ theme }) => ui(theme).colors.primarySoftText};
  --landing-blue-soft: ${({ theme }) => ui(theme).colors.primarySoft};
  --landing-success: ${({ theme }) => ui(theme).colors.success};
  --landing-success-soft: ${({ theme }) => ui(theme).colors.successSoft};
  --landing-focus: ${({ theme }) => ui(theme).colors.focus};
  --landing-shadow: ${({ theme }) => ui(theme).shadow.card};
  --landing-elevated: ${({ theme }) => ui(theme).shadow.elevated};
  --landing-gutter: ${({ theme }) => ui(theme).layout.gutter};
  --landing-max: ${({ theme }) => ui(theme).layout.maxWidth};
  color-scheme: ${({ theme }) => theme.mode === "dark" ? "dark" : "light"};
  background: var(--landing-bg);
  color: var(--landing-ink);
  min-height: 100vh;
  min-height: 100dvh;
  width: 100%;
  overflow-x: clip;
  font-size: 1rem;
  line-height: 1.55;
  & button:focus-visible, & a:focus-visible {
    outline: 2px solid var(--landing-focus);
    outline-offset: 3px;
  }
  & button { touch-action: manipulation; }
`;

export const Header = styled.header`
  background: var(--landing-paper);
  border-bottom: 1px solid var(--landing-line);
  padding-top: env(safe-area-inset-top, 0px);
  position: relative;
  z-index: 20;
`;

export const HeaderInner = styled.div`
  width: min(calc(100% - var(--landing-gutter) - var(--landing-gutter)), calc(var(--landing-max) - var(--landing-gutter) - var(--landing-gutter)));
  box-sizing: border-box;
  margin-inline: auto;
  min-height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  @media (max-width: 760px) { min-height: 70px; gap: 10px; }
  @media (max-width: 370px) { width: calc(100% - 24px); gap: 6px; }
`;

export const Brand = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: none;
  border: 0;
  color: var(--landing-ink);
  padding: 0;
  text-align: left;
  cursor: pointer;
  flex-shrink: 0;
  @media (max-width: 370px) { gap: 6px; }
`;

export const BrandLogo = styled.span`
  display: grid;
  place-items: center;
  background: transparent;
  height: 44px;
  width: 44px;
  overflow: hidden;
  border-radius: 12px;
  flex-shrink: 0;
  img { width: 100%; height: 100%; object-fit: contain; }
  @media (max-width: 760px) { width: 38px; height: 38px; border-radius: 9px; }
  @media (max-width: 350px) { width: 32px; height: 32px; }
`;

export const BrandWordmark = styled.span`
  font-size: 1rem;
  line-height: 1.1;
  font-weight: 850;
  letter-spacing: -.035em;
  white-space: nowrap;
  span { color: var(--landing-accent); }
  small { display: block; font-size: .64rem; letter-spacing: .2em; font-weight: 750; margin-top: 5px; }
  @media (max-width: 760px) { font-size: .88rem; small { font-size: .58rem; } }
  @media (max-width: 350px) { font-size: .79rem; small { font-size: .53rem; } }
  @media (max-width: 330px) { display: none; }
`;

export const HeaderNav = styled.nav`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 14px;
  @media (max-width: 850px) { display: none; }
`;

export const NavButton = styled.button`
  background: none;
  border: 0;
  padding: 12px 10px;
  font-weight: 650;
  font-size: .94rem;
  color: var(--landing-muted);
  text-align: left;
  cursor: pointer;
  border-radius: 8px;
  white-space: nowrap;
  &:hover { color: var(--landing-accent); background: var(--landing-alt); }
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
  @media (max-width: 760px) { gap: 7px; }
`;

const Button = styled.button`
  min-height: 46px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid transparent;
  border-radius: 11px;
  padding: 11px 20px;
  font-size: .95rem;
  font-weight: 700;
  line-height: 1.25;
  text-align: center;
  cursor: pointer;
  transition: background .16s ease, border-color .16s ease;
`;

export const PrimaryButton = styled(Button)`
  color: ${({ theme }) => ui(theme).colors.primaryText};
  background: var(--landing-blue);
  &:hover { background: var(--landing-blue-hover); }
`;

export const SecondaryButton = styled(Button)`
  background: var(--landing-paper);
  border-color: var(--landing-line);
  color: var(--landing-ink);
  &:hover { border-color: var(--landing-accent); color: var(--landing-accent); }
`;

export const DesktopAccess = styled(PrimaryButton)`
  white-space: nowrap;
  @media (max-width: 850px) { display: none; }
`;

export const MobileMenuButton = styled.button`
  display: none;
  border: 1px solid var(--landing-line);
  background: var(--landing-paper);
  color: var(--landing-ink);
  border-radius: 10px;
  width: 42px;
  height: 42px;
  font-size: 1.35rem;
  cursor: pointer;
  @media (max-width: 850px) { display: grid; place-items: center; }
`;

export const MobileNav = styled.nav`
  display: none;
  @media (max-width: 850px) {
    display: ${({ $open }) => $open ? "grid" : "none"};
    gap: 5px;
    border-top: 1px solid var(--landing-line);
    padding: 10px var(--landing-gutter) 18px;
    background: var(--landing-paper);
    & > button { width: 100%; }
  }
`;

export const Content = styled.div`
  width: min(calc(100% - var(--landing-gutter) - var(--landing-gutter)), calc(var(--landing-max) - var(--landing-gutter) - var(--landing-gutter)));
  box-sizing: border-box;
  margin-inline: auto;
  padding-bottom: 45px;
`;

export const Hero = styled.section`
  display: grid;
  grid-template-columns: minmax(0, .98fr) minmax(0, 1.02fr);
  gap: clamp(24px, 4vw, 56px);
  align-items: center;
  padding: clamp(34px, 5vw, 70px) 0 clamp(30px, 4vw, 48px);
  @media (max-width: 800px) { grid-template-columns: 1fr; gap: 28px; padding-top: 32px; }
`;

export const HeroCopy = styled.div`min-width: 0;`;

export const Eyebrow = styled.p`
  color: var(--landing-accent);
  font-size: .775rem;
  letter-spacing: .11em;
  font-weight: 800;
  text-transform: uppercase;
  margin: 0 0 16px;
`;

export const HeroTitle = styled.h1`
  margin: 0;
  font-size: clamp(2.75rem, 5.25vw, 4.65rem);
  font-weight: 800;
  line-height: 1.055;
  letter-spacing: -.055em;
  color: var(--landing-ink);
  overflow-wrap: normal;
  span { color: var(--landing-accent); }
  @media (max-width: 800px) { font-size: clamp(2.75rem, 10.2vw, 4rem); }
  @media (max-width: 380px) { font-size: 2.65rem; }
`;

export const HeroText = styled.p`
  color: var(--landing-muted);
  font-size: clamp(1.02rem, 1.5vw, 1.17rem);
  line-height: 1.65;
  margin: 21px 0 0;
  max-width: 34rem;
`;

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 11px;
  margin: 27px 0 20px;
  & > button { min-height: 50px; }
  @media (max-width: 400px) { & > button { flex: 1; padding-inline: 10px; } }
`;

export const HeroNote = styled.p`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  align-items: center;
  margin: 0;
  color: var(--landing-muted);
  font-size: .85rem;
  font-weight: 550;
  span { color: var(--landing-success); font-weight: 800; }
  span:not(:first-child) { margin-left: 9px; }
`;

export const HeroFigure = styled.figure`
  min-width: 0;
  margin: 0;
  border: 1px solid var(--landing-line);
  border-radius: 22px;
  overflow: hidden;
  background: ${({ theme }) => ui(theme).colors.heroBg};
  box-shadow: var(--landing-elevated);
  position: relative;
  aspect-ratio: 1.5;
  @media (max-width: 800px) { aspect-ratio: 1.5; border-radius: 17px; }
  @media (max-width: 420px) { aspect-ratio: 1.5; }
`;

export const HeroImage = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`;

export const FigureCaption = styled.figcaption`
  position: absolute;
  left: 14px;
  bottom: 14px;
  padding: 7px 12px;
  border: 1px solid rgba(255,255,255,.25);
  border-radius: 8px;
  background: rgba(20,20,20,.90);
  color: #fff;
  font-size: .8rem;
  font-weight: 650;
`;

export const Highlights = styled.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0,1fr));
  background: var(--landing-paper);
  border: 1px solid var(--landing-line);
  border-radius: 17px;
  padding: 22px 10px;
  box-shadow: var(--landing-shadow);
  @media (max-width: 920px) { grid-template-columns: repeat(2, minmax(0,1fr)); padding: 17px 7px; gap: 17px 0; }
`;

export const HighlightItem = styled.div`
  display: flex;
  align-items: center;
  min-width: 0;
  padding: 0 15px;
  border-right: 1px solid var(--landing-line);
  gap: 11px;
  &:last-child { border-right: 0; }
  @media (max-width: 920px) { &:nth-child(2) { border-right: 0; } }
  @media (max-width: 480px) { padding: 0 8px; align-items: flex-start; gap: 7px; }
`;

export const HighlightIcon = styled.span`
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  background: var(--landing-blue-soft);
  color: var(--landing-accent);
  font-size: 1.35rem;
  font-weight: 750;
  border-radius: 11px;
  @media (max-width: 480px) { width: 31px; height: 31px; font-size: 1.1rem; border-radius: 8px; }
`;

export const HighlightCopy = styled.div`
  min-width: 0;
  strong, span { display: block; }
  strong { font-size: .95rem; line-height: 1.25; font-weight: 750; }
  span { color: var(--landing-muted); font-size: .78rem; line-height: 1.4; margin-top: 3px; }
  @media (max-width: 480px) { strong { font-size: .86rem; } span { font-size: .73rem; } }
`;

export const Section = styled.section`
  padding-top: clamp(40px, 5vw, 60px);
  scroll-margin-top: 20px;
  &:focus { outline: none; }
`;

export const SectionHeading = styled.div`margin-bottom: 23px;`;
export const SectionTitle = styled.h2`
  margin: 0;
  font-size: clamp(1.65rem, 3vw, 2.15rem);
  line-height: 1.18;
  letter-spacing: -.035em;
  color: var(--landing-ink);
  font-weight: 750;
`;
export const SectionDescription = styled.p`
  color: var(--landing-muted);
  margin: 8px 0 0;
  font-size: 1rem;
  line-height: 1.55;
`;

export const ModuleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0,1fr));
  gap: 16px;
  @media (max-width: 850px) { grid-template-columns: repeat(2, minmax(0,1fr)); gap: 12px; }
  @media (max-width: 390px) { grid-template-columns: 1fr; }
`;

export const ModuleCard = styled.article`
  min-width: 0;
  padding: 22px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  background: var(--landing-paper);
  border: 1px solid var(--landing-line);
  border-radius: 16px;
  box-shadow: var(--landing-shadow);
  @media (max-width: 600px) { padding: 17px; }
`;

export const ModuleIcon = styled.span`
  width: 46px;
  height: 46px;
  border-radius: 12px;
  margin-bottom: 16px;
  display: grid;
  place-items: center;
  color: ${({ theme, $tone }) => ui(theme).colors.module[$tone].fg};
  background: ${({ theme, $tone }) => ui(theme).colors.module[$tone].bg};
  font-size: 1.55rem;
  font-weight: 750;
`;

export const ModuleName = styled.h3`
  color: var(--landing-ink);
  margin: 0;
  font-size: 1.2rem;
  line-height: 1.3;
  letter-spacing: -.02em;
  font-weight: 750;
  overflow-wrap: anywhere;
  @media (max-width: 600px) { font-size: 1.12rem; }
`;

export const ModuleDescription = styled.p`
  margin: 7px 0 17px;
  flex: 1;
  color: var(--landing-muted);
  font-size: .94rem;
  line-height: 1.55;
`;
export const ModuleType = styled.span`
  display: block;
  width: 100%;
  padding-top: 12px;
  border-top: 1px solid var(--landing-line);
  color: var(--landing-muted);
  font-size: .85rem;
  font-weight: 600;
`;

export const AccessGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0,1fr));
  gap: 16px;
  @media (max-width: 700px) { grid-template-columns: 1fr; }
`;
export const AccessCard = styled.article`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  background: var(--landing-paper);
  border: 1px solid ${({ $pro }) => $pro ? "var(--landing-accent)" : "var(--landing-line)"};
  border-radius: 18px;
  padding: 26px;
  box-shadow: var(--landing-shadow);
  @media (max-width: 480px) { padding: 20px; }
`;
export const AccessLabel = styled.span`
  border-radius: 7px;
  padding: 5px 9px;
  font-size: .78rem;
  line-height: 1.3;
  font-weight: 800;
  color: ${({ $pro }) => $pro ? "var(--landing-success)" : "var(--landing-accent)"};
  background: ${({ $pro }) => $pro ? "var(--landing-success-soft)" : "var(--landing-blue-soft)"};
`;
export const AccessTitle = styled.h3`
  color: var(--landing-ink);
  font-size: 1.45rem;
  font-weight: 750;
  letter-spacing: -.025em;
  margin: 13px 0 0;
`;
export const AccessDescription = styled.p`
  color: var(--landing-muted);
  margin: 8px 0 13px;
  font-size: 1rem;
`;
export const AccessList = styled.ul`
  padding: 0 0 0 20px;
  margin: 0 0 23px;
  color: var(--landing-muted);
  font-size: .95rem;
  li { margin: 5px 0; }
  li::marker { color: var(--landing-success); }
`;
export const AccessActions = styled.div`
  width: 100%;
  margin-top: auto;
  & > button { width: 100%; }
`;

export const Closing = styled.aside`
  margin-top: clamp(38px, 5vw, 52px);
  background: ${({ theme }) => ui(theme).colors.heroBg};
  border: 1px solid ${({ theme }) => ui(theme).colors.border};
  color: ${({ theme }) => ui(theme).colors.heroText};
  padding: 26px 30px;
  border-radius: 19px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
  @media (max-width: 700px) { align-items: flex-start; flex-direction: column; padding: 23px; & > button { width: 100%; } }
`;
export const ClosingTitle = styled.h2`
  margin: 0;
  font-size: 1.45rem;
  letter-spacing: -.025em;
  line-height: 1.3;
  font-weight: 750;
  color: ${({ theme }) => ui(theme).colors.heroText};
`;
export const ClosingDescription = styled.p`color: ${({ theme }) => ui(theme).colors.heroMuted}; margin: 5px 0 0; font-size: .95rem;`;
