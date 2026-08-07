import { login, welcome } from "./login";

describe("login", () => {
  const mockAlert = jest.fn();
  window.alert = mockAlert;

  it("Deve exibir um alert com boas vindas", () => {
    login();
    expect(mockAlert).toHaveBeenCalledWith("Bem vindo!");
  });

  it("Deve exibir um alert com boas vindas personalizado com nome", () => {
    login("João");
    expect(mockAlert).toHaveBeenCalledWith("Bem vindo, João!");
  });
});

describe("welcome", () => {
  it("Deve retornar mensagem de boas vindas genérica sem nome", () => {
    const result = welcome();
    expect(result).toBe("Bem vindo!");
  });

  it("Deve retornar mensagem de boas vindas com nome personalizado", () => {
    const result = welcome("Maria");
    expect(result).toBe("Bem vindo, Maria!");
  });

  it("Deve retornar mensagem de boas vindas com nome em branco", () => {
    const result = welcome("");
    expect(result).toBe("Bem vindo!");
  });

  it("Deve retornar mensagem de boas vindas com nome com espaços", () => {
    const result = welcome("  Pedro  ");
    expect(result).toBe("Bem vindo,   Pedro  !");
  });
});
