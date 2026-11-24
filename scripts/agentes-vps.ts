#!/usr/bin/env bun
/**
 * Executor de Comandos na VPS do Agentes (3.12.40.236) via Bun
 */

import { spawn } from "node:child_process";

const AGENTES_IP = "3.12.40.236";
const AGENTES_USER = "ubuntu";
const AGENTES_KEY = "/rogerio/core/coreautocrm-agentes/sec/public.pem";

export async function runAgentesCommand(cmd: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const proc = spawn("ssh", [
      "-o", "StrictHostKeyChecking=no",
      "-o", "UserKnownHostsFile=/dev/null",
      "-o", "ConnectTimeout=10",
      "-i", AGENTES_KEY,
      `${AGENTES_USER}@${AGENTES_IP}`,
      cmd
    ]);

    let stdout = "";
    let stderr = "";

    proc.stdout.on("data", (d) => (stdout += d.toString()));
    proc.stderr.on("data", (d) => (stderr += d.toString()));

    proc.on("close", (code) => {
      if (code === 0) resolve(stdout.trim());
      else reject(new Error(`Agentes VPS Error (${code}): ${stderr || stdout}`));
    });
  });
}

if (import.meta.main) {
  const cmd = process.argv.slice(2).join(" ");
  if (!cmd) {
    console.log("Uso: bun run scripts/agentes-vps.ts \"<comando>\"");
    process.exit(1);
  }
  runAgentesCommand(cmd)
    .then((out) => {
      if (out) console.log(out);
    })
    .catch((err) => {
      console.error(err.message);
      process.exit(1);
    });
}
