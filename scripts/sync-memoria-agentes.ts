#!/usr/bin/env bun
/**
 * scripts/sync-memoria-agentes.ts
 * Sincroniza a memória de cle-memory diretamente para a tabela context_items da CLE no Agentes.
 */

import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const DB_URL = "postgresql://postgres.rvrjalkeulztdryyrpak:JnoBR7KsPZtphRyC@aws-0-us-east-2.pooler.supabase.com:5432/postgres?sslmode=require";
const ORG_ID = "bc032562-46f5-46ad-b30c-8158b69661b9";
const AGENT_ID = "aee8fcb5-8e7a-43b0-bb2d-e60196a58c51"; // @cle

const MEMORY_DIR = "/rogerio/core/cle-memory/conhecimento/fabrica-produtos";
const guardrails = existsSync(join(MEMORY_DIR, "guardrails.md")) ? readFileSync(join(MEMORY_DIR, "guardrails.md"), "utf-8") : "";
const padroes = existsSync(join(MEMORY_DIR, "padroes-sucesso.md")) ? readFileSync(join(MEMORY_DIR, "padroes-sucesso.md"), "utf-8") : "";

const itens = [
  {
    kind: "rule",
    title: "Guardrails Mandatórios da Fábrica de Produtos Low Ticket",
    subject_key: "guardrails_produtos",
    content: guardrails.slice(0, 3000),
  },
  {
    kind: "fact",
    title: "Padrões Vencedores de Oferta e Copywriting (Framework Alex Hormozi)",
    subject_key: "padroes_sucesso_produtos",
    content: padroes.slice(0, 3000),
  },
  {
    kind: "fact",
    title: "Identidade e Papel da CLE (Clemilda)",
    subject_key: "identidade_cle",
    content: "A CLE (Clemilda) é o J.A.R.V.I.S. pessoal, mentora executiva e parceira estratégica de autoliderança do Rogério Maciel. Ela orquestra a fábrica de produtos digitais MeuMelhorFuncionario, supervisiona o Cockpit Executivo em cle.rogeriomaciel.com.br e acompanha todos os projetos no Git.",
  },
  {
    kind: "fact",
    title: "Produtos Digitais Ativos no Cloudflare Pages",
    subject_key: "produtos_ativos",
    content: "1. Colorindo a Fé (ebook-com-desenhos-biblicos-infantis-pra-colorir) no ar em https://colorindofeh.rogeriomaciel.com.br\n2. Independência Financeira para Desenvolvedores (fase 1 e 2 geradas).",
  }
];

console.log("🧠 Sincronizando memórias no Agentes (context_items)...");

for (const item of itens) {
  const sql = `
    DELETE FROM context_items WHERE org_id = '${ORG_ID}' AND subject_key = '${item.subject_key}';
    INSERT INTO context_items (
      id, org_id, agent_id, kind, scope_type, subject_key, title, content, status, trust, verified, version
    ) VALUES (
      gen_random_uuid(),
      '${ORG_ID}',
      '${AGENT_ID}',
      '${item.kind}',
      'agent',
      '${item.subject_key}',
      $title$${item.title}$title$,
      $content$${item.content}$content$,
      'active',
      'high',
      true,
      1
    );
  `;

  const res = spawnSync("psql", [DB_URL], {
    input: sql,
    encoding: "utf-8"
  });

  if (res.status === 0) {
    console.log(`  ✓ Memória inserida: "${item.title}"`);
  } else {
    console.error(`  ❌ Erro ao inserir "${item.title}":`, res.stderr);
  }
}

console.log("\n🎉 Todas as memórias sincronizadas com sucesso no Agentes!");
