import { Readable, Writable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { createGzip, createGunzip } from "node:zlib";
let output = "";
await pipeline(
  Readable.from(["modules\n", "streams\n"]),
  createGzip(),
  createGunzip(),
  new Writable({ write(chunk, encoding, callback) { output += chunk.toString(); callback(); } })
);
console.log(output.trim());
