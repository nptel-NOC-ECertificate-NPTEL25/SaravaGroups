import { spawn } from "node:child_process";
import { delimiter } from "node:path";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const binDirectory = path.resolve(projectRoot, "node_modules", ".bin");

const sharedEnvironment = {
  ...process.env,
  PATH: `${binDirectory}${delimiter}${process.env.PATH ?? ""}`,
  PORT: process.env.PORT ?? "8787",
};

const viteCommand = process.platform === "win32" ? path.join(binDirectory, "vite.cmd") : path.join(binDirectory, "vite");

const startProcess = (command, args, name) => {
  const child = spawn(command, args, {
    cwd: projectRoot,
    env: sharedEnvironment,
    stdio: "inherit",
  });

  child.on("error", (error) => {
    console.error(`Unable to start ${name}: ${error.message}`);
    process.exit(1);
  });

  child.on("exit", (code) => {
    if (code !== 0) {
      console.error(`${name} exited with code ${code ?? "unknown"}.`);
      process.exit(code ?? 1);
    }
  });

  return child;
};

const processes = [
  startProcess(process.execPath, ["server/index.js"], "API server"),
  startProcess(viteCommand, [], "Vite client"),
];

const shutdown = () => {
  for (const child of processes) {
    if (!child.killed) {
      child.kill();
    }
  }
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
