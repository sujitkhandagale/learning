import * as sass from "sass";
import assert from "node:assert/strict";
const result = sass.compile("style.scss", { style: "compressed" });
const bytes = Buffer.byteLength(result.css, "utf8");
assert.ok(bytes < 1024, `Teaching stylesheet exceeded its 1KB budget: ${bytes}`);
assert.ok(result.css.includes(".padding-medium"), "Public utility is missing");
console.log(`CSS contract passes (${bytes} bytes)`);
