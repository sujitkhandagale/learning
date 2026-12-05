import * as sass from "sass";
import { writeFile } from "node:fs/promises";
const result = sass.compile("style.scss", { style: "compressed", sourceMap: true, sourceMapIncludeSources: true });
await writeFile("style.css", `${result.css}\n/*# sourceMappingURL=style.css.map */\n`);
await writeFile("style.css.map", JSON.stringify(result.sourceMap));
console.log("Compiled CSS and source map");
