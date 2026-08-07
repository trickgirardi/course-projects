import { Center, ChakraProvider, Box } from "@chakra-ui/react";
import { Header } from "./components/Header/Header";
import { Card } from "./components/Card";
import { login } from "./services/login";

function App() {
  return (
    <ChakraProvider>
      <Box minHeight="100vh" backgroundColor="#9413dc" padding="25px">
        <Center>
          <Box
            backgroundColor="#FFFFFF"
            borderRadius="25px"
            padding="15px"
            width="100%"
            maxWidth="400px"
          >
            <Header title="Dio Bank" />
            <Card onButtonClick={login} />
          </Box>
        </Center>
      </Box>
    </ChakraProvider>
  );
}

export default App;
