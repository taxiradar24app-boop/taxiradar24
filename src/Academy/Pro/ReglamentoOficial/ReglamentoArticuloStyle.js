// Academia TaxiRadar24 · 03.03.08 — Reglamento.
// Estilos exclusivamente visuales. La lógica de acceso permanece intacta.
import styled from "styled-components";

const color = (key) => ({ theme }) => theme.academyUI.colors[key];
const layout = (key) => ({ theme }) => theme.academyUI.layout[key];
const shadow = (key) => ({ theme }) => theme.academyUI.shadow[key];

export const Page = styled.div`
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 100vh;
  background: ${color("background")};
  color: ${color("text")};
  display: flex;
  justify-content: center;
  padding: clamp(20px, 3vw, 40px) 0 64px;
`;

export const Layout = styled.div`
  display: flex;
  width: 100%;
  max-width: ${layout("maxWidth")};
  gap: clamp(18px, 2.5vw, 28px);
  align-items: flex-start;
  box-sizing: border-box;
  padding: 0 ${layout("gutter")};
  flex-direction: row-reverse;
  @media (max-width: 992px) {
    flex-direction: column;
    gap: 18px;
  }
`;

export const MainColumn = styled.div`
  flex: 1;
  width: 100%;
  max-width: 820px;

  background: ${color("surface")};
  color: ${color("textReading")};
  letter-spacing: 0;
  border: 1px solid ${color("border")};
  border-radius: 18px;
  box-shadow: ${shadow("card")};
  padding: clamp(18px, 3vw, 36px);
  min-width: 0;
  box-sizing: border-box;

  @media (max-width: 992px) { max-width: 100%; }
`;

export const Title = styled.h1`
  color: ${color("text")};
  font-size: clamp(1.65rem, 3vw, 2.25rem);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.025em;
  margin: 0 0 24px;
  overflow-wrap: anywhere;
`;

export const Section = styled.section`
  margin: 0 0 28px;
`;

export const SectionTitle = styled.h2`
  color: ${color("text")};
  font-size: clamp(1.15rem, 2vw, 1.3rem);
  font-weight: 750;
  line-height: 1.4;
  margin: 0 0 12px;
`;

export const Paragraph = styled.p`
  color: ${color("textReading")};
  font-size: 1.02rem;
  font-weight: 400;
  letter-spacing: 0;
  line-height: 1.8;
  margin: 0 0 14px;
  overflow-wrap: anywhere;
  strong { color: ${color("text")}; font-weight: 700; }
  a { color: ${color("primarySoftText")}; text-decoration: underline; text-underline-offset: 3px; }

  .official-text { color: ${color("primarySoftText")}; font-weight: 600; }
  .academy-text { color: ${color("success")}; font-weight: 600; }
  .exam-key-text { color: ${color("warning")}; font-weight: 700; }
`;

export const List = styled.ul`
  margin: 0 0 16px;
  padding-left: 1.4rem;
  li {
    color: ${color("textReading")};
    font-size: 1.02rem;
    font-weight: 400;
    letter-spacing: 0;
    line-height: 1.75;
    margin-bottom: 8px;
    overflow-wrap: anywhere;
  }
  li::marker { color: ${color("primarySoftText")}; }
`;

export const Paragraph01 = styled.p`
  color: ${color("warning")}; font-size: .9rem; font-weight: 600; line-height: 1.6;
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background: ${color("border")};
  margin: 28px 0;
`;

export const ExampleBox = styled.div`
  background: ${color("primarySoft")};
  border: 1px solid ${color("border")};
  border-left: 3px solid ${color("primary")};
  padding: 16px 18px;
  border-radius: 12px;
  color: ${color("text")};
  margin-bottom: 16px;
  font-size: 1rem;
  line-height: 1.7;
  overflow-wrap: anywhere;
  strong { color: ${color("text")}; font-weight: 700; }
  p { color: ${color("textReading")}; margin: 8px 0 0; }
`;

export const FAQItem = styled.div`
  background: ${color("surfaceAlt")};
  padding: 16px 18px;
  border: 1px solid ${color("border")};
  border-radius: 12px;
  margin-bottom: 14px;
  overflow-wrap: anywhere;
  h4 { color: ${color("text")}; margin: 0 0 8px; font-size: 1rem; font-weight: 700; line-height: 1.4; }
  p { color: ${color("textReading")}; margin: 0; font-size: 1rem; line-height: 1.7; }
`;

export const OfficialText = styled.span`
  color: ${color("primarySoftText")}; font-weight: 600;
`;

export const AcademyText = styled.span`
  color: ${color("success")}; font-weight: 600;
`;

export const ExamKeyText = styled.span`
  color: ${color("warning")}; font-weight: 700;
`;

