import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { resolveNavigation } from "@/navigator/navigationConfig";
import { useAuth } from "@/navigator/sections/auth/useAuth";
import { useThemeMode } from "@/context/ThemeContext";
import AcademyThemeSelector from "@/components/Academy/AcademyThemeSelector";

import { useSupportNotifications, SupportBadge } from "@/Support/SupportNotifications";

const iconoUsuario = "/assets/iconoUsuario-70.webp";
const avatarFallback = "/assets/iconoUsuario-70.webp";

import {
  HeaderWrapper,
  HeaderInner,
  Logo,
  Nav,
  NavItem,
  HeaderRightDesktop,
  HeaderAppearance,
  HeaderRightMobile,
  MobileButton,
  MobileDrawer,
  DrawerOverlay,
  DrawerContent,
  DrawerClose,
  CTAButton,
  DrawerDivider,
  DemoInfoBox,
  DemoInfoTitle,
  DemoInfoText,
  DesktopUserButton,
  DesktopUserImage,
  DesktopMenuWrap,
  DesktopDropdown,
  DesktopDropdownItem,
  DesktopDropdownDivider,
  DrawerActionWrap,
  DrawerUserTop,
  DrawerUserIdentity,
  DrawerUserAvatar,
  DrawerUserName,
  DrawerPrimaryGhostButton,
} from "./HeaderAcademiaStyle";

export default function HeaderAcademia({ withSafeTop = true }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { preference, setThemePreference } = useThemeMode();

  const { user, userData, subscription, needsProOnboarding, logout } = useAuth();

  const support = useSupportNotifications();

  const [openDrawer, setOpenDrawer] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState(false);

  const desktopMenuRef = useRef(null);

  const { academy, showUpgradeCTA } = resolveNavigation({ user, subscription });

  const isProSub = subscription?.active === true;
  const basePath = isProSub ? "/academia/pro" : "/academia/demo";

  const profilePath = needsProOnboarding ? "/perfil/pro-check" : "/perfil";
  const progressPath = needsProOnboarding ? "/perfil/pro-check" : "/progreso";

  const accountLabel = user ? "Perfil" : "Login / Registro";

  const displayName =
    user?.displayName ||
    userData?.displayName ||
    (user?.email ? user.email.split("@")[0] : "Invitado");

  const normalizeSlug = (id = "") =>
    id.replace(/^demo-/, "").replace(/^pro-/, "");

  const navItems = useMemo(() => {
    const mappedAcademyItems = (academy || []).map((item) => {
      const slug = normalizeSlug(item.id);
      return {
        ...item,
        path: `${basePath}/${slug}`,
      };
    });

    const extraItems = [
      {
        id: "vias-principales",
        label: "Vías Principales",
        path: `${basePath}/vias-principales`,
      },
      {
        id: "tarifas",
        label: "Tarifas",
        path: `${basePath}/tarifas`,
      },
      {
        id: "progreso",
        label: "Progreso",
        path: progressPath,
      },
    ];

    const merged = [...mappedAcademyItems, ...extraItems];

    return merged.filter(
      (item, index, arr) =>
        arr.findIndex((entry) => entry.path === item.path) === index
    );
  }, [academy, basePath, progressPath]);

  const go = (path) => {
    if (!path) return;
    navigate(path);
    setOpenDrawer(false);
    setOpenDesktopMenu(false);
  };

  const goHome = () => {
    go("/");
  };

  const goAccount = () => {
    if (user) {
      go(profilePath);
      return;
    }
    go("/login");
  };

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      setOpenDrawer(false);
      setOpenDesktopMenu(false);
    }
  };

  const isActive = (path) => location.pathname.startsWith(path);

  useEffect(() => {
    if (!openDrawer) return;

    const prevOverflow = document.body.style.overflow;
    const prevTouchAction = document.body.style.touchAction;

    document.body.style.overflow = "hidden";
    document.body.style.touchAction = "none";

    return () => {
      document.body.style.overflow = prevOverflow || "";
      document.body.style.touchAction = prevTouchAction || "";
    };
  }, [openDrawer]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpenDrawer(false);
        setOpenDesktopMenu(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        desktopMenuRef.current &&
        !desktopMenuRef.current.contains(event.target)
      ) {
        setOpenDesktopMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <HeaderWrapper $withSafeTop={withSafeTop}>
        <HeaderInner>
          <Logo onClick={goHome}>
            {isProSub ? "← Inicio / PRO" : "← Inicio / DEMO"}
          </Logo>

          <Nav aria-label="Módulos de Academia">
            {navItems.map((item) => (
              <NavItem
                key={item.id}
                $active={isActive(item.path)}
                aria-current={isActive(item.path) ? "page" : undefined}
                onClick={() => go(item.path)}
              >
                {item.label}
              </NavItem>
            ))}
          </Nav>

          <HeaderAppearance>
            <AcademyThemeSelector value={preference} onChange={setThemePreference} />
          </HeaderAppearance>

<HeaderRightDesktop>
  {user && (
    <DesktopMenuWrap ref={desktopMenuRef}>
      <DesktopUserButton style={{ position: "relative" }}
        type="button"
        aria-label="Abrir menú de usuario"
        aria-expanded={openDesktopMenu}
        onClick={() => setOpenDesktopMenu((prev) => !prev)}
      >
        <DesktopUserImage src={iconoUsuario} alt="Usuario" />{support.enabled && support.count > 0 && (
  <span style={{ position: "absolute", top: 0, right: 0, pointerEvents: "none" }}>
    <SupportBadge count={support.count} />
  </span>
)}
      </DesktopUserButton>

      <DesktopDropdown open={openDesktopMenu} aria-hidden={!openDesktopMenu}>
        <DesktopDropdownItem onClick={goAccount}>
          {accountLabel}
        </DesktopDropdownItem>

        {support.enabled && (
          <DesktopDropdownItem style={support.admin ? undefined : {background:"rgba(20,134,111,0.13)",boxShadow:"inset 3px 0 0 #16866f",borderRadius:"0.65rem"}} onClick={() => go(support.admin ? "/academia/admin" : "/atencion-administrativa")}>
            {support.admin ? "Panel ADMIN" : "Atención administrativa"} <SupportBadge count={support.count} />
          </DesktopDropdownItem>
        )}

        <DesktopDropdownDivider />

        <DesktopDropdownItem danger onClick={handleLogout}>
          Cerrar sesión
        </DesktopDropdownItem>
      </DesktopDropdown>
    </DesktopMenuWrap>
  )}
</HeaderRightDesktop>

          <HeaderRightMobile>
            <MobileButton style={{ position: "relative" }}
              type="button"
              aria-label="Abrir menú"
              aria-expanded={openDrawer}
              onClick={() => setOpenDrawer(true)}
            >
              <img src={iconoUsuario} alt="Usuario" />{support.enabled && support.count > 0 && (
  <span style={{ position: "absolute", top: 0, right: 0, pointerEvents: "none" }}>
    <SupportBadge count={support.count} />
  </span>
)}
            </MobileButton>
          </HeaderRightMobile>
        </HeaderInner>
      </HeaderWrapper>

      <DrawerOverlay open={openDrawer} onClick={() => setOpenDrawer(false)} />

      <MobileDrawer open={openDrawer} $withSafeTop={withSafeTop} aria-hidden={!openDrawer}>
<DrawerClose
  $withSafeTop={withSafeTop}
  aria-label="Cerrar menú"
  onClick={() => setOpenDrawer(false)}
>
  ✕
</DrawerClose>

<DrawerContent>
  <DrawerUserTop>
    <DrawerUserIdentity>
      <DrawerUserAvatar
        src={user?.photoURL || avatarFallback}
        alt="Usuario"
      />
      <DrawerUserName>{displayName}</DrawerUserName>
    </DrawerUserIdentity>
  </DrawerUserTop>

  <DrawerDivider />

  <DrawerActionWrap>
    <DrawerPrimaryGhostButton type="button" onClick={goAccount}>
      {accountLabel}
    </DrawerPrimaryGhostButton>
  </DrawerActionWrap>

    {user && (
      <>
        <NavItem onClick={() => go(progressPath)}>Progreso</NavItem>

        {support.enabled && (
          <NavItem style={support.admin ? undefined : {background:"rgba(20,134,111,0.13)",boxShadow:"inset 3px 0 0 #16866f",borderRadius:"0.65rem"}} onClick={() => go(support.admin ? "/academia/admin" : "/atencion-administrativa")}>
            {support.admin ? "Panel ADMIN" : "Atención administrativa"} <SupportBadge count={support.count} />
          </NavItem>
        )}
        <DrawerDivider />
      </>
    )}

    {navItems
      .filter((item) => item.id !== "progreso")
      .map((item) => (
        <NavItem
          key={item.id}
          $active={isActive(item.path)}
          aria-current={isActive(item.path) ? "page" : undefined}
          onClick={() => go(item.path)}
        >
          {item.label}
        </NavItem>
      ))}

    {showUpgradeCTA && !isProSub && (
      <>
        <DrawerDivider />

        <DemoInfoBox>
          <DemoInfoTitle>Versión DEMO</DemoInfoTitle>
          <DemoInfoText>
            Explora la academia y desbloquea todo con PRO
          </DemoInfoText>
        </DemoInfoBox>

        <CTAButton onClick={() => go("/academia/upgrade")}>
          Desbloquear PRO
        </CTAButton>
      </>
    )}

    {user && (
      <>
        <DrawerDivider />
        <NavItem onClick={handleLogout}>Cerrar sesión</NavItem>
        <DrawerDivider />
      </>
    )}
  </DrawerContent>
</MobileDrawer>
    </>
  );
}