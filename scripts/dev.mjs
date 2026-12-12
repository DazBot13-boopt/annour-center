import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const migrateUrl = new URL("./migrate.mjs", import.meta.url);
const migration = spawn(process.execPath, [fileURLToPath(migrateUrl)], {
  stdio: "inherit",
  env: process.env,
});
const migrationCode = await new Promise((resolve, reject) => {
  migration.once("error", reject);
  migration.once("exit", (code) => resolve(code ?? 1));
});
if (migrationCode !== 0) process.exit(Number(migrationCode));

const port = process.env.PORT ?? "3000";
const next = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", "--hostname", "0.0.0.0", "--port", port], {
  stdio: "inherit",
  env: process.env,
});
next.once("error", (error) => {
  console.error("[annour-dev] Impossible de lancer Next.js.", error.message);
  process.exitCode = 1;
});
next.once("exit", (code) => {
  process.exitCode = code ?? 1;
});
