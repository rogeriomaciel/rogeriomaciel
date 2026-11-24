#!/usr/bin/env bun
/**
 * scripts/registrar-produto-cockpit.ts
 * Registra um produto da esteira oficial MeuMelhorFuncionario no Cockpit Executivo (cle-memory)
 * 
 * Uso:
 *   bun run scripts/registrar-produto-cockpit.ts --slug "independencia-financeira-para-desenvolvedores"
 */

import { existsSync, readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { execSync } from "node:child_process";
import { parseArgs } from "util";

const { values } = parseArgs({
  args: Bun.argv.slice(2),
  options: {
    slug: { type: "string" },
  },
  strict: false,
});

if (!values.slug) {
  console.error("❌ Especifique o slug: bun run scripts/registrar-produto-cockpit.ts --slug \"<slug>\"");
  process.exit(1);
}

const slug = values.slug;
const outDir = join("/rogerio/core/rogeriomaciel/output", slug);
const projetoDir = join("/rogerio/core/cle-memory/projetos", slug);

if (!existsSync(outDir)) {
  console.error(`❌ Diretório de produto não encontrado: ${outDir}`);
  process.exit(1);
}

mkdirSync(projetoDir, { recursive: true });

// Carregar blueprint da oferta se existir
let titulo = slug.replace(/-/g, " ").toUpperCase();
let promessa = "Produto digital low ticket gerado pela esteira MeuMelhorFuncionario";
if (existsSync(join(outDir, "02-blueprint-oferta.md"))) {
  const blueprint = readFileSync(join(outDir, "02-blueprint-oferta.md"), "utf-8");
  const mTitulo = blueprint.match(/1\.\s*\*?\*?Nome Comercial[^\n]*\n+([^\n]+)/i);
  if (mTitulo) titulo = mTitulo[1].replace(/[*#]/g, "").trim();
  const mPromessa = blueprint.match(/2\.\s*\*?\*?Grande Promessa[^\n]*\n+([^\n]+)/i);
  if (mPromessa) promessa = mPromessa[1].replace(/[*#]/g, "").trim();
}

const readme = `# Projeto: ${titulo}

> **Status:** Ativo / Fábrica de Produtos Low Ticket  
> **Slug:** \`${slug}\`  
> **Subdomínio:** \`https://${slug}.rogeriomaciel.com.br\`

---

## 1. Visão Geral
- **Promessa:** ${promessa}
- **Origem dos Ativos:** \`/rogerio/core/rogeriomaciel/output/${slug}/\`

## 2. Entregáveis Gerados
- [x] **01-pesquisa-voc.md:** Mapeamento profundo de dores, medos e vocabulário.
- [x] **matriz-dores.csv:** Matriz estruturada de objeções e neutralizações.
- [x] **02-blueprint-oferta.md:** Engenharia de oferta irresistível (Alex Hormozi).
- [x] **03-ebook.html:** E-book editorial diagramado pronto para impressão A4 (@media print).
- [x] **index.html:** Landing Page One Page com Tailwind CSS e FAQ JSON-LD.
- [x] **termos.html & privacidade.html:** Páginas de conformidade legal para aprovação no gateway.
- [x] **artigos/:** Hub de artigos SEO/GEO para tração contínua.

## 3. Comandos Úteis
\`\`\`bash
# Atualizar artigo de tração orgânica (Fase 3):
bun run scripts/esteira-funcionario.ts --fase 3 --slug "${slug}"

# Publicar no subdomínio:
bun run scripts/deploy-produto.ts --slug "${slug}"
\`\`\`
`;

writeFileSync(join(projetoDir, "README.md"), readme, "utf-8");
console.log(`✅ Projeto registrado em cle-memory/projetos/${slug}/README.md`);

try {
  execSync(`cd /rogerio/core/cle-memory && git add projetos/${slug}/ && git commit -m "feat(projetos): registrar ${slug} no cockpit executivo"`, { stdio: "pipe" });
  console.log(`📦 Commit registrado com sucesso no Git do cle-memory!`);
} catch (e: any) {
  console.log("ℹ️ Sem alterações pendentes para commit no cle-memory.");
}
