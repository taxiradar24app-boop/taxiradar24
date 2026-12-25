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
  padding: clamp(24px, 4vw, 48px) ${layout("gutter")} 64px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Main = styled.div`
  width: 100%;
  max-width: 860px;
  margin: 0 auto;

  background: ${color("surface")};
  color: ${color("textReading")};
  letter-spacing: 0;
  border: 1px solid ${color("border")};
  border-radius: 18px;
  box-shadow: ${shadow("card")};
  padding: clamp(18px, 3vw, 36px);
  min-width: 0;
  box-sizing: border-box;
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
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background: ${color("border")};
  margin: 28px 0;
`;

export const LockBox = styled.div`
  margin: 32px 0 0;
  padding: clamp(16px, 3vw, 24px);
  border-radius: 14px;
  background: ${color("surfaceAlt")};
  border: 1px solid ${color("border")};
  text-align: center;
  color: ${color("text")};
  line-height: 1.65;
  span {
    display: inline-block;
    margin-top: 12px;
    color: ${color("primarySoftText")};
    cursor: pointer;
    font-weight: 750;
    text-decoration: underline;
    text-underline-offset: 3px;
    &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; }
  }
`;

