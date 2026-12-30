import styled from "styled-components";

const colors = (theme) => theme.academyUI.colors;

export const UserMenuRoot = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
`;

export const UserIconButton = styled.button`
  width: ${({ mobile }) => (mobile ? "42px" : "44px")};
  height: ${({ mobile }) => (mobile ? "42px" : "44px")};

  display: flex;
  align-items: center;
  justify-content: center;

  border: 1px solid ${({ theme }) => colors(theme).border};
  border-radius: 12px;

  background: ${({ theme }) => colors(theme).surfaceAlt};
  color: ${({ theme }) => colors(theme).text};

  cursor: pointer;

  transition:
    background 0.18s ease,
    border-color 0.18s ease,
    transform 0.18s ease;

  &:hover {
    background: ${({ theme }) => colors(theme).surface};
  }

  &:focus-visible {
    outline: 2px solid #3264df;
    outline-offset: 3px;
  }

  &:active {
    transform: scale(0.97);
  }
`;

export const UserIconGlyph = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: ${({ mobile }) => (mobile ? "40px" : "42px")};
    height: ${({ mobile }) => (mobile ? "40px" : "42px")};

    object-fit: contain;

    filter: ${({ theme }) =>
      theme.mode === "dark"
        ? "brightness(0) invert(1)"
        : "brightness(0)"};
  }
`;

export const UserDropdown = styled.div`
  position: absolute;

  top: ${({ mobile }) => (mobile ? "52px" : "54px")};
  right: 0;

  min-width: ${({ mobile }) => (mobile ? "190px" : "230px")};

  overflow: hidden;
  border-radius: 14px;

  background: ${({ theme }) => colors(theme).surface};
  border: 1px solid ${({ theme }) => colors(theme).border};

  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 18px 44px rgba(0, 0, 0, 0.45)"
      : "0 12px 32px rgba(0, 0, 0, 0.15)"};

  z-index: 100000;
`;

export const UserDropdownItem = styled.button`
  display: block;
  width: 100%;

  border: none;
  background: transparent;

  text-align: left;
  cursor: pointer;

  padding: 15px 16px;

  color: ${({ theme }) => colors(theme).text};

  font-size: 0.96rem;
  font-weight: 600;

  transition:
    background 0.18s ease,
    color 0.18s ease;

  &:hover {
    background: ${({ theme }) => colors(theme).surfaceAlt};
  }

  &:focus-visible {
    outline: 2px solid #3264df;
    outline-offset: -2px;
  }
`;

export const UserDropdownDivider = styled.div`
  width: 100%;
  height: 1px;

  background: ${({ theme }) => colors(theme).border};
`;