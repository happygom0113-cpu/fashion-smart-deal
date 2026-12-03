import { rm } from "node:fs/promises";
import { spawn } from "node:child_process";

const run = (command, args) =>
  new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: "inherit", shell: process.platform === "win32" });
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} ${args.join(" ")} 실패`));
    });
  });

await rm("dist", { recursive: true, force: true });
await rm("fashiondeal.ait", { force: true });

await run("npm", ["run", "build:web"]);
await run("npm", ["run", "verify"]);
await run("npx", ["ait", "build"]);
