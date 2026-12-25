import React, { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { sendEmailVerification } from "firebase/auth";

import { useAuth } from "./../navigator/sections/auth/useAuth";
import PhoneVerification from "@/hooks/usePhoneVerification";

import {
  Page,
  Wrapper,
  HeroCard,
  TopBadge,
  HeroTitle,
  HeroSubtitle,
  ProgressBlock,
  ProgressHeader,
  ProgressLabel,
  ProgressMeta,
  ProgressTrack,
  ProgressFill,
  MainGrid,
  Panel,
  SectionTitle,
  SectionText,
  StepsList,
  StepCard,
  StepIcon,
  StepContent,
  StepTitle,
  StepDescription,
  StepStatus,
  ActionGroup,
  PrimaryButton,
  SecondaryButton,
  GhostNote,
  SideCard,
  SideCardTitle,
  SideCardText,
  ReadyPanel,
  ReadyBadge,
  ReadyTitle,
  ReadyText,
  EnterButton,
  Countdown,
  LoadingWrap,
  LoadingCard,
  LoadingTitle,
  LoadingText,
} from "./ProfileProCheckStyle";

export default function ProfileProCheck() {
  const navigate = useNavigate();
  const {
    user,
    subscription,
    emailVerified,
    phoneVerified,
    refreshSubscription,
    loading,
  } = useAuth();

  const [loadingEmail, setLoadingEmail] = useState(false);
  const [emailMessage, setEmailMessage] = useState("");
  const [emailError, setEmailError] = useState(false);
  const [redirectCountdown, setRedirectCountdown] = useState(3);

  const isProSub = subscription?.active === true;
  const ready = emailVerified && phoneVerified;

  const completedSteps = useMemo(() => {
    return [
      isActive ? 1 : 0,
      emailVerified ? 1 : 0,
      phoneVerified ? 1 : 0,
    ].reduce((acc, cur) => acc + cur, 0);
  }, [isActive, emailVerified, phoneVerified]);

  const progressValue = useMemo(() => {
    return Math.round((completedSteps / 3) * 100);
  }, [completedSteps]);

  useEffect(() => {
    if (!user || emailVerified) return;

    const interval = setInterval(async () => {
      try {
        await user.reload();
        await refreshSubscription?.();
      } catch (err) {
        console.error("Error refrescando estado de usuario:", err);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [user, emailVerified, refreshSubscription]);

  useEffect(() => {
    if (!ready) {
      setRedirectCountdown(3);
      return;
    }

    const countdownInterval = setInterval(() => {
      setRedirectCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    const redirectTimer = setTimeout(() => {
      navigate("/academia/pro", { replace: true });
    }, 3000);

    return () => {
      clearInterval(countdownInterval);
      clearTimeout(redirectTimer);
    };
  }, [ready, navigate]);

  if (loading) {
    return (
      <LoadingWrap>
        <LoadingCard>
          <LoadingTitle>Preparando tu acceso PRO</LoadingTitle>
          <LoadingText>
            Estamos comprobando tu suscripción y tu estado de activación.
          </LoadingText>
        </LoadingCard>
      </LoadingWrap>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  if (!isActive) {
    return <Navigate to="/academia/upgrade" replace />;
  }

  const handleEmailVerification = async () => {
    try {
      setLoadingEmail(true);
      setEmailMessage("");
      setEmailError(false);
      await sendEmailVerification(user);
      setEmailMessage(
        "Te hemos enviado un email de verificación. Ábrelo y confirma tu cuenta."
      );
    } catch (err) {
      console.error("Error enviando email de verificación:", err);
      setEmailError(true);
      setEmailMessage(
        "No se pudo enviar el email de verificación. Inténtalo de nuevo en unos segundos."
      );
    } finally {
      setLoadingEmail(false);
    }
  };

  const handleRefresh = async () => {
    try {
      await user.reload();
      await refreshSubscription?.();
    } catch (err) {
      console.error("Error refrescando usuario:", err);
    }
  };

  return (
    <Page>
      <Wrapper>
        <HeroCard>
          <TopBadge>Activación Academia PRO</TopBadge>

          <HeroTitle>
            {ready ? "Todo listo para entrar" : "Ya casi estás dentro"}
          </HeroTitle>

          <HeroSubtitle>
            {ready
              ? "Tu suscripción está activa y tu cuenta ha sido validada. En unos segundos entraremos automáticamente a tu panel PRO."
              : "Solo falta completar la validación de tu cuenta para activar el acceso completo a la Academia PRO con una experiencia segura, ordenada y profesional."}
          </HeroSubtitle>

          <ProgressBlock>
            <ProgressHeader>
              <ProgressLabel>Progreso de activación</ProgressLabel>
              <ProgressMeta>
                {completedSteps}/3 pasos completados · {progressValue}%
              </ProgressMeta>
            </ProgressHeader>

            <ProgressTrack>
              <ProgressFill $value={progressValue} />
            </ProgressTrack>
          </ProgressBlock>
        </HeroCard>

        <MainGrid>
          <Panel>
            <SectionTitle>Estado de tu acceso</SectionTitle>
            <SectionText>
              Hemos revisado los tres puntos clave para habilitar tu entrada a la
              Academia PRO.
            </SectionText>

            <StepsList>
              <StepCard $done={isActive}>
                <StepIcon $done={isActive}>{isActive ? "✓" : "1"}</StepIcon>
                <StepContent>
                  <StepTitle>Suscripción activa</StepTitle>
                  <StepDescription>
                    Tu plan PRO está correctamente registrado y disponible.
                  </StepDescription>
                  <StepStatus $done={isActive}>
                    {isActive ? "Completado" : "Pendiente"}
                  </StepStatus>
                </StepContent>
              </StepCard>

              <StepCard $done={emailVerified}>
                <StepIcon $done={emailVerified}>
                  {emailVerified ? "✓" : "2"}
                </StepIcon>
                <StepContent>
                  <StepTitle>Verificación de email</StepTitle>
                  <StepDescription>
                    Necesitamos confirmar tu correo para validar la identidad de la cuenta.
                  </StepDescription>
                  <StepStatus $done={emailVerified}>
                    {emailVerified ? "Completado" : "Pendiente de confirmar"}
                  </StepStatus>

                  {!emailVerified && (
                    <ActionGroup>
                      <PrimaryButton
                        onClick={handleEmailVerification}
                        disabled={loadingEmail}
                      >
                        {loadingEmail
                          ? "Enviando email..."
                          : "Enviar email de verificación"}
                      </PrimaryButton>

                      <SecondaryButton onClick={handleRefresh}>
                        Ya verifiqué mi email
                      </SecondaryButton>
                    </ActionGroup>
                  )}

                  {!emailVerified && emailMessage && (
                    <GhostNote $error={emailError}>{emailMessage}</GhostNote>
                  )}
                </StepContent>
              </StepCard>

              <StepCard $done={phoneVerified}>
                <StepIcon $done={phoneVerified}>
                  {phoneVerified ? "✓" : "3"}
                </StepIcon>
                <StepContent>
                  <StepTitle>Verificación de teléfono</StepTitle>
                  <StepDescription>
                    Tu número añade una capa extra de seguridad y control de acceso.
                  </StepDescription>
                  <StepStatus $done={phoneVerified}>
                    {phoneVerified ? "Completado" : "Pendiente de validar"}
                  </StepStatus>

                  {!phoneVerified && (
                    <ActionGroup>
                      <PhoneVerification />
                    </ActionGroup>
                  )}
                </StepContent>
              </StepCard>
            </StepsList>
          </Panel>

          {!ready ? (
            <Panel>
              <SectionTitle>Último paso antes de empezar</SectionTitle>
              <SectionText>
                Esta pantalla forma parte de la activación segura de tu cuenta PRO.
                Cuando completes las validaciones, podrás entrar automáticamente.
              </SectionText>

              <SideCard>
                <SideCardTitle>Qué ocurre después</SideCardTitle>
                <SideCardText>
                  Entrarás en tu panel PRO con acceso a reglamento, audios,
                  simuladores, callejero y el resto de módulos disponibles.
                </SideCardText>
              </SideCard>

              <div style={{ height: 14 }} />

              <SideCard>
                <SideCardTitle>Recomendación</SideCardTitle>
                <SideCardText>
                  Verifica el email desde el mismo dispositivo o vuelve aquí y
                  pulsa “Ya verifiqué mi email”. El sistema también revisará
                  automáticamente el estado cada pocos segundos.
                </SideCardText>
              </SideCard>
            </Panel>
          ) : (
            <ReadyPanel>
              <ReadyBadge>Acceso activado</ReadyBadge>

              <ReadyTitle>Bienvenido a la Academia PRO</ReadyTitle>

              <ReadyText>
                Hemos completado la validación de tu cuenta. Ya puedes acceder a
                toda la experiencia premium de TaxiRadar24.
              </ReadyText>

              <EnterButton
                onClick={() => navigate("/academia/pro", { replace: true })}
              >
                Entrar ahora a la Academia PRO
              </EnterButton>

              <Countdown>
                Redirección automática en {redirectCountdown} segundo
                {redirectCountdown === 1 ? "" : "s"}...
              </Countdown>
            </ReadyPanel>
          )}
        </MainGrid>
      </Wrapper>
    </Page>
  );
}
