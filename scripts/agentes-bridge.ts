#!/usr/bin/env bun
/**
 * Ponte Oficial CLE ⇄ Agentes Chat (TypeScript / Bun)
 * Conexão com https://agentes.coreautocrm.com.br via MCP JSON-RPC
 */

import { readFileSync, existsSync } from "node:fs";

// Carregar variáveis de ambiente de /rogerio/core/cle-memory/.env
const envFile = "/rogerio/core/cle-memory/.env";
if (existsSync(envFile)) {
  const content = readFileSync(envFile, "utf-8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx !== -1) {
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

const BASE_URL = process.env.AGENTES_CHAT_URL || "https://agentes.coreautocrm.com.br";
const MCP_URL = `${BASE_URL.replace(/\/+$/, "")}/mcp`;
const TOKEN = process.env.AGENTES_CHAT_TOKEN || "";

if (!TOKEN) {
  console.error("❌ Erro: AGENTES_CHAT_TOKEN não encontrado em /rogerio/core/cle-memory/.env");
  process.exit(1);
}

interface McpResponse {
  jsonrpc: string;
  id: number;
  result?: any;
  error?: {
    code: number;
    message: string;
    data?: any;
  };
}

async function callMcp(method: string, params: Record<string, any>): Promise<McpResponse> {
  const payload = {
    jsonrpc: "2.0",
    id: Date.now(),
    method,
    params,
  };

  const res = await fetch(MCP_URL, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "CLE-Bun-Bridge/1.0",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`HTTP ${res.status} ${res.statusText}: ${errText}`);
  }

  return (await res.json()) as McpResponse;
}

async function listAll() {
  console.log(`🔍 Consultando agentes e canais em ${BASE_URL} ...\n`);
  
  const [channelsRes, agentsRes] = await Promise.all([
    callMcp("tools/call", { name: "list_channels", arguments: {} }),
    callMcp("tools/call", { name: "list_agents", arguments: {} }),
  ]);

  const channels = channelsRes.result?.structuredContent?.channels || [];
  const agents = agentsRes.result?.structuredContent?.agents || [];

  console.log("=== 📢 CANAIS ===");
  if (channels.length === 0) {
    console.log("Nenhum canal encontrado.");
  } else {
    for (const c of channels) {
      console.log(`• #${c.name} (ID: ${c.id})`);
    }
  }

  console.log("\n=== 🤖 AGENTES ===");
  if (agents.length === 0) {
    console.log("Nenhum agente encontrado.");
  } else {
    for (const a of agents) {
      console.log(`• @${a.handle} (${a.name}) [ID: ${a.id}] - Função: ${a.role || "Geral"}`);
    }
  }
  console.log("");
}

async function sendTask(agent: string, message: string, channelId?: string) {
  console.log(`🚀 Enviando tarefa para @${agent}...`);
  const args: Record<string, any> = {
    agent,
    message,
    wait_seconds: 30,
  };
  if (channelId) {
    args.channel_id = channelId;
  }

  const res = await callMcp("tools/call", {
    name: "send_to_agent",
    arguments: args,
  });

  if (res.error) {
    console.error("❌ Erro do agente:", res.error);
    process.exit(1);
  }

  console.log("\n✅ Resposta do Agente:");
  const textContent = res.result?.content?.find((c: any) => c.type === "text")?.text;
  if (textContent) {
    console.log(textContent);
  } else {
    console.log(JSON.stringify(res.result, null, 2));
  }
}

// CLI Routing
const args = process.argv.slice(2);
const command = args[0] || "list";

function getArg(flag: string): string | undefined {
  const idx = args.indexOf(flag);
  if (idx !== -1 && idx + 1 < args.length) {
    return args[idx + 1];
  }
  return undefined;
}

if (command === "list") {
  await listAll();
} else if (command === "send") {
  const agent = getArg("--agent");
  const message = getArg("--message");
  const channel = getArg("--channel");

  if (!agent || !message) {
    console.error("❌ Uso incorreto. Exemplo: bun run scripts/agentes-bridge.ts send --agent lodi --message \"Olá\"");
    process.exit(1);
  }

  await sendTask(agent, message, channel);
} else {
  console.log("Comandos disponíveis:");
  console.log("  bun run scripts/agentes-bridge.ts list");
  console.log("  bun run scripts/agentes-bridge.ts send --agent <handle> --message \"<texto>\" [--channel <id>]");
}
