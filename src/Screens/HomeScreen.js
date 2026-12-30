
import React, { useRef, useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useThemeMode } from "@/context/ThemeContext";

import AcademyThemeSelector from "@/components/Academy/AcademyThemeSelector";
import SEOFooterSection from "@/components/Footer/SEOFooterSection";

import {
  Landing, Header, HeaderInner, Brand, BrandLogo, BrandWordmark,
  HeaderNav, NavButton, HeaderActions, DesktopAccess, MobileMenuButton,
  MobileNav, Content, Hero, HeroCopy, Eyebrow, HeroTitle, HeroText,
  HeroActions, PrimaryButton, SecondaryButton, HeroNote, HeroFigure,
  HeroImage, FigureCaption, Highlights, HighlightItem, HighlightIcon,
  HighlightCopy, Section, SectionHeading, SectionTitle, SectionDescription,
  ModuleGrid, ModuleCard, ModuleIcon, ModuleName, ModuleDescription, ModuleType,
  AccessGrid, AccessCard, AccessLabel, AccessTitle, AccessDescription,
  AccessList, AccessActions, Closing, ClosingTitle, ClosingDescription,
} from "../Styles/academyLandingStyles";

// Evita desbordamientos en móviles estrechos con sesión iniciada.
const ResponsiveBrandWordmark = styled(BrandWordmark)`
  @media (max-width: 400px) {
    display: ${({ $signedIn }) => $signedIn ? "none" : "block"};
  }
`;

const MODULES = [
  {
    id: "reglamento",
    title: "Reglamento",
    description: "Estudia la normativa y las obligaciones de la profesión.",
    type: "Lectura",
    icon: "§",
    color: "blue",
  },
  {
    id: "simulador",
    title: "Simulador",
    description: "Practica preguntas tipo test y prepárate para el examen.",
    type: "Evaluación",
    icon: "✓",
    color: "violet",
  },
  {
    id: "callejero",
    title: "Callejero de Palma",
    description: "Repasa calles, zonas y puntos de referencia de la ciudad.",
    type: "Estudio",
    icon: "⌖",
    color: "cyan",
  },
  {
    id: "audiolecturas",
    title: "Audiolecturas",
    description: "Escucha el reglamento y repasa los contenidos a tu ritmo.",
    type: "Audio",
    icon: "♫",
    color: "green",
  },
  {
    id: "tarifas",
    title: "Tarifas",
    description: "Repasa la estructura de tarifas del servicio de taxi.",
    type: "Lectura",
    icon: "€",
    color: "amber",
  },
  {
    id: "vias",
    title: "Vías principales",
    description: "Identifica las vías principales y conexiones de Palma.",
    type: "Estudio",
    icon: "↔",
    color: "slate",
  },
];

const HIGHLIGHTS = [
  {
    icon: "▤",
    title: "6 módulos",
    description: "Contenido organizado",
  },
  {
    icon: "✓",
    title: "Simuladores",
    description: "Practica para el examen",
  },
  {
    icon: "♫",
    title: "Audiolecturas",
    description: "Estudia también escuchando",
  },
  {
    icon: "◉",
    title: "Tu progreso",
    description: "Consulta tu avance",
  },
];

export default function HomeScreen() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { mode, preference, setThemePreference } = useThemeMode();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const formationRef = useRef(null);
  const accessRef = useRef(null);

  // Rutas y flujo de acceso existentes.
  const goAcademy = () => navigate("/academia");
  const goDemo = () => navigate("/academia/demo");
  const goLogin = () => navigate("/login");

  const goAccess = user ? goAcademy : goLogin;

  const scrollToSection = (sectionRef) => {
    setMobileMenuOpen(false);

    const section = sectionRef.current;
    if (!section) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.(
        "(prefers-reduced-motion: reduce)"
      )?.matches;

    section.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });

    section.focus({ preventScroll: true });
  };

  const closeMenuAnd = (action) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <Landing>
      <Header>
        <HeaderInner>
          <Brand
            type="button"
            onClick={() => navigate("/")}
            aria-label="TaxiRadar24 Academia, inicio"
          >
            <BrandLogo>
              <img
                src={
                  mode === "dark"
                    ? "/assets/LOGO_ORIGINAL.webp"
                    : "/assets/LOGO_DAY.webp"
                }
                alt=""
                width="44"
                height="44"
              />
            </BrandLogo>

            <ResponsiveBrandWordmark $signedIn={!!user}>
              TAXIRADAR<span>24</span>
              <small>ACADEMIA</small>
            </ResponsiveBrandWordmark>
          </Brand>

          <HeaderNav aria-label="Navegación principal">
            <NavButton
              type="button"
              onClick={() => scrollToSection(formationRef)}
            >
              Formación
            </NavButton>

            <NavButton
              type="button"
              onClick={() => scrollToSection(accessRef)}
            >
              Precios
            </NavButton>
          </HeaderNav>

          <HeaderActions>
            <AcademyThemeSelector
              value={preference}
              onChange={setThemePreference}
            />

            <DesktopAccess
              type="button"
              onClick={goAccess}
            >
              {user ? "Mi Academia" : "Acceder"}
            </DesktopAccess>

            <MobileMenuButton
              type="button"
              aria-label={
                mobileMenuOpen ? "Cerrar menú" : "Abrir menú"
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="academy-mobile-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <span aria-hidden="true">
                {mobileMenuOpen ? "×" : "☰"}
              </span>
            </MobileMenuButton>
          </HeaderActions>
        </HeaderInner>

        <MobileNav
          id="academy-mobile-navigation"
          aria-label="Navegación móvil"
          $open={mobileMenuOpen}
        >
          <NavButton
            type="button"
            onClick={() => scrollToSection(formationRef)}
          >
            Formación
          </NavButton>

          <NavButton
            type="button"
            onClick={() => scrollToSection(accessRef)}
          >
            Precios
          </NavButton>

          <NavButton
            type="button"
            onClick={() => closeMenuAnd(goDemo)}
          >
            Explorar DEMO
          </NavButton>

          <PrimaryButton
            type="button"
            onClick={() => closeMenuAnd(goAccess)}
          >
            {user ? "Mi Academia" : "Acceder"}
          </PrimaryButton>
        </MobileNav>
      </Header>

      <Content>
        <Hero aria-labelledby="academy-main-title">
          <HeroCopy>
            <Eyebrow>
              Formación para futuros taxistas
            </Eyebrow>

            <HeroTitle id="academy-main-title">
              Tu formación,
              <br />
              a tu <span>ritmo.</span>
            </HeroTitle>

            <HeroText>
              Prepárate para el examen municipal de taxista de
              Palma de Mallorca con contenidos organizados,
              simuladores y recursos de estudio en una sola plataforma.
            </HeroText>

            <HeroActions>
              <PrimaryButton
                type="button"
                onClick={goDemo}
              >
                Explorar DEMO
              </PrimaryButton>

              <SecondaryButton
                type="button"
                onClick={() => scrollToSection(formationRef)}
              >
                Ver formación
              </SecondaryButton>
            </HeroActions>

            <HeroNote>
              <span aria-hidden="true">✓</span> Estudio autónomo{" "}
              <span aria-hidden="true">✓</span> A tu propio ritmo
            </HeroNote>
          </HeroCopy>

          <HeroFigure>
            <HeroImage
              src={
                mode === "dark"
                  ? "/assets/taxiradar24_banner_night.webp"
                  : "/assets/taxiradar24_banner_day.webp"
              }
              alt="Ilustración de un taxi frente a la catedral de Palma de Mallorca"
              width="1536"
              height="1024"
              loading="eager"
            />

            <FigureCaption>
              Palma de Mallorca
            </FigureCaption>
          </HeroFigure>
        </Hero>

        <Highlights aria-label="Recursos de la academia">
          {HIGHLIGHTS.map((item) => (
            <HighlightItem key={item.title}>
              <HighlightIcon aria-hidden="true">
                {item.icon}
              </HighlightIcon>

              <HighlightCopy>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </HighlightCopy>
            </HighlightItem>
          ))}
        </Highlights>

        <Section
          id="formacion"
          ref={formationRef}
          tabIndex={-1}
          aria-labelledby="academy-formation-title"
        >
          <SectionHeading>
            <SectionTitle id="academy-formation-title">
              Todo lo que necesitas para prepararte
            </SectionTitle>

            <SectionDescription>
              Explora los módulos de la Academia TaxiRadar24.
            </SectionDescription>
          </SectionHeading>

          <ModuleGrid>
            {MODULES.map((module) => (
              <ModuleCard key={module.id}>
                <ModuleIcon
                  $tone={module.color}
                  aria-hidden="true"
                >
                  {module.icon}
                </ModuleIcon>

                <ModuleName>
                  {module.title}
                </ModuleName>

                <ModuleDescription>
                  {module.description}
                </ModuleDescription>

                <ModuleType>
                  {module.type}
                </ModuleType>
              </ModuleCard>
            ))}
          </ModuleGrid>
        </Section>

        <Section
          id="precios"
          ref={accessRef}
          tabIndex={-1}
          aria-labelledby="academy-access-title"
        >
          <SectionHeading>
            <SectionTitle id="academy-access-title">
              Elige tu ritmo de estudio
            </SectionTitle>

            <SectionDescription>
              Conoce las modalidades de acceso a la academia.
            </SectionDescription>
          </SectionHeading>

          <AccessGrid>
            <AccessCard>
              <AccessLabel>DEMO</AccessLabel>

              <AccessTitle>
                Conoce la academia
              </AccessTitle>

              <AccessDescription>
                Explora la experiencia de formación antes de
                elegir tu plan.
              </AccessDescription>

              <AccessList>
                <li>Conoce los módulos</li>
                <li>Explora los contenidos disponibles en DEMO</li>
              </AccessList>

              <AccessActions>
                <SecondaryButton
                  type="button"
                  onClick={goDemo}
                >
                  Explorar DEMO
                </SecondaryButton>
              </AccessActions>
            </AccessCard>

            <AccessCard $pro>
              <AccessLabel $pro>PRO</AccessLabel>

              <AccessTitle>
                Acceso completo
              </AccessTitle>

              <AccessDescription>
                Consulta los planes y las condiciones de acceso
                vigentes en la academia.
              </AccessDescription>

              <AccessList>
                <li>Acceso a la formación PRO</li>
                <li>Consulta de tu progreso</li>
              </AccessList>

              <AccessActions>
                <PrimaryButton
                  type="button"
                  onClick={goAcademy}
                >
                  Consultar planes
                </PrimaryButton>
              </AccessActions>
            </AccessCard>
          </AccessGrid>
        </Section>

        <Closing aria-labelledby="academy-closing-title">
          <div>
            <ClosingTitle id="academy-closing-title">
              Empieza a preparar tu examen
            </ClosingTitle>

            <ClosingDescription>
              Accede a la academia y organiza tu estudio.
            </ClosingDescription>
          </div>

          <PrimaryButton
            type="button"
            onClick={goAcademy}
          >
            Entrar en la Academia
          </PrimaryButton>
        </Closing>
      </Content>

      <SEOFooterSection />
    </Landing>
  );
}
