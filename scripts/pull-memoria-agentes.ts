#!/usr/bin/env bun
/**
 * scripts/pull-memoria-agentes.ts
 * Puxa os aprendizados novos criados pelo Rogério no chat da CLE (context_items)
 * e atualiza os arquivos Markdown em /rogerio/core/cle-memory/ com git commit.
 */

import { existsSync, appendFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { execSync, spawnSync } from "node:child_process";

const DB_URL = "postgresql://postgres.rvrjalkeulztdryyrpak:JnoBR7KsPZtphRyC@aws-0-us-east-2.pooler.supabase.com:5432/postgres?sslmode=require";
const ORG_ID = "bc032562-46f5-46ad-b30c-8158b69661b9";
const MEMORY_DIR = "/rogerio/core/cle-memory/conhecimento/fabrica-produtos";

console.log("📥 Consultando novos aprendizados gravados na nuvem...");

const query = `
  SELECT id, kind, title, content, created_at
  FROM context_items
  WHERE org_id = '${ORG_ID}'
  ORDER BY created_at ASC;
`;

const res = spawnSync("psql", [DB_URL, "-t", "-A", "-F", "|||", "-c", query], {
  encoding: "utf-8"
});

if (res.status !== 0) {
  console.error("❌ Erro ao consultar banco:", res.stderr);
  process.exit(1);
}

const lines = res.stdout.trim().split("\n").filter(l => l.trim().length > 0);
console.log(`🔍 Total de itens encontrados na nuvem: ${lines.length}`);

const padroesFile = join(MEMORY_DIR, "padroes-sucesso.md");
let padroesContent = readFileSync(padroesFile, "utf-8");
let novosPadroes = 0;

for (const line of lines) {
  const parts = line.split("|||");
  if (parts.length < 4) continue;
  const [id, kind, title, content] = parts;

  // Se o título já existe no arquivo, pula
  if (padroesContent.includes(title)) continue;

  console.log(`✨ Novo aprendizado detectado: "${title}"`);
  const novoBloco = `\n\n## ${title} (Adicionado via CLE Nuvem)\n${content}\n`;
  appendFileSync(padroesFile, novoBloco, "utf-8");
  padroesContent += novoBloco;
  novosPadroes++;
}

if (novosPadroes > 0) {
  execSync(`cd /rogerio/core/cle-memory && git add conhecimento/fabrica-produtos/padroes-sucesso.md && git commit -m "learn(sync): incorporar ${novosPadroes} aprendizados da nuvem (ex: Cialdini)"`, { stdio: "pipe" });
  console.log(`📦 ${novosPadroes} novos aprendizados sincronizados e commitados no Git do cle-memory!`);
} else {
  console.log("✓ Todos os aprendizados da nuvem já estão atualizados no Git local.");
}
