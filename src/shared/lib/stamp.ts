const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

const pad = (value: number) => String(value).padStart(2, "0");

export function formatStamp(value: string) {
  const [date, time = "00:00"] = value.split("T");
  const [, month, day] = date.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} · ${time.slice(0, 5)} hrs`;
}

export function nowStamp() {
  const now = new Date();
  const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  return `${date}T${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}
