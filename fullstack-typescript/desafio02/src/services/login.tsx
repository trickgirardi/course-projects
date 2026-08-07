export const login = (name?: string): void => {
  const message = welcome(name);
  alert(message);
};

export const welcome = (name?: string): string => {
  if (name) {
    return `Bem vindo, ${name}!`;
  }
  return "Bem vindo!";
};
