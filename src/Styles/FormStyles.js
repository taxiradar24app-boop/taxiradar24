import styled, { css } from "styled-components";

// Academia: los componentes de autenticación utilizan la misma paleta que el aula.
const color = (key) => ({ theme }) => theme.academyUI.colors[key];
const fieldBorder = ({ theme }) => theme.mode === "dark" ? "#777777" : "#858585";
const visibleFocus = css`
  outline: 2px solid ${color("focus")};
  outline-offset: 3px;
`;

export const AuthContainer = styled.div`
  box-sizing: border-box;
  width: 100%;
  min-height: 100vh;
  min-height: calc(100dvh - env(safe-area-inset-bottom, 0px));
  display: grid;
  place-items: center;
  padding: max(24px, env(safe-area-inset-top, 0px)) 16px 24px;
  background: ${color("background")};
  color: ${color("text")};
  color-scheme: ${({ theme }) => theme.mode === "dark" ? "dark" : "light"};
  @media (max-width: 480px) {
    padding: max(16px, env(safe-area-inset-top, 0px)) 12px 16px;
  }
`;

export const AuthCard = styled.div`
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  max-width: 480px;
  background: ${color("surface")};
  color: ${color("text")};
  border: 1px solid ${color("border")};
  border-radius: ${({ theme }) => theme.academyUI.radius.lg};
  padding: clamp(20px, 4vw, 32px);
  box-shadow: ${({ theme }) => theme.academyUI.shadow.card};
  overflow-wrap: anywhere;
`;

export const LogoWrap = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 16px;
`;

export const LogoImage = styled.img`
  display: block;
  width: clamp(72px, 13vw, 88px);
  height: auto;
  object-fit: contain;
  border-radius: 14px;
`;

export const AuthTitle = styled.h1`
  margin: 0 0 8px;
  text-align: center;
  color: ${color("text")};
  font-size: clamp(1.7rem, 3.6vw, 2.1rem);
  font-weight: ${({ theme }) => theme.fontWeights.heavy};
  line-height: 1.2;
  letter-spacing: ${({ theme }) => theme.letterSpacings.tighter};
`;

export const AuthSubtitle = styled.p`
  max-width: 440px;
  margin: 0 auto 20px;
  text-align: center;
  color: ${color("textSecondary")};
  font-size: 1rem;
  font-weight: ${({ theme }) => theme.fontWeights.regular};
  line-height: ${({ theme }) => theme.lineHeights.body};
`;

// Limita la apariencia del botón de Google a la zona de acceso, sin tocar su lógica.
export const GoogleArea = styled.div`
  width: 100%;
  min-width: 0;
  color: ${color("textSecondary")};

  && button {
    box-sizing: border-box;
    width: 100%;
    max-width: 100%;
    min-width: 0;
    min-height: 50px;
    padding: 12px 14px;
    border-radius: ${({ theme }) => theme.academyUI.radius.md};
    border: 1px solid ${fieldBorder};
    background: ${color("surface")};
    color: ${color("text")};
    box-shadow: none;
    filter: none;
    &:hover:not(:disabled) {
      background: ${color("surfaceAlt")};
      box-shadow: none;
      transform: none;
      filter: none;
    }
    &:focus-visible {
      ${visibleFocus}
    }
    &:disabled {
      background: ${color("surfaceAlt")};
      color: ${color("textMuted")};
      cursor: not-allowed;
    }
  }
`;

export const Form = styled.form`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  margin: 16px auto 0;
  gap: 12px;
  width: 100%;
  max-width: 440px;
  background: transparent;
  padding: 0;
  border: none;
  border-radius: 0;
  box-shadow: none;
`;

const fieldType = css`
  box-sizing: border-box;
  min-height: 50px;
  padding: 0 14px;
  color: ${color("text")};
  font-size: 1rem;
  font-weight: ${({ theme }) => theme.fontWeights.regular};
  line-height: 1.5;

  &::placeholder {
    color: ${color("textMuted")};
    opacity: 1;
  }
  &:-webkit-autofill {
    -webkit-text-fill-color: ${color("text")};
    -webkit-box-shadow: 0 0 0 1000px ${color("surface")} inset;
    caret-color: ${color("text")};
  }
`;

export const Input = styled.input`
  ${fieldType}
  width: 100%;
  min-width: 0;
  border-radius: ${({ theme }) => theme.academyUI.radius.md};
  border: 1px solid ${fieldBorder};
  background: ${color("surface")};
  &:focus {
    ${visibleFocus}
    border-color: ${color("focus")};
  }
`;

export const Button = styled.button`
  box-sizing: border-box;
  width: 100%;
  min-height: 50px;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.academyUI.radius.md};
  padding: 12px 16px;
  font-family: inherit;
  font-size: 1rem;
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  line-height: 1.3;
  cursor: pointer;
  background: ${color("primary")};
  color: ${color("primaryText")};
  transition: background 0.18s ease, border-color 0.18s ease;
  touch-action: manipulation;
  &:hover:not(:disabled) {
    background: ${color("primaryHover")};
  }
  &:focus-visible {
    ${visibleFocus}
  }
  &:disabled {
    background: ${color("surfaceAlt")};
    color: ${color("textMuted")};
    border-color: ${color("border")};
    opacity: 1;
    cursor: not-allowed;
  }

  ${({ $variant }) =>
    $variant === "danger" &&
    css`
      background: ${color("dangerSoft")};
      color: ${color("danger")};
      border-color: ${color("danger")};
      &:hover:not(:disabled) {
        background: ${color("surfaceAlt")};
      }
    `}
`;

export const TextLink = styled.span`
  align-self: center;
  max-width: 100%;
  font-family: inherit;
  color: ${color("primarySoftText")};
  background: transparent;
  border: none;
  padding: 5px 3px;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1.5;
  cursor: pointer;
  text-align: center;
  text-decoration: underline;
  text-underline-offset: 3px;
  &:hover {
    color: ${color("text")};
  }
  &:focus-visible {
    ${visibleFocus}
  }
`;

export const AuthMessage = styled.div`
  box-sizing: border-box;
  width: 100%;
  border-radius: ${({ theme }) => theme.academyUI.radius.md};
  padding: 12px 14px;
  text-align: center;
  white-space: pre-line;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: ${({ theme }) => theme.lineHeights.body};

  ${({ type }) =>
    type === "success"
      ? css`
          background: ${color("successSoft")};
          border: 1px solid ${color("success")};
          color: ${color("success")};
        `
      : css`
          background: ${color("dangerSoft")};
          border: 1px solid ${color("danger")};
          color: ${color("danger")};
        `}
`;

export const RecaptchaWrap = styled.div`
  width: 100%;
  max-width: 440px;
  margin: 12px auto 0;
`;

export const PhoneField = styled.div`
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 50px;
  display: flex;
  align-items: stretch;
  border-radius: ${({ theme }) => theme.academyUI.radius.md};
  border: 1px solid ${fieldBorder};
  background: ${color("surface")};
  overflow: hidden;
  &:focus-within {
    ${visibleFocus}
    border-color: ${color("focus")};
  }
`;

export const PhonePrefix = styled.div`
  min-width: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 10px;
  color: ${color("text")};
  font-size: 1rem;
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  border-right: 1px solid ${color("border")};
  background: ${color("surfaceAlt")};
`;

export const PhoneInput = styled.input`
  ${fieldType}
  flex: 1;
  width: 0;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
`;
