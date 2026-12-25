import React, { lazy, Suspense } from "react";
import {
  PageWrapper, PageFrame, IntroSection, IntroTitle, IntroSubtitle,
  ContentGrid, MapWrapper, MapFallback, SidebarColumn, SidebarTitle,
  CategoryGrid, SidebarItem, ListColumn, SectionTitle, EmptyMessage,
  DirectionsList, DirectionItem, DirectionButton,
} from "./ViasPrincipalesStyle";
import useViasMap from "./hooks/useViasMap";
import { getCategoryData } from "./utils/mapHelpers";

const MapView = lazy(() => import("./components/MapView"));

const CATEGORIES = [
  { id: "oficiales", label: "Centros oficiales" },
  { id: "culturales", label: "Centros culturales" },
  { id: "salud", label: "Centros de salud" },
  { id: "educativos", label: "Centros educativos" },
  { id: "hoteles", label: "Hoteles" },
  { id: "deportivos", label: "Centros deportivos" },
  { id: "hosteleria", label: "Hostelería" },
  { id: "monumentos", label: "Monumentos y lugares clave" },
];

const ViasPrincipalesScreen = () => {
  const {
    activeCategory,
    setActiveCategory,
    activeItem,
    mapCenter,
    mapZoom,
    focusOnItem,
  } = useViasMap();

  const data = getCategoryData(activeCategory);

  return (
    <PageWrapper>
      <PageFrame>
        <IntroSection>
          <IntroTitle>Vías principales y puntos clave de Palma</IntroTitle>
          <IntroSubtitle>
            Selecciona una categoría para explorar sus ubicaciones. Pulsa un lugar
            de la lista o un marcador para centrarlo en el mapa.
          </IntroSubtitle>
        </IntroSection>

        <ContentGrid>
          <MapWrapper>
            <Suspense fallback={<MapFallback role="status">Cargando mapa…</MapFallback>}>
              <MapView
                center={mapCenter}
                zoom={mapZoom}
                category={activeCategory}
                activeItem={activeItem}
                onMarkerClick={focusOnItem}
              />
            </Suspense>
          </MapWrapper>

          <SidebarColumn aria-label="Categorías y lugares de estudio">
            <SidebarTitle>Categorías</SidebarTitle>
            <CategoryGrid>
              {CATEGORIES.map((cat) => (
                <SidebarItem
                  key={cat.id}
                  type="button"
                  $active={activeCategory === cat.id}
                  aria-pressed={activeCategory === cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </SidebarItem>
              ))}
            </CategoryGrid>
            <ListColumn>
              <SectionTitle>
                {CATEGORIES.find((c) => c.id === activeCategory)?.label || "Lugares de estudio"}
              </SectionTitle>
              {data.length === 0 ? (
                <EmptyMessage>
                  {activeCategory === "vias"
                    ? "Elige una categoría para ver sus lugares en el mapa."
                    : "No hay lugares disponibles en esta categoría."}
                </EmptyMessage>
              ) : (
                <DirectionsList>
                  {data.map((item) => (
                    <DirectionItem key={item.id}>
                      <DirectionButton
                        type="button"
                        $active={activeItem === item.id}
                        aria-pressed={activeItem === item.id}
                        onClick={() => focusOnItem(item, activeCategory)}
                      >
                        <span>{item.label}</span>
                        <span aria-hidden="true">→</span>
                      </DirectionButton>
                    </DirectionItem>
                  ))}
                </DirectionsList>
              )}
            </ListColumn>
          </SidebarColumn>
        </ContentGrid>
      </PageFrame>
    </PageWrapper>
  );
};

export default ViasPrincipalesScreen;
