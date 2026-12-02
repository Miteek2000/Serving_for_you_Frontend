const MARKER = "Recordatorio:";

export function splitCancelReason(reason: string) {
  const index = reason.indexOf(MARKER);
  if (index === -1) return { reason: reason.trim(), reminder: "" };
  return { reason: reason.slice(0, index).trim(), reminder: reason.slice(index + MARKER.length).trim() };
}
