function parseDuration(text) {
  if (!/^\d{1,4}$/.test(text)) throw new TypeError("Use 1–4 digits");
  return Number(text);
}
try {
  const minutes = parseDuration("1250");
  console.log(new Intl.NumberFormat("en-IN").format(minutes));
  parseDuration("12x");
} catch (cause) {
  const error = new Error("Cannot load duration", { cause });
  console.log(error.cause.message);
}
