import { spawn } from "node:child_process";
const child = spawn(process.execPath, ["-e", "console.log(process.argv[1])", "modules; not a shell command"], {
  shell: false,
  stdio: ["ignore", "pipe", "inherit"]
});
child.stdout.setEncoding("utf8");
child.stdout.on("data", (chunk) => process.stdout.write(chunk));
await new Promise((resolve, reject) => {
  child.once("error", reject);
  child.once("close", (code) => code === 0 ? resolve() : reject(new Error(`Exit ${code}`)));
});
