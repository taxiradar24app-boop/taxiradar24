import React from "react";
import styled from "styled-components";

// Componente controlado. La preferencia y la persistencia pertenecen al
// proveedor de temas de la aplicación (no se crea un segundo estado global).
const Group = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 4px;
  border: 1px solid ${({ theme }) => theme.academyUI.colors.border};
  border-radius: ${({ theme }) => theme.academyUI.radius.md};
  background: ${({ theme }) => theme.academyUI.colors.surfaceAlt};
  flex-shrink: 0;
`;

const Option = styled.button`
  display: grid;
  place-items: center;
  min-width: 40px;
  min-height: 40px;
  padding: 6px;
  border: 0;
  border-radius: 8px;
  background: ${({ theme, $active }) =>
    $active ? theme.academyUI.colors.surface : "transparent"};
  color: ${({ theme, $active }) =>
    $active ? theme.academyUI.colors.primarySoftText : theme.academyUI.colors.textSecondary};
  box-shadow: ${({ theme, $active }) =>
    $active ? theme.academyUI.shadow.card : "none"};
  font-size: 15px;
  font-weight: 650;
  line-height: 1.2;
  cursor: pointer;
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.academyUI.colors.focus};
    outline-offset: 2px;
  }
  &:hover { color: ${({ theme }) => theme.academyUI.colors.text}; }
  span[aria-hidden="true"] { font-size: 22px; line-height: 1; }
  .theme-system-icon {
    position: relative;
    display: inline-block;
    width: 19px;
    height: 14px;
    border: 2px solid currentColor;
    border-radius: 2px;
    margin-bottom: 4px;
    &::before, &::after {
      content: "";
      position: absolute;
      left: 50%;
      background: currentColor;
      transform: translateX(-50%);
    }
    &::before { width: 2px; height: 4px; top: 100%; }
    &::after { width: 10px; height: 2px; top: calc(100% + 3px); }
  }
  @media (max-width: 420px) {
    min-width: 34px;
    min-height: 40px;
    padding-inline: 3px;
  }
`;

const choices = [
  { value: "light", label: "Claro", icon: "☼" },
  { value: "dark", label: "Oscuro", icon: "☾" },
  { value: "system", label: "Automático" },
];

export default function AcademyThemeSelector({ value, onChange, allowSystem = true }) {
  const options = choices.slice(0, 2);

  return (
    <Group role="group" aria-label="Apariencia de la Academia">
      {options.map((option) => (
        <Option
          key={option.value}
          type="button"
          $active={value === option.value}
          aria-label={`Modo ${option.label.toLowerCase()}`}
          aria-pressed={value === option.value}
          title={option.value === "system" ? "Usar el tema del dispositivo" : `Modo ${option.label.toLowerCase()}`}
          onClick={() => onChange(option.value)}
        >
          {option.value === "system" ? (
            <span aria-hidden="true" className="theme-system-icon" />
          ) : (
            <span aria-hidden="true">{option.icon}</span>
          )}
        </Option>
      ))}
    </Group>
  );
}
