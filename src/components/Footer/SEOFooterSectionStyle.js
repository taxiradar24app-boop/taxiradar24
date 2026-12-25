import styled, { css } from "styled-components";
import { Link } from "react-router-dom";

const color = (key) => ({ theme }) => theme.academyUI.colors[key];

export const Wrapper = styled.section`
  --footer-gutter: ${({ theme }) => theme.academyUI.layout.gutter};
  --footer-max: ${({ theme }) => theme.academyUI.layout.maxWidth};
  box-sizing: border-box;
  width: min(calc(100% - var(--footer-gutter) - var(--footer-gutter)), calc(var(--footer-max) - var(--footer-gutter) - var(--footer-gutter)));
  margin: 12px auto 28px;
  padding: clamp(20px, 3vw, 32px);
  background: ${color("surface")};
  color: ${color("text")};
  border: 1px solid ${color("border")};
  border-radius: 16px;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 22px;
  @media (max-width: 992px) { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  @media (max-width: 768px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 520px) { grid-template-columns: 1fr; gap: 18px; }
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`;

export const Title = styled.h4`
  color: ${color("text")};
  margin: 0 0 5px;
  font-size: .9rem;
  font-weight: 750;
  line-height: 1.3;
`;

const linkStyle = css`
  color: ${color("textSecondary")};
  font-size: .85rem;
  font-weight: 500;
  line-height: 1.5;
  text-decoration: none;
  overflow-wrap: anywhere;
  &:hover { color: ${color("primarySoftText")}; text-decoration: underline; }
  &:focus-visible { outline: 2px solid ${color("focus")}; outline-offset: 3px; border-radius: 3px; }
`;

export const StyledLink = styled(Link)`
  ${linkStyle}
`;

export const SocialLink = styled.a`
  ${linkStyle}
  display: inline-flex;
  align-items: center;
  gap: 9px;
`;

export const SocialIcon = styled.img`
  width: 18px;
  height: 18px;
  object-fit: contain;
  display: block;
  flex-shrink: 0;
`;

export const SocialLabel = styled.span`
  display: inline-block;
  min-width: 0;
`;
