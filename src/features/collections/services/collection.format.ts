const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

const pad = (value: number) => String(value).padStart(2, "0");

export const formatMoney = (value: number) =>
  `$${value.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function splitMoney(value: number) {
  const [whole, cents] = value.toFixed(2).split(".");
  return { whole: `$${Number(whole).toLocaleString("es-MX")}`, decimals: `.${cents}` };
}

export function formatStamp(value: string, withYear = false) {
  const [date, time] = value.split("T");
  const [year, month, day] = date.split("-").map(Number);
  const base = `${day} ${MONTHS[month - 1]}${withYear ? ` ${year}` : ""}`;
  return `${base}, ${time.slice(0, 5)} hrs`;
}

export const toDateInputValue = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const todayInputValue = () => toDateInputValue(new Date());

export function nowStamp() {
  const now = new Date();
  return `${toDateInputValue(now)}T${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}