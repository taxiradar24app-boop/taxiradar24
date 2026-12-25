import styled, { css } from "styled-components";

// La misma paleta que la portada pública, sin redefinir el proveedor de temas.
const color = (key) => ({ theme }) => theme.academyUI.colors[key];
const focus = css`
  &:focus-visible {
    outline: 2px solid ${color("focus")};
    outline-offset: 3px;
  }
`;
const button = css`
  font-family: inherit;
  cursor: pointer;
  touch-action: manipulation;
  ${focus}
`;

export const HeaderWrapper = styled.header`
  width: 100%;
  position: sticky;
  top: 0;
  z-index: 5000;
  background: ${color("surface")};
  color: ${color("text")};
  border-bottom: 1px solid ${color("border")};
  box-shadow: ${({ theme }) => theme.academyUI.shadow.card};
  padding-top: ${({ $withSafeTop }) =>
    $withSafeTop ? "env(safe-area-inset-top, 0px)" : "0px"};
`;

export const HeaderInner = styled.div`
  --header-gutter: ${({ theme }) => theme.academyUI.layout.gutter};
  --header-max: ${({ theme }) => theme.academyUI.layout.maxWidth};
  box-sizing: border-box;
  width: min(calc(100% - var(--header-gutter) - var(--header-gutter)), calc(var(--header-max) - var(--header-gutter) - var(--header-gutter)));
  margin-inline: auto;
  min-height: 76px;
  padding: 10px 0;
  display: grid;
  align-items: center;
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  gap: 12px;
  @media (min-width: 961px) and (max-width: 1199px) {
    grid-template-columns: minmax(0, 1fr) auto auto;
    row-gap: 8px;
  }
  @media (max-width: 960px) {
    min-height: 64px;
    grid-template-columns: minmax(0, 1fr) auto auto;
    gap: 8px;
  }
  @media (max-width: 370px) {
    width: calc(100% - 24px);
    gap: 6px;
  }
`;

export const Logo = styled.button.attrs({ type: "button" })`
  ${button}
  background: transparent;
  border: none;
  padding: 8px 0;
  text-align: left;
  font-size: 1rem;
  font-weight: 800;
  color: ${color("primarySoftText")};
  white-space: nowrap;
  &:hover { color: ${color("text")}; }
  @media (max-width: 370px) { font-size: .83rem; }
`;

export const Nav = styled.nav`
  display: flex;
  gap: clamp(7px, 1.1vw, 15px);
  align-items: center;
  justify-content: center;
  min-width: 0;
  @media (min-width: 961px) and (max-width: 1199px) {
    grid-column: 1 / -1;
    grid-row: 2;
    justify-content: flex-start;
    gap: 18px;
  }
  @media (max-width: 960px) { display: none; }
`;

export const NavItem = styled.button.attrs({ type: "button" })`
  ${button}
  border: none;
  background: ${({ theme, $active }) => $active ? theme.academyUI.colors.primarySoft : "transparent"};
  color: ${({ theme, $active, danger }) =>
    danger ? theme.academyUI.colors.danger :
    $active ? theme.academyUI.colors.primarySoftText : theme.academyUI.colors.textSecondary};
  padding: 10px 6px;
  border-radius: 8px;
  font-size: .84rem;
  font-weight: 650;
  line-height: 1.3;
  white-space: nowrap;
  &:hover { background: ${color("surfaceAlt")}; color: ${color("text")}; }
  @media (max-width: 960px) {
    width: 100%;
    padding: 12px;
    font-size: .97rem;
    text-align: left;
    white-space: normal;
  }
`;

export const HeaderAppearance = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
`;
export const HeaderRightDesktop = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  &:empty { display: none; }
  @media (max-width: 960px) { display: none; }
`;
export const HeaderRightMobile = styled.div`
  display: none;
  @media (max-width: 960px) {
    display: flex;
    align-items: center;
  }
`;

export const DesktopMenuWrap = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const DesktopUserButton = styled.button`
  ${button}
  width: 42px;
  height: 42px;
  border: 1px solid ${color("border")};
  border-radius: 12px;
  background: ${color("heroBg")};
  display: grid;
  place-items: center;
  padding: 0;
  &:hover { border-color: ${color("focus")}; }
`;
export const DesktopUserImage = styled.img`
  width: 30px;
  height: 30px;
  object-fit: contain;
`;
export const DesktopDropdown = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  min-width: 210px;
  padding: 8px;
  border-radius: 14px;
  background: ${color("surface")};
  border: 1px solid ${color("border")};
  box-shadow: ${({ theme }) => theme.academyUI.shadow.elevated};
  opacity: ${({ open }) => (open ? 1 : 0)};
  visibility: ${({ open }) => (open ? "visible" : "hidden")};
  pointer-events: ${({ open }) => (open ? "auto" : "none")};
  transform: ${({ open }) => open ? "translateY(0)" : "translateY(-5px)"};
  transition: opacity 160ms ease, transform 160ms ease;
  z-index: 6000;
`;
export const DesktopDropdownItem = styled.button.attrs({ type: "button" })`
  ${button}
  width: 100%;
  border: none;
  background: transparent;
  color: ${({ theme, danger }) => danger ? theme.academyUI.colors.danger : theme.academyUI.colors.text};
  text-align: left;
  font-size: .95rem;
  font-weight: 650;
  padding: 12px;
  border-radius: 8px;
  &:hover { background: ${color("surfaceAlt")}; }
`;
export const DesktopDropdownDivider = styled.div`
  height: 1px;
  width: 100%;
  margin: 5px 0;
  background: ${color("border")};
`;
export const CTAButton = styled.button.attrs({ type: "button" })`
  ${button}
  width: 100%;
  border: 1px solid transparent;
  background: ${color("primary")};
  color: ${color("primaryText")};
  font-weight: 750;
  min-height: 45px;
  padding: 12px 16px;
  border-radius: 11px;
  font-size: .95rem;
  &:hover { background: ${color("primaryHover")}; }
`;
export const MobileButton = styled(DesktopUserButton)`
  width: 42px;
  height: 42px;
  img { width: 30px; height: 30px; object-fit: contain; }
  @media (max-width: 370px) { width: 38px; }
`;
export const DrawerOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, .45);
  backdrop-filter: blur(4px);
  z-index: 99998;
  opacity: ${({ open }) => open ? 1 : 0};
  pointer-events: ${({ open }) => open ? "auto" : "none"};
  transition: opacity 220ms ease;
`;
export const MobileDrawer = styled.div`
  position: fixed;
  inset: 0 0 0 auto;
  width: min(90vw, 360px);
  height: 100dvh;
  background: ${color("surface")};
  color: ${color("text")};
  border-left: 1px solid ${color("border")};
  padding-top: ${({ $withSafeTop }) =>
    $withSafeTop ? "calc(env(safe-area-inset-top, 0px) + 18px)" : "18px"};
  z-index: 99999;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  transform: translateX(${({ open }) => open ? "0%" : "100%"});
  visibility: ${({ open }) => open ? "visible" : "hidden"};
  transition: transform 230ms ease;
  @media (prefers-reduced-motion: reduce) { transition: none; }
`;
export const DrawerContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 20px max(24px, env(safe-area-inset-bottom, 0px));
`;
export const DrawerClose = styled.button.attrs({ type: "button" })`
  ${button}
  position: absolute;
  top: ${({ $withSafeTop }) =>
    $withSafeTop ? "calc(env(safe-area-inset-top, 0px) + 20px)" : "20px"};
  right: 16px;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid ${color("border")};
  background: ${color("surfaceAlt")};
  border-radius: 8px;
  font-size: 1.15rem;
  line-height: 1;
  color: ${color("text")};
`;
export const DrawerDivider = styled.hr`
  width: 100%;
  border: none;
  height: 1px;
  margin: 8px 0;
  background: ${color("border")};
`;
export const DemoInfoBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px;
  background: ${color("surfaceAlt")};
  border: 1px solid ${color("border")};
  border-radius: 12px;
`;
export const DemoInfoTitle = styled.div`
  font-size: .95rem;
  font-weight: 750;
  color: ${color("primarySoftText")};
`;
export const DemoInfoText = styled.div`
  font-size: .87rem;
  line-height: 1.45;
  color: ${color("textSecondary")};
`;
export const DrawerActionWrap = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
`;
export const DrawerUserTop = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding-right: 42px;
`;
export const DrawerUserIdentity = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`;
export const DrawerUserAvatar = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid ${color("border")};
  background: ${color("heroBg")};
  flex-shrink: 0;
`;
export const DrawerUserName = styled.div`
  font-size: 1rem;
  font-weight: 750;
  line-height: 1.2;
  color: ${color("text")};
  overflow-wrap: anywhere;
`;
export const DrawerPrimaryGhostButton = styled.button`
  ${button}
  width: 100%;
  border-radius: 11px;
  background: ${color("surfaceAlt")};
  color: ${color("text")};
  font-size: .95rem;
  font-weight: 700;
  line-height: 1.3;
  padding: 13px 15px;
  border: 1px solid ${color("border")};
  &:hover { border-color: ${color("focus")}; }
`;
