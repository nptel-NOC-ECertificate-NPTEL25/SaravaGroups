import { spawn } from "node:child_process";
import { cp, mkdir, writeFile } from "node:fs/promises";
import { delimiter } from "node:path";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const releaseRoot = path.resolve(projectRoot, "release", "sarva-solar-power-fullstack");
const binDirectory = path.resolve(projectRoot, "node_modules", ".bin");
const viteCommand = process.platform === "win32" ? path.join(binDirectory, "vite.cmd") : path.join(binDirectory, "vite");

const sharedEnvironment = {
  ...process.env,
  PATH: `${binDirectory}${delimiter}${process.env.PATH ?? ""}`,
};

const runBuild = () =>
  new Promise((resolve, reject) => {
    const child = spawn(viteCommand, ["build"], {
      cwd: projectRoot,
      env: sharedEnvironment,
      stdio: "inherit",
    });

    child.on("error", (error) => {
      reject(error);
    });

    child.on("exit", (code) => {
      if (code === 0) {
        resolve();
        return;
      }

      reject(new Error(`Client build failed with code ${code ?? "unknown"}.`));
    });
  });

await runBuild();

await mkdir(releaseRoot, { recursive: true });

await cp(path.resolve(projectRoot, "dist"), path.resolve(releaseRoot, "dist"), { recursive: true });
await cp(path.resolve(projectRoot, "server"), path.resolve(releaseRoot, "server"), { recursive: true });
await cp(path.resolve(projectRoot, "docs"), path.resolve(releaseRoot, "docs"), {
  force: true,
  recursive: true,
});
await cp(path.resolve(projectRoot, "README.md"), path.resolve(releaseRoot, "README.md"));
await cp(path.resolve(projectRoot, ".env.example"), path.resolve(releaseRoot, ".env.example"));

await writeFile(
  path.resolve(releaseRoot, "package.json"),
  `${JSON.stringify(
    {
      name: "sarva-solar-power-fullstack-runtime",
      private: true,
      scripts: {
        start: "node server/index.js",
      },
      type: "module",
    },
    null,
    2,
  )}\n`,
  "utf8",
);

console.log(`Runtime package created at ${releaseRoot}`);
