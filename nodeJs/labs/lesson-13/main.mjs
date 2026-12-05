import { mkdtemp, writeFile, rename, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
const directory = await mkdtemp(join(tmpdir(), "study-snapshot-"));
try {
  const target = join(directory, "state.json");
  const temporary = join(directory, "state.next.json");
  await writeFile(temporary, JSON.stringify({ completed: 12 }), { encoding: "utf8", flag: "wx" });
  await rename(temporary, target);
  console.log(JSON.parse(await readFile(target, "utf8")).completed);
} finally {
  await rm(directory, { recursive: true, force: true });
}
