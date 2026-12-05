import { Readable } from "node:stream";
import { createInterface } from "node:readline";
const input = Readable.from(["Modules\n\nStreams\n"]);
const lines = createInterface({ input, crlfDelay: Infinity });
try {
  let count = 0;
  for await (const line of lines) {
    if (!line.trim()) continue;
    count += 1;
    console.log(`${count}: ${line}`);
  }
} finally {
  lines.close();
  input.destroy();
}
