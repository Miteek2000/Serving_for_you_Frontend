const WEIGHTS = [3, 7, 1];

export function isValidClabe(clabe: string) {
  if (!/^\d{18}$/.test(clabe)) return false;
  const sum = clabe
    .slice(0, 17)
    .split("")
    .reduce((total, digit, index) => total + ((Number(digit) * WEIGHTS[index % 3]) % 10), 0);
  return (10 - (sum % 10)) % 10 === Number(clabe[17]);
}

export const formatClabe = (clabe: string) => clabe.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
