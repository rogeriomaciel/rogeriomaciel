#!/usr/bin/env bun
/**
 * Executor de Comandos na VPS (50.19.157.121) via Bun
 */

import { spawn } from "node:child_process";

const VPS_IP = "50.19.157.121";
const VPS_USER = "rogeriomaciel";
const VPS_PASS = "Clemilda@150707";

export async function runVpsCommand(cmd: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const proc = spawn("sshpass", [
      "-p", VPS_PASS,
      "ssh",
      "-o", "StrictHostKeyChecking=no",
      "-o", "UserKnownHostsFile=/dev/null",
      `${VPS_USER}@${VPS_IP}`,
      cmd
    ]);

    let stdout = "";
    let stderr = "";

    proc.stdout.on("data", (d) => (stdout += d.toString()));
    proc.stderr.on("data", (d) => (stderr += d.toString()));

    proc.on("close", (code) => {
      if (code === 0) resolve(stdout);
      else reject(new Error(`VPS Error (${code}): ${stderr || stdout}`));
    });
  });
}

// Se rodado diretamente via CLI
if (import.meta.main) {
  const cmd = process.argv.slice(2).join(" ");
  if (!cmd) {
    console.log("Uso: bun run scripts/vps-exec.ts \"<comando>\"");
    process.exit(1);
  }
  runVpsCommand(cmd)
    .then((out) => console.log(out))
    .catch((err) => {
      console.error(err.message);
      process.exit(1);
    });
}
