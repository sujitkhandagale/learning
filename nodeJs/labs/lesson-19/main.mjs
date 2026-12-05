import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
const derive = promisify(scrypt);
const salt = randomBytes(16);
const options = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const expected = await derive("practice-only-password", salt, 64, options);
async function verify(candidate) {
  const actual = await derive(candidate, salt, expected.length, options);
  return timingSafeEqual(actual, expected);
}
console.log(await verify("practice-only-password"));
console.log(await verify("wrong"));
