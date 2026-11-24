const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
const DAY_MS = 86_400_000;

const pad = (value: number) => String(value).padStart(2, "0");

export const toDateInputValue = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const todayInputValue = () => toDateInputValue(new Date());

export const codeDateStamp = () => {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
};

export function parseDateInput(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export const daysFromToday = (value: string) =>
  Math.round((parseDateInput(value).getTime() - parseDateInput(todayInputValue()).getTime()) / DAY_MS);

export function formatDate(value: string) {
  const date = parseDateInput(value);
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}