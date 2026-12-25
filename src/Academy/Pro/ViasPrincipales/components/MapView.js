import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { getCategoryData } from "../utils/mapHelpers";

const LeafletMapInner = lazy(() => import("./LeafletMapInner"));

const DEFAULT_CENTER = [39.5696, 2.6502];
const DEFAULT_ZOOM = 13;

const shellStyle = {
  position: "relative",
  width: "100%",
  height: "100%",
  minHeight: 0,
  borderRadius: 0,
  overflow: "hidden",
  background: "var(--vias-surface-alt, #edf3fa)",
};

const placeholderStyle = {
  height: "100%",
  width: "100%",
  display: "grid",
  placeItems: "center",
  color: "var(--vias-text, #10233f)",
  textAlign: "center",
  padding: "24px",
  boxSizing: "border-box",
};

const innerPlaceholderStyle = {
  maxWidth: "520px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "14px",
};

const titleStyle = {
  fontSize: "1.05rem",
  fontWeight: 700,
  color: "var(--vias-text, #10233f)",
};

const textStyle = {
  fontSize: "0.95rem",
  lineHeight: 1.5,
  color: "var(--vias-muted, #52647d)",
};

const buttonStyle = {
  appearance: "none",
  border: "1px solid var(--vias-primary, #2563eb)",
  background: "var(--vias-primary, #2563eb)",
  color: "var(--vias-primary-text, #ffffff)",
  minHeight: "44px",
  padding: "10px 16px",
  borderRadius: "10px",
  fontSize: "0.95rem",
  fontWeight: 600,
  cursor: "pointer",
  transition: "transform 0.2s ease, opacity 0.2s ease, background 0.2s ease",
};

const loadingStyle = {
  height: "100%",
  width: "100%",
  display: "grid",
  placeItems: "center",
  color: "var(--vias-text, #10233f)",
  fontSize: "0.98rem",
};

const spinnerStyle = {
  width: "18px",
  height: "18px",
  borderRadius: "50%",
  border: "2px solid var(--vias-border, #dce5ef)",
  borderTopColor: "var(--vias-primary, #2563eb)",
  animation: "mapSpin 0.9s linear infinite",
};

function LoadingState() {
  return (
    <div style={loadingStyle} role="status">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <div style={spinnerStyle} aria-hidden="true" />
        <span>Cargando mapa...</span>
      </div>
    </div>
  );
}

function MapPlaceholder({ onActivate, autoReady }) {
  return (
    <div style={placeholderStyle}>
      <div style={innerPlaceholderStyle}>
        <div style={titleStyle}>Mapa interactivo disponible</div>

        <div style={textStyle}>
          {autoReady
            ? "El mapa ya está listo para cargarse. Pulsa para abrirlo."
            : "Prepararemos el mapa cuando esta sección entre en pantalla. También puedes abrirlo manualmente ahora."}
        </div>

        <button
          type="button"
          style={buttonStyle}
          onClick={onActivate}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.background = "var(--vias-primary-hover, #1d4ed8)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.background = "var(--vias-primary, #2563eb)";
          }}
        >
          Ver mapa
        </button>
      </div>
    </div>
  );
}

const MapView = ({
  center,
  zoom,
  category,
  activeItem,
  onMarkerClick,
  autoLoadOnVisible = true,
  rootMargin = "200px",
}) => {
  const containerRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);

  const safeCenter = Array.isArray(center) ? center : DEFAULT_CENTER;
  const safeZoom = typeof zoom === "number" ? zoom : DEFAULT_ZOOM;

  useEffect(() => {
    if (!autoLoadOnVisible) return undefined;

    const node = containerRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { root: null, rootMargin, threshold: 0.12 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [autoLoadOnVisible, rootMargin]);

  useEffect(() => {
    if (autoLoadOnVisible && isVisible) {
      setShouldLoadMap(true);
    }
  }, [autoLoadOnVisible, isVisible]);

  const activateMap = () => {
    setShouldLoadMap(true);
  };

  const data = useMemo(() => {
    const categoryData = getCategoryData(category);
    return Array.isArray(categoryData) ? categoryData : [];
  }, [category]);

  const visibleData = useMemo(() => {
    if (!activeItem) return data;
    return data.filter((item) => item.id === activeItem);
  }, [activeItem, data]);

  if (!shouldLoadMap) {
    return (
      <div ref={containerRef} style={shellStyle}>
        <MapPlaceholder onActivate={activateMap} autoReady={isVisible} />
      </div>
    );
  }

  return (
    <div ref={containerRef} style={shellStyle}>
      <style>
        {`
          @keyframes mapSpin {
            to { transform: rotate(360deg); }
          }
        `}
      </style>

      <Suspense fallback={<LoadingState />}>
        <LeafletMapInner
          center={safeCenter}
          zoom={safeZoom}
          category={category}
          visibleData={visibleData}
          onMarkerClick={onMarkerClick}
        />
      </Suspense>
    </div>
  );
};

export default MapView;
