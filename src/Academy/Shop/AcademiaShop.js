
import React from "react";
import { useSmartNavigation } from "@/utils/SmartNavigation";
import { useThemeMode } from "@/context/ThemeContext";
import { useAuth } from "@/context/AuthContext";

import AcademyThemeSelector from "@/components/Academy/AcademyThemeSelector";
import UserMenu from "@/components/UserMenu/UserMenu";

import {
  Landing,
  Header,
  HeaderInner,
  Brand,
  BrandLogo,
  BrandWordmark,
  HeaderActions,
  Content,
  Eyebrow,
  HeroText,
  PrimaryButton,
  SecondaryButton,
  SectionHeading,
  SectionTitle,
  SectionDescription,
  ModuleCard,
  ModuleIcon,
  ModuleName,
  ModuleDescription,
  ModuleType,
} from "../../Styles/academyLandingStyles";

import {
  ShopIntro,
  ShopTitle,
  ShopAccess,
  AccessOption,
  ShopFeatures,
  FeatureGrid,
} from "./academiaShopStyles";

const MODULES = [
  ["Reglamento", "Estudia la normativa y las obligaciones de la profesión.", "Lectura", "§", "blue"],
  ["Simulador de examen", "Practica preguntas tipo test y revisa tus resultados.", "Evaluación", "✓", "violet"],
  ["Callejero de Palma", "Repasa calles, zonas y puntos de referencia de la ciudad.", "Estudio", "⌖", "cyan"],
  ["Audiolecturas", "Escucha el reglamento y repasa los contenidos a tu ritmo.", "Audio", "♫", "green"],
  ["Tarifas", "Repasa la estructura de tarifas del servicio de taxi.", "Lectura", "€", "amber"],
  ["Vías principales", "Identifica las vías principales y conexiones de Palma.", "Estudio", "↔", "slate"],
];

export default function AcademiaShop() {
  const { goAcademyPro, goDemo, goHome } = useSmartNavigation();

  const { user } = useAuth();

  const { preference, setThemePreference } = useThemeMode();

  return (
    <Landing as="div">
      <Header>
        <HeaderInner>
          <Brand
            type="button"
            onClick={goHome}
            aria-label="Volver al inicio"
          >
            <BrandLogo>
              <img
                src="/assets/LOGO_ORIGINAL.webp"
                alt=""
                width="44"
                height="44"
              />
            </BrandLogo>

            <BrandWordmark>
              TAXIRADAR<span>24</span>
              <small>ACADEMIA</small>
            </BrandWordmark>
          </Brand>

          <HeaderActions>
            <AcademyThemeSelector
              value={preference}
              onChange={setThemePreference}
            />

            {user && <UserMenu />}
          </HeaderActions>
        </HeaderInner>
      </Header>

      <Content>
        <ShopIntro aria-labelledby="shop-title">
          <div>
            <Eyebrow>
              Formación para futuros taxistas
            </Eyebrow>

            <ShopTitle id="shop-title">
              Prepárate para el{" "}
              <span>permiso municipal de taxista.</span>
            </ShopTitle>

            <HeroText>
              Estudia a tu ritmo con los módulos de preparación
              para el examen municipal de Palma de Mallorca.
            </HeroText>
          </div>

          <ShopAccess aria-labelledby="shop-access-title">
            <h2 id="shop-access-title">
              Accede a la Academia
            </h2>

            <AccessOption>
              <h3>Explora la DEMO</h3>

              <p>
                Conoce los contenidos de muestra
                antes de elegir tu plan.
              </p>

              <PrimaryButton type="button" onClick={goDemo}>
                Probar DEMO gratis
              </PrimaryButton>
            </AccessOption>

            <AccessOption>
              <h3>¿Ya tienes acceso?</h3>

              <p>
                Continúa tu formación en la Academia.
              </p>

              <SecondaryButton
                type="button"
                onClick={goAcademyPro}
              >
                Continuar tu acceso
              </SecondaryButton>
            </AccessOption>
          </ShopAccess>
        </ShopIntro>

        <ShopFeatures aria-labelledby="shop-modules-title">
          <SectionHeading>
            <SectionTitle id="shop-modules-title">
              Catálogo de formación
            </SectionTitle>

            <SectionDescription>
              Conoce los seis módulos de la Academia TaxiRadar24.
            </SectionDescription>
          </SectionHeading>

          <FeatureGrid>
            {MODULES.map(
              ([title, description, type, icon, tone]) => (
                <ModuleCard key={title}>
                  <ModuleIcon $tone={tone} aria-hidden="true">
                    {icon}
                  </ModuleIcon>

                  <ModuleName>{title}</ModuleName>

                  <ModuleDescription>
                    {description}
                  </ModuleDescription>

                  <ModuleType>{type}</ModuleType>
                </ModuleCard>
              )
            )}
          </FeatureGrid>
        </ShopFeatures>
      </Content>
    </Landing>
  );
}
