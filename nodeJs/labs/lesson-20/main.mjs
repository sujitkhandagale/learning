import { AsyncLocalStorage } from "node:async_hooks";
import { setTimeout as delay } from "node:timers/promises";
const context = new AsyncLocalStorage();
async function job(id, milliseconds) {
  return context.run({ id }, async () => {
    await delay(milliseconds);
    return context.getStore().id;
  });
}
const results = await Promise.all([job("request-a", 10), job("request-b", 1)]);
console.log(results.join(", "));
console.log(context.getStore());
