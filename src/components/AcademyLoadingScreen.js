import React from "react";
import styled from "styled-components";

// C10.09: mismos tokens que las pantallas de Academia.
const LoadingWrap = styled.div`
  box-sizing: border-box;
  width: 100%;
  min-height: ${({ $compact }) => $compact ? "60vh" : "100vh"};
  min-height: ${({ $compact }) => $compact ? "60dvh" : "100dvh"};
  display: grid;
  place-items: center;
  padding: 16px;
  text-align: center;
  background: ${({ theme }) => theme.academyUI.colors.background};
  color: ${({ theme }) => theme.academyUI.colors.text};
  font-size: 1.05rem;
  color-scheme: ${({ theme }) => theme.mode};
`;

export default function AcademyLoadingScreen({ text = "Cargando…", compact = false }) {
  return <LoadingWrap $compact={compact} role="status">{text}</LoadingWrap>;
}
