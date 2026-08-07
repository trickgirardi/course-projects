import { Heading } from "@chakra-ui/react";

interface HeaderProps {
  title: string;
}

export const Header = ({ title }: HeaderProps) => {
  return (
    <Heading as="h1" size="xl" color="white" textAlign="center" mb={6}>
      {title}
    </Heading>
  );
};
