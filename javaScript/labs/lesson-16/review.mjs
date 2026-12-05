export function dueAt(minutes, now = () => Date.now()) {
  if (!Number.isFinite(minutes) || minutes < 0) throw new RangeError("Invalid interval");
  return now() + minutes * 60_000;
}
