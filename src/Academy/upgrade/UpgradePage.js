// src/Academy/upgrade/UpgradePage.js

import React, { useEffect, useMemo, useState } from "react";
import {
  UpgradeWrapper, HeroTag, HeroTitle, HeroSubtitle,
  NoticeBox, NoticeTitle, NoticeText,
  PlansSection, PlansContainer, PlansGrid, PlanCard, LockPill,
  PlanTitle, PlanPrice, PlanPeriod, PlanList, PlanItem,
  PlanButtonWrap, PlanHint, PlanAction, Savings, ProBenefits, BenefitsGrid,
  ClosingBox, ClosingTitle, ClosingText, ClosingButtons,
} from "./UpgradeStyles";

import {
  Landing, Header, HeaderInner, Brand, BrandLogo, BrandWordmark,
} from "../../Styles/academyLandingStyles";
import AcademyThemeSelector from "@/components/Academy/AcademyThemeSelector";
import { useThemeMode } from "@/context/ThemeContext";

import { useNavigate } from "react-router-dom";
import { useSmartNavigation } from "@/utils/SmartNavigation";
import { getDb } from "@/services/firebaseConfig";
import { docLazy, onSnapshotLazy } from "@/services/firestoreService";
import { createCheckoutSession } from "@/services/stripeService";
import { useAuth } from "@/context/AuthContext";

export default function UpgradePage() {
  const { goAcademyPro, goDemo, goHome } = useSmartNavigation();
  const { preference, setThemePreference } = useThemeMode();
  const {
    user,
    loading,
    emailVerified,
    phoneVerified,
    hasIdentityConflict,
  } = useAuth();

  const navigate = useNavigate();

  const [checkingPro, setCheckingPro] = useState(true);
  const [payingPlan, setPayingPlan] = useState(null);

  const canPurchasePro =
    !!user &&
    emailVerified === true &&
    phoneVerified === true &&
    !hasIdentityConflict;

  const identityMessage = useMemo(() => {
    if (!user) {
      return {
        title: "Puedes ver todos los planes ahora mismo",
        text:
          "Para activar cualquier plan PRO primero tendrás que iniciar sesión y completar tu identificación.",
      };
    }

    if (hasIdentityConflict) {
      return {
        title: "Tu cuenta necesita revisión",
        text:
          "Hemos detectado un conflicto de identidad. Puedes ver los planes, pero antes de comprar debes resolver ese estado.",
      };
    }

    if (!emailVerified) {
      return {
        title: "Te falta verificar el correo",
        text:
          "Puedes revisar todos los planes, pero antes de comprar necesitamos confirmar que tu correo es tuyo.",
      };
    }

    if (!phoneVerified) {
      return {
        title: "Te falta verificar el teléfono",
        text:
          "Puedes revisar todos los planes, pero antes de comprar necesitamos confirmar tu número de teléfono.",
      };
    }

    return {
      title: "Tu perfil está listo para activar PRO",
      text:
        "Ya puedes elegir el plan que mejor te encaje y continuar al pago con total normalidad.",
    };
  }, [user, emailVerified, phoneVerified, hasIdentityConflict]);

  useEffect(() => {
    if (loading) return;

    if (!user) {
      setCheckingPro(false);
      return;
    }

    let unsub = null;
    let cancelled = false;

    async function init() {
      try {
        const db = await getDb();
        const userRef = await docLazy(db, "users", user.uid);

        unsub = await onSnapshotLazy(
          userRef,
          (snap) => {
            if (cancelled) return;

            const plan = (snap.data()?.subscription || "").trim().toUpperCase();

            if (snap.exists() && plan === "PRO") {
              goAcademyPro();
              return;
            }

            setCheckingPro(false);
          },
          () => {
            if (cancelled) return;
            setCheckingPro(false);
          }
        );
      } catch (error) {
        console.error("UpgradePage Firestore error:", error);
        if (!cancelled) {
          setCheckingPro(false);
        }
      }
    }

    init();

    return () => {
      cancelled = true;
      if (typeof unsub === "function") {
        unsub();
      }
    };
  }, [user, loading, goAcademyPro]);

  const redirectToIdentityStep = () => {
    if (!user) {
      navigate("/login", {
        state: { redirectTo: "/academia/upgrade" },
      });
      return;
    }

    if (hasIdentityConflict) {
      navigate("/identity-merge", {
        state: { redirectTo: "/academia/upgrade" },
      });
      return;
    }

    if (!emailVerified) {
      navigate("/check-email", {
        state: { redirectTo: "/academia/upgrade" },
      });
      return;
    }

    if (!phoneVerified) {
      navigate("/verify", {
        state: { redirectTo: "/academia/upgrade" },
      });
    }
  };

  const choosePlan = async (months) => {
    if (checkingPro) return;

    if (!canPurchasePro) {
      redirectToIdentityStep();
      return;
    }

   const plan =
      months === 1
        ? "monthly"
        : months === 3
          ? "3m"
          : months === 6
            ? "6m"
            : null;

    if (!plan) return;

    try {
      setPayingPlan(plan);

      const url = await createCheckoutSession(plan);

      if (!url) {
        setPayingPlan(null);
        return;
      }

      window.location.href = url;
    } catch (error) {
      console.error("Stripe checkout error:", error);
      alert(error?.message || "No se pudo iniciar el pago. Inténtalo de nuevo.");
      setPayingPlan(null);
    }
  };

  const getPlanButtonLabel = (planKey, defaultLabel) => {
    if (payingPlan === planKey) return "Redirigiendo…";
    return defaultLabel;
  };

  const getPlanHint = () => {
    if (!user) {
      return "Puedes ver este plan ahora. Para comprarlo, primero tendrás que iniciar sesión.";
    }

    if (hasIdentityConflict) {
      return "Antes de comprar, resuelve el conflicto de identidad.";
    }

    if (!emailVerified) {
      return "Antes de comprar, confirma tu correo electrónico.";
    }

    if (!phoneVerified) {
      return "Antes de comprar, confirma tu teléfono.";
    }

    return "Tu perfil está completo. Ya puedes activar este plan.";
  };

  const planActionDisabled = checkingPro || payingPlan !== null;

  return (
    <Landing as="div">
      <Header>
        <HeaderInner>
          <Brand type="button" onClick={goHome} aria-label="Volver al inicio">
            <BrandLogo>
              <img src="/assets/LOGO_ORIGINAL.webp" alt="" width="44" height="44" />
            </BrandLogo>
            <BrandWordmark>TAXIRADAR<span>24</span><small>ACADEMIA</small></BrandWordmark>
          </Brand>
          <AcademyThemeSelector
            value={preference}
            onChange={setThemePreference}
          />
        </HeaderInner>
      </Header>

      <UpgradeWrapper>
        <HeroTag>Planes de estudio</HeroTag>
        <HeroTitle>Elige tu plan de formación</HeroTitle>
        <HeroSubtitle>
          Explora la DEMO gratis o accede a todos los contenidos con Academia PRO.
          Puedes consultar los planes antes de completar la verificación de tu identidad.
        </HeroSubtitle>

        <NoticeBox $ready={canPurchasePro && !checkingPro} role="status">
          <NoticeTitle>
            {checkingPro ? "Comprobando tu acceso…" : identityMessage.title}
          </NoticeTitle>
          <NoticeText>
            {checkingPro ? "Espera mientras verificamos el estado de tu perfil." : identityMessage.text}
          </NoticeText>
        </NoticeBox>

        <PlansSection aria-label="Planes disponibles">
          <PlansContainer>
            <PlansGrid>
              <PlanCard>
                <PlanTitle>DEMO</PlanTitle>
                <PlanPrice>0 €</PlanPrice>
                <PlanPeriod>Acceso gratuito</PlanPeriod>
                <PlanList>
                  <PlanItem>Audios 1–2</PlanItem>
                  <PlanItem>1 simulador de examen</PlanItem>
                  <PlanItem>Ejercicios básicos de callejero</PlanItem>
                  <PlanItem>Acceso inmediato</PlanItem>
                </PlanList>
                <PlanButtonWrap>
                  <PlanAction $secondary type="button" onClick={goDemo}>
                    Explorar DEMO
                  </PlanAction>
                </PlanButtonWrap>
              </PlanCard>

              <PlanCard $pro>
                <PlanTitle>PRO mensual</PlanTitle>
                <PlanPrice>9,99 €</PlanPrice>
                <PlanPeriod>Al mes</PlanPeriod>
                <PlanList>
                  <PlanItem>Contenido completo</PlanItem>
                </PlanList>
                <PlanButtonWrap>
                  {!canPurchasePro && <LockPill>Compra protegida</LockPill>}
                  <PlanAction
                    type="button"
                    disabled={planActionDisabled}
                    aria-busy={payingPlan === "monthly"}
                    onClick={() => choosePlan(1)}
                  >
                    {getPlanButtonLabel("monthly", "Elegir plan")}
                  </PlanAction>
                </PlanButtonWrap>
              </PlanCard>

              <PlanCard $pro>
                <PlanTitle>PRO 3 meses</PlanTitle>
                <PlanPrice>24,99 €</PlanPrice>
                <PlanPeriod>Por 3 meses</PlanPeriod>
                <PlanList>
                  <PlanItem>Contenido completo</PlanItem>
                  <PlanItem><Savings>Ahorra un 16,6 %</Savings> frente a 3 mensualidades</PlanItem>
                </PlanList>
                <PlanButtonWrap>
                  {!canPurchasePro && <LockPill>Compra protegida</LockPill>}
                  <PlanAction
                    type="button"
                    disabled={planActionDisabled}
                    aria-busy={payingPlan === "3m"}
                    onClick={() => choosePlan(3)}
                  >
                    {getPlanButtonLabel("3m", "Elegir plan")}
                  </PlanAction>
                </PlanButtonWrap>
              </PlanCard>

              <PlanCard $pro>
                <PlanTitle>PRO 6 meses</PlanTitle>
                <PlanPrice>39,99 €</PlanPrice>
                <PlanPeriod>Por 6 meses</PlanPeriod>
                <PlanList>
                  <PlanItem>Contenido completo</PlanItem>
                  <PlanItem><Savings>Ahorra un 33,3 %</Savings> frente a 6 mensualidades</PlanItem>
                </PlanList>
                <PlanButtonWrap>
                  {!canPurchasePro && <LockPill>Compra protegida</LockPill>}
                  <PlanAction
                    type="button"
                    disabled={planActionDisabled}
                    aria-busy={payingPlan === "6m"}
                    onClick={() => choosePlan(6)}
                  >
                    {getPlanButtonLabel("6m", "Elegir plan")}
                  </PlanAction>
                </PlanButtonWrap>
              </PlanCard>
            </PlansGrid>
            {!checkingPro && <PlanHint>{getPlanHint()}</PlanHint>}
          </PlansContainer>
        </PlansSection>

        <ProBenefits aria-labelledby="pro-benefits-heading">
          <h2 id="pro-benefits-heading">Todos los planes PRO incluyen</h2>
          <BenefitsGrid>
            <PlanItem>Audios 1–15 completos</PlanItem>
            <PlanItem>Simuladores ilimitados</PlanItem>
            <PlanItem>Callejero completo</PlanItem>
            <PlanItem>Seguimiento de progreso</PlanItem>
            <PlanItem>Acceso 24/7 desde móvil o PWA</PlanItem>
          </BenefitsGrid>
        </ProBenefits>

        <ClosingBox>
          <div>
            <ClosingTitle>¿Prefieres probar antes de elegir?</ClosingTitle>
            <ClosingText>Conoce la experiencia de formación con la versión DEMO.</ClosingText>
          </div>
          <ClosingButtons>
            <PlanAction type="button" onClick={goDemo}>Explorar DEMO</PlanAction>
            <PlanAction $secondary type="button" onClick={goHome}>Volver al inicio</PlanAction>
          </ClosingButtons>
        </ClosingBox>
      </UpgradeWrapper>
    </Landing>
  );
}
