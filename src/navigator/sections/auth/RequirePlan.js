import AcademyLoadingScreen from "../../../components/AcademyLoadingScreen";
import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

function persistPostLoginIntent(path) {
  try {
    const normalizedPath = path || "/";

    localStorage.setItem(
      "postLoginIntent",
      JSON.stringify({
        redirectTo: normalizedPath,
        source: "require_plan_guard",
        createdAt: new Date().toISOString(),
      })
    );
  } catch (error) {
    console.warn("⚠️ No se pudo persistir postLoginIntent:", error?.message);
  }
}

export default function RequirePlan({ plan, children }) {
  const {
    user,
    userData,
    loading,
    subscription,
    subscriptionLoading,
    isAdmin,
  } = useAuth();

  const location = useLocation();
  const redirectTo = `${location.pathname}${location.search || ""}`;

  // ⏳ Espera global
  if (loading || subscriptionLoading) {
    return <AcademyLoadingScreen text="Cargando acceso…" />;
  }

  // 🔐 No login
  if (!user) {
    persistPostLoginIntent(redirectTo);
    return <Navigate to="/login" replace />;
  }

  // 📧 Email no verificado
  if (!user.emailVerified) {
    return <Navigate to="/check-email" replace />;
  }

  // 📱 Teléfono no verificado
  if (!userData?.phoneVerified) {
    return <Navigate to="/verify" replace />;
  }

  // 💎 PRO requerido
  if (plan === "ADMIN" && isAdmin !== true) {
    return <Navigate to={subscription?.active ? "/academia/pro" : "/academia/demo"} replace />;
  }

  if (plan === "ACADEMIA_PRO" && !subscription?.active) {
    persistPostLoginIntent(redirectTo);
    return <Navigate to="/academia/upgrade" replace />;
  }

  return children ? children : <Outlet />;
}
