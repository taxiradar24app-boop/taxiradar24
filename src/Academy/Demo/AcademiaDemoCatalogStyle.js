import styled from "styled-components";

const ui = (theme) => theme.academyUI;

// Presentación aislada al índice DEMO: los módulos existentes no se reestilizan.
export const DemoPage = styled.div`
  --demo-bg: ${({ theme }) => ui(theme).colors.background};
  --demo-paper: ${({ theme }) => ui(theme).colors.surface};
  --demo-alt: ${({ theme }) => ui(theme).colors.surfaceAlt};
  --demo-ink: ${({ theme }) => ui(theme).colors.text};
  --demo-muted: ${({ theme }) => ui(theme).colors.textSecondary};
  --demo-line: ${({ theme }) => ui(theme).colors.border};
  --demo-blue: ${({ theme }) => ui(theme).colors.primary};
  --demo-blue-hover: ${({ theme }) => ui(theme).colors.primaryHover};
  --demo-accent: ${({ theme }) => ui(theme).colors.primarySoftText};
  --demo-blue-soft: ${({ theme }) => ui(theme).colors.primarySoft};
  --demo-success: ${({ theme }) => ui(theme).colors.success};
  --demo-focus: ${({ theme }) => ui(theme).colors.focus};
  --demo-shadow: ${({ theme }) => ui(theme).shadow.card};
  --demo-gutter: ${({ theme }) => ui(theme).layout.gutter};
  --demo-max: ${({ theme }) => ui(theme).layout.maxWidth};
  width: 100%;
  min-width: 0;
  min-height: calc(100dvh - 76px);
  background: var(--demo-bg);
  color: var(--demo-ink);
  color-scheme: ${({ theme }) => theme.mode === "dark" ? "dark" : "light"};
  padding: clamp(18px, 3vw, 36px) 0 42px;
  font-size: 1rem;
  line-height: 1.55;
  & button:focus-visible { outline: 2px solid var(--demo-focus); outline-offset: 3px; }
  & button { touch-action: manipulation; font-family: inherit; }
`;

export const DemoContent = styled.div`
  width: min(calc(100% - var(--demo-gutter) - var(--demo-gutter)), calc(var(--demo-max) - var(--demo-gutter) - var(--demo-gutter)));
  margin-inline: auto;
  box-sizing: border-box;
  min-width: 0;
`;

export const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 20px;
`;
export const Breadcrumb = styled.p`
  margin: 0;
  color: var(--demo-muted);
  font-size: .88rem;
  font-weight: 650;
  span { padding-inline: 5px; }
`;

export const Welcome = styled.div`
  display: grid;
  grid-template-columns: minmax(0,1.45fr) minmax(0,1fr);
  gap: 24px;
  margin-bottom: clamp(34px, 4vw, 52px);
  align-items: stretch;
  @media (max-width: 780px) { grid-template-columns: 1fr; gap: 14px; }
`;

export const WelcomeCopy = styled.section`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: clamp(24px, 3vw, 34px);
  background: var(--demo-paper);
  border: 1px solid var(--demo-line);
  border-radius: 20px;
  box-shadow: var(--demo-shadow);
  min-width: 0;
`;
export const DemoBadge = styled.span`
  display: inline-flex;
  color: var(--demo-accent);
  background: var(--demo-blue-soft);
  padding: 5px 10px;
  border-radius: 7px;
  font-weight: 800;
  font-size: .8rem;
  line-height: 1.35;
`;
export const Title = styled.h1`
  margin: 13px 0 0;
  font-size: clamp(1.95rem, 3.8vw, 3rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -.045em;
  color: var(--demo-ink);
  overflow-wrap: anywhere;
`;
export const Description = styled.p`
  margin: 14px 0 0;
  color: var(--demo-muted);
  font-size: clamp(.99rem, 1.5vw, 1.08rem);
  line-height: 1.65;
  max-width: 38rem;
`;
export const WelcomeActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin-top: 24px;
  gap: 10px;
  @media (max-width: 430px) { width: 100%; flex-direction: column; }
`;
const Action = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  min-height: 45px;
  padding: 11px 20px;
  border-radius: 11px;
  font-size: .94rem;
  font-weight: 700;
  line-height: 1.25;
  text-align: center;
  border: 1px solid transparent;
`;
export const PrimaryAction = styled(Action)`
  color: ${({ theme }) => ui(theme).colors.primaryText};
  background: var(--demo-blue);
  &:hover { background: var(--demo-blue-hover); }
`;
export const SecondaryAction = styled(Action)`
  color: var(--demo-ink);
  background: var(--demo-paper);
  border-color: var(--demo-line);
  &:hover { border-color: var(--demo-accent); color: var(--demo-accent); }
`;
export const AccessCard = styled.aside`
  min-width: 0;
  background: var(--demo-paper);
  border: 1px solid var(--demo-line);
  border-radius: 20px;
  padding: clamp(24px, 3vw, 34px);
  box-shadow: var(--demo-shadow);
`;
export const AccessTitle = styled.h2`
  margin: 0;
  font-size: 1.34rem;
  font-weight: 750;
  letter-spacing: -.02em;
  line-height: 1.25;
  color: var(--demo-ink);
`;
export const AccessText = styled.p`
  color: var(--demo-muted);
  margin: 8px 0 19px;
  font-size: .94rem;
`;
export const AccessList = styled.ul`
  list-style: none;
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  color: var(--demo-muted);
  font-size: .94rem;
  li { display: flex; align-items: baseline; gap: 10px; }
  span { color: var(--demo-success); font-weight: 800; }
`;
export const SectionHeading = styled.div`
  margin-bottom: 22px;
`;
export const SectionTitle = styled.h2`
  margin: 0;
  font-size: clamp(1.5rem, 2.8vw, 2rem);
  font-weight: 750;
  letter-spacing: -.035em;
  line-height: 1.2;
  color: var(--demo-ink);
`;
export const SectionDescription = styled.p`
  margin: 8px 0 0;
  font-size: .95rem;
  color: var(--demo-muted);
`;
export const ModuleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0,1fr));
  gap: 16px;
  @media (max-width: 1050px) { grid-template-columns: repeat(2, minmax(0,1fr)); }
  @media (max-width: 480px) { grid-template-columns: 1fr; gap: 12px; }
`;
export const ModuleLink = styled.button`
  display: flex;
  flex-direction: column;
  gap: 0;
  align-items: flex-start;
  text-align: left;
  padding: 22px;
  background: var(--demo-paper);
  border: 1px solid var(--demo-line);
  border-radius: 16px;
  color: var(--demo-ink);
  box-shadow: var(--demo-shadow);
  min-width: 0;
  cursor: pointer;
  transition: border-color .16s ease, transform .16s ease;
  &:hover { border-color: var(--demo-accent); transform: translateY(-2px); }
  @media (prefers-reduced-motion: reduce) { transition: none; &:hover { transform: none; } }
  @media (max-width: 600px) { padding: 19px; }
`;
export const ModuleIcon = styled.span`
  width: 46px; height: 46px;
  border-radius: 12px;
  display: grid; place-items: center;
  margin-bottom: 15px;
  background: ${({ theme, $tone }) => ui(theme).colors.module[$tone].bg};
  color: ${({ theme, $tone }) => ui(theme).colors.module[$tone].fg};
  font-size: 1.55rem;
  font-weight: 750;
  flex-shrink: 0;
`;
export const ModuleName = styled.span`
  display: block;
  color: var(--demo-ink);
  font-size: 1.15rem;
  font-weight: 750;
  line-height: 1.3;
  letter-spacing: -.02em;
  overflow-wrap: anywhere;
`;
export const ModuleDescription = styled.span`
  display: block;
  margin: 8px 0 18px;
  color: var(--demo-muted);
  font-size: .94rem;
  line-height: 1.56;
  flex: 1;
`;
export const ModuleFooter = styled.span`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  width: 100%;
  border-top: 1px solid var(--demo-line);
  padding-top: 12px;
  margin-top: auto;
`;
export const ModuleCount = styled.span`
  font-size: .8rem;
  font-weight: 650;
  color: var(--demo-muted);
`;
export const ModuleAction = styled.span`
  font-size: .86rem;
  font-weight: 750;
  color: var(--demo-accent);
`;
