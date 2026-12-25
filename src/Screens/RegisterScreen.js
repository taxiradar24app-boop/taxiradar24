import React from "react";
import UserRegistration from "./../hooks/UserRegistration";
import {
  AuthContainer as Container,
  AuthCard as Card,
  AuthTitle as Title,
  AuthSubtitle as Sub,
} from "./../Styles/FormStyles";

export default function RegisterScreen() {
  return (
    <Container>
      <Card>
        <Title>Crear cuenta</Title>
        <Sub>Crea tu cuenta con correo electrónico.</Sub>

        <UserRegistration mode="register" />
      </Card>
    </Container>
  );
}
