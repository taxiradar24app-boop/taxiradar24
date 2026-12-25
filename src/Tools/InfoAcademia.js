import React from "react";
import { Link } from "react-router-dom";

export default function InfoAcademia() {
  return (
    <main style={{ background: "#081423", color: "#f7fafc", minHeight: "100vh", padding: "max(7rem, 14vh) 6vw 4rem", boxSizing: "border-box" }}>
      <section aria-labelledby="info-taxistas" style={{ maxWidth: "44rem", margin: "0 auto", lineHeight: 1.65 }}>
        <p style={{ color: "#65ebb0", letterSpacing: ".12em", fontWeight: 700 }}>TAXIRADAR24 · ACADEMIA</p>
        <h1 id="info-taxistas" style={{ fontSize: "clamp(2rem, 6vw, 3.4rem)", lineHeight: 1.1 }}>Herramientas para taxistas</h1>
        <p>En la Academia puedes preparar el examen de Palma con el reglamento, el callejero y los simuladores.</p>
        <h2 style={{ marginTop: "2rem" }}>Información para profesionales</h2>
        <p>Las herramientas para organizar tu jornada y consultar información en tiempo real están en AeroTR24, la aplicación para taxistas.</p>
        <Link to="/" style={{ display: "inline-block", background: "#65ebb0", color: "#071826", fontWeight: 700, padding: ".8rem 1.3rem", borderRadius: "2rem", marginTop: "1.5rem" }}>Volver al inicio</Link>
      </section>
    </main>
  );
}
