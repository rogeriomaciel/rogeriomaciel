#!/usr/bin/env bun
/**
 * scripts/aprender-feedback.ts
 * Registra aprendizados, guardrails e feedbacks humanos diretamente no repositório cle-memory e faz git commit.
 * 
 * Uso:
 *   bun run scripts/aprender-feedback.ts --guardrail "Proibido usar fontes ilegíveis no mobile"
 *   bun run scripts/aprender-feedback.ts --sucesso "Headlines com pergunta provocativa aumentaram cliques em 20%"
 */

import { parseArgs } from 'util';
import { appendFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import { execSync } from 'child_process';

const { values } = parseArgs({
  args: Bun.argv.slice(2),
  options: {
    guardrail: { type: 'string' },
    sucesso: { type: 'string' },
    origem: { type: 'string', default: 'Feedback do Rogério' }
  },
  strict: false,
});

const MEMORY_DIR = '/rogerio/core/cle-memory/conhecimento/fabrica-produtos';

if (!existsSync(MEMORY_DIR)) {
  console.error(`❌ Diretório de memória não encontrado: ${MEMORY_DIR}`);
  process.exit(1);
}

const dataHoje = new Date().toISOString().split('T')[0];

if (values.guardrail) {
  const filePath = resolve(MEMORY_DIR, 'guardrails.md');
  const linha = `\n- 🛑 **[Adicionado em ${dataHoje} - ${values.origem}]:** ${values.guardrail}\n`;
  appendFileSync(filePath, linha, 'utf-8');
  console.log(`✅ Novo guardrail negativo adicionado a guardrails.md: "${values.guardrail}"`);

  execSync(`cd /rogerio/core/cle-memory && git add conhecimento/fabrica-produtos/guardrails.md && git commit -m "learn(guardrail): ${values.guardrail.slice(0, 50)}"`, { stdio: 'pipe' });
  console.log(`📦 Commit registrado com sucesso no Git do cle-memory!`);
} else if (values.sucesso) {
  const filePath = resolve(MEMORY_DIR, 'padroes-sucesso.md');
  const linha = `\n- ✅ **[Validado em ${dataHoje} - ${values.origem}]:** ${values.sucesso}\n`;
  appendFileSync(filePath, linha, 'utf-8');
  console.log(`✅ Novo padrão de sucesso adicionado a padroes-sucesso.md: "${values.sucesso}"`);

  execSync(`cd /rogerio/core/cle-memory && git add conhecimento/fabrica-produtos/padroes-sucesso.md && git commit -m "learn(padrao): ${values.sucesso.slice(0, 50)}"`, { stdio: 'pipe' });
  console.log(`📦 Commit registrado com sucesso no Git do cle-memory!`);
} else {
  console.log(`Uso:
  bun run scripts/aprender-feedback.ts --guardrail "<regra_negativa>"
  bun run scripts/aprender-feedback.ts --sucesso "<padrao_vencedor>"`);
}
