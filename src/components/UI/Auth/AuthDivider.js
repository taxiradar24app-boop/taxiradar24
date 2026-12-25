import styled from "styled-components";

const AuthDivider = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 16px 0 4px;
  color: ${({ theme }) => theme.academyUI.colors.textMuted};
  font-size: 0.92rem;

  &::before,
  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: ${({ theme }) => theme.academyUI.colors.border};
  }
`;

AuthDivider.defaultProps = {
  children: "o",
};

export default AuthDivider;
