import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useThemeMode } from "@/context/ThemeContext";

export default function PublicLayout() {
  const { pathname } = useLocation();
  const { mode, theme } = useThemeMode();
  const route = pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const isAdministrativeRoute = route === "/atencion-administrativa" || route === "/academia/admin";

  if (isAdministrativeRoute) {
    const colors = theme.academyUI.colors;
    return (
      <div className="tr24-administrative-layout" style={{
        boxSizing: "border-box",
        width: "100%",
        minHeight: "100dvh",
        paddingTop: "max(64px, env(safe-area-inset-top, 0px))",
        background: colors.background,
        color: colors.text,
        colorScheme: mode,
        "--tr24-support-surface": colors.surface,
        "--tr24-support-alternate": colors.surfaceAlt,
        "--tr24-support-text-muted": colors.textMuted,
        "--tr24-support-border": colors.border,
        "--tr24-support-success-soft": colors.successSoft,
        "--tr24-support-danger": colors.danger
      }}>
        <Outlet />
      </div>
    );
  }

  const noHeaderRoutes = ["/", "/perfil", "/progreso", "/login", "/register", "/reset-password"];

  const noHeader = noHeaderRoutes.includes(pathname);

  if (noHeader) {
    return (
      <main style={{ paddingTop: 0 }}>
        <Outlet />
      </main>
    );
  }

  return (
    <main style={{ paddingTop: "64px" }}>
      <Outlet />
    </main>
  );
}
