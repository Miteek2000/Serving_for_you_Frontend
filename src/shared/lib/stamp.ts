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

const WEEKDAYS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];

/** "2026-11-27" -> "jue 27 nov 2026" (sin zonas horarias, seguro para prerender) */
export function formatDay(value: string) {
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  const weekday = WEEKDAYS[new Date(year, month - 1, day).getDay()];
  return `${weekday} ${day} ${MONTHS[month - 1]} ${year}`;
}
