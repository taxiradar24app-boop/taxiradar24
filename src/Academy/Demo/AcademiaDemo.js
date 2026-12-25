import React from "react";
import { useNavigate } from "react-router-dom";
import { useSmartNavigation } from "@/utils/SmartNavigation";
import {
  DemoPage, DemoContent, TopRow, Breadcrumb, Welcome, WelcomeCopy,
  DemoBadge, Title, Description, WelcomeActions, PrimaryAction, SecondaryAction,
  AccessCard, AccessTitle, AccessText, AccessList, SectionHeading, SectionTitle,
  SectionDescription, ModuleGrid, ModuleLink, ModuleIcon, ModuleName,
  ModuleDescription, ModuleFooter, ModuleCount, ModuleAction,
} from "./AcademiaDemoCatalogStyle";

// Se conservan las cuatro rutas que ya utilizaba la portada DEMO.
const DEMO_MODULES = [
  {
    id: "reglamento", title: "Reglamento oficial", tone: "blue", icon: "§",
    description: "Lectura guiada del reglamento con explicación y ejemplos prácticos.",
    count: "3 bloques", action: "Ir al Reglamento", path: "/academia/demo/reglamento",
  },
  {
    id: "audios", title: "Audiolecturas", tone: "green", icon: "♫",
    description: "Escucha ejemplos de los artículos del reglamento y repasa los contenidos.",
    count: "3 audios", action: "Escuchar audios", path: "/academia/demo/audios",
  },
  {
    id: "simulador", title: "Simulador DEMO", tone: "violet", icon: "✓",
    description: "Responde un mini examen basado en las preguntas de práctica disponibles.",
    count: "3 exámenes", action: "Ir al simulador", path: "/academia/demo/simulador",
  },
  {
    id: "callejero", title: "Callejero de Palma", tone: "cyan", icon: "⌖",
    description: "Practica un ejercicio tipo 10x10 del examen municipal.",
    count: "3 ejercicios", action: "Ir al callejero", path: "/academia/demo/callejero",
  },
];

export default function AcademiaDemo() {
  const navigate = useNavigate();
  const { goHome } = useSmartNavigation();

  const goDemoPath = (path) => navigate(path);
  const handleUpgradeClick = () => navigate("/academia/upgrade");

  return (
    <DemoPage aria-labelledby="demo-title">
      <DemoContent>
        <TopRow>
          <Breadcrumb aria-label="Ubicación en la academia">Academia <span aria-hidden="true">/</span> DEMO</Breadcrumb>
        </TopRow>

        <Welcome>
          <WelcomeCopy>
            <DemoBadge>DEMO</DemoBadge>
            <Title id="demo-title">Tu espacio de formación</Title>
            <Description>Prueba la Academia TaxiRadar24 y explora los contenidos disponibles antes de acceder a la formación completa.</Description>
            <WelcomeActions>
              <PrimaryAction type="button" onClick={handleUpgradeClick}>Ver planes PRO</PrimaryAction>
              <SecondaryAction type="button" onClick={goHome}>Volver al inicio</SecondaryAction>
            </WelcomeActions>
          </WelcomeCopy>
          <AccessCard aria-labelledby="demo-access-title">
            <AccessTitle id="demo-access-title">Tu acceso DEMO</AccessTitle>
            <AccessText>Explora la academia con los materiales de muestra.</AccessText>
            <AccessList>
              <li><span aria-hidden="true">✓</span> Lectura del reglamento</li>
              <li><span aria-hidden="true">✓</span> Audiolecturas de ejemplo</li>
              <li><span aria-hidden="true">✓</span> Simuladores de práctica</li>
              <li><span aria-hidden="true">✓</span> Ejercicios de callejero</li>
            </AccessList>
          </AccessCard>
        </Welcome>

        <section aria-labelledby="demo-modules-title">
          <SectionHeading>
            <div>
              <SectionTitle id="demo-modules-title">Explora tus módulos</SectionTitle>
              <SectionDescription>Selecciona un módulo y empieza a practicar.</SectionDescription>
            </div>
          </SectionHeading>
          <ModuleGrid>
            {DEMO_MODULES.map((module) => (
              <ModuleLink key={module.id} type="button" onClick={() => goDemoPath(module.path)} aria-label={module.action}>
                <ModuleIcon $tone={module.tone} aria-hidden="true">{module.icon}</ModuleIcon>
                <ModuleName>{module.title}</ModuleName>
                <ModuleDescription>{module.description}</ModuleDescription>
                <ModuleFooter>
                  <ModuleCount>{module.count}</ModuleCount>
                  <ModuleAction>{module.action}</ModuleAction>
                </ModuleFooter>
              </ModuleLink>
            ))}
          </ModuleGrid>
        </section>
      </DemoContent>
    </DemoPage>
  );
}
