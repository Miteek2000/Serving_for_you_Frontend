export const round2 = (value: number) => Math.round(value * 100) / 100;

export const formatMoney = (value: number) =>
  `$${value.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
