function readConfig(env) {
  const raw = env.PORT ?? "3000";
  if (!/^\d+$/.test(raw)) throw new Error("PORT must contain digits");
  const port = Number(raw);
  if (!Number.isSafeInteger(port) || port < 1 || port > 65535) throw new Error("Invalid PORT");
  return Object.freeze({ port, mode: env.NODE_ENV ?? "development" });
}
const config = readConfig(process.env);
console.log(`Listening configuration: ${config.port}`);
console.log(readConfig({ PORT: "4000" }).port);
