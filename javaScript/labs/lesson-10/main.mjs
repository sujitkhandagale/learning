const raw = { done: "6", settings: { theme: "light" } };
const done = Number(raw.done);
if (!Number.isSafeInteger(done) || done < 0) throw new Error("Invalid count");
const next = { ...raw, done, settings: { ...raw.settings, theme: "dark" } };
console.log(next.done + 1);
console.log(raw.settings.theme);
console.log("" == 0, "" === 0);
