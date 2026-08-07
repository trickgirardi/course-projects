import { Button as ChakraButton, ButtonProps } from "@chakra-ui/react";

interface CustomButtonProps extends ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
}

export const Button = ({ onClick, children, ...rest }: CustomButtonProps) => {
  return (
    <ChakraButton onClick={onClick} {...rest}>
      {children}
    </ChakraButton>
  );
};
