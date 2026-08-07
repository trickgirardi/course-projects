import {
  Box,
  Center,
} from "@chakra-ui/react";
import { LoginForm } from "./LoginForm";

interface ICardProps {
  emailPlaceholder?: string;
  passwordPlaceholder?: string;
  buttonText?: string;
  onButtonClick: () => void;
}

export const Card = ({
  emailPlaceholder = "email",
  passwordPlaceholder = "password",
  buttonText = "Entrar",
  onButtonClick,
}: ICardProps) => {
  return (
    <Box
      backgroundColor="#FFFFFF"
      borderRadius="25px"
      padding="15px"
      width="100%"
      maxWidth="400px"
    >
      <Center>
        <h1>Faça o login</h1>
      </Center>
      <LoginForm
        emailPlaceholder={emailPlaceholder}
        passwordPlaceholder={passwordPlaceholder}
        buttonText={buttonText}
        onButtonClick={onButtonClick}
      />
    </Box>
  );
};
