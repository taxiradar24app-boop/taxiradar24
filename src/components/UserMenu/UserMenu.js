import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useSupportNotifications, SupportBadge } from "@/Support/SupportNotifications";
import {
  UserMenuRoot,
  UserIconButton,
  UserIconGlyph,
  UserDropdown,
  UserDropdownItem,
  UserDropdownDivider,
} from "./UserMenuStyle";

const iconoUsuario = "/assets/iconoUsuario-70.webp";

export default function UserMenu({ mobile = false, onAction = () => {} }) {
  const navigate = useNavigate();
  const { user, subscription, needsProOnboarding, logout } = useAuth();
  const support = useSupportNotifications();

  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  const isProSub = subscription?.active === true;
  const profilePath = needsProOnboarding ? "/perfil/pro-check" : "/perfil";
  const progressPath = needsProOnboarding ? "/perfil/pro-check" : "/progreso";

  const go = (path) => {
    if (!path) return;
    navigate(path);
    setOpen(false);
    onAction();
  };

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  if (!user) return null;

  return (
    <UserMenuRoot ref={rootRef} mobile={mobile}>
      <UserIconButton
        type="button"
        mobile={mobile}
        aria-label={support.count ? "Abrir menú de usuario, mensajes sin leer: " + support.count : "Abrir menú de usuario"}
        style={{ position: "relative" }}
        onClick={() => setOpen((prev) => !prev)}
      >
        <UserIconGlyph mobile={mobile}>
        <img src={iconoUsuario} alt="Usuario" />
      </UserIconGlyph>
        <SupportBadge count={support.count} overlay />
      </UserIconButton>

      {open && (
        <UserDropdown mobile={mobile}>
          <UserDropdownItem onClick={() => go(profilePath)}>
            Perfil
          </UserDropdownItem>

          <UserDropdownItem onClick={() => go(progressPath)}>
            Progreso
          </UserDropdownItem>

          {support.enabled && (
            <UserDropdownItem style={support.admin ? undefined : {background:"rgba(20,134,111,0.13)",boxShadow:"inset 3px 0 0 #16866f",borderRadius:"0.65rem"}} onClick={() => go(support.admin ? "/academia/admin" : "/atencion-administrativa")}>
              {support.admin ? "Panel ADMIN" : "Atención administrativa"} <SupportBadge count={support.count} />
            </UserDropdownItem>
          )}

          {!isProSub && (
            <>
              <UserDropdownDivider />
              <UserDropdownItem onClick={() => go("/academia/upgrade")}>
                Pasar a PRO
              </UserDropdownItem>
            </>
          )}

          <UserDropdownDivider />

          <UserDropdownItem
            onClick={() => {
              logout();
              setOpen(false);
              onAction();
            }}
          >
            Cerrar sesión
          </UserDropdownItem>
        </UserDropdown>
      )}
    </UserMenuRoot>
  );
}
