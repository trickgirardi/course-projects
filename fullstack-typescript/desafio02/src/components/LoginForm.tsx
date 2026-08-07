import {
  Input,
  VStack,
  FormControl,
  FormLabel,
} from "@chakra-ui/react";
import { Button } from "./Button";

interface ILoginFormProps {
  emailPlaceholder?: string;
  passwordPlaceholder?: string;
  buttonText?: string;
  onButtonClick: () => void;
}

export const LoginForm = ({
  emailPlaceholder = "email",
  passwordPlaceholder = "password",
  buttonText = "Entrar",
  onButtonClick,
}: ILoginFormProps) => {
  return (
    <VStack spacing={4} align="stretch" mt={4}>
      <FormControl>
        <FormLabel>Email</FormLabel>
        <Input placeholder={emailPlaceholder} />
      </FormControl>
      <FormControl>
        <FormLabel>Senha</FormLabel>
        <Input placeholder={passwordPlaceholder} type="password" />
      </FormControl>
      <Button onClick={onButtonClick} colorScheme="teal" size="sm">
        {buttonText}
      </Button>
    </VStack>
  );
};
