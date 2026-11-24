#!/usr/bin/env bun
/**
 * Esteira Oficial MeuMelhorFuncionario (CLE Orchestrator)
 * Orquestra operadores locais baseados em skills:
 *   - Fase 1: voc-miner + oferta-hormozi
 *   - Fase 2: ebook-editorial-a4 + copywriter-venda-direta
 *   - Fase 3: artigo-seo-geo
 * 
 * Uso:
 *   bun run scripts/esteira-funcionario.ts --fase 1 --tema "<nicho>"
 *   bun run scripts/esteira-funcionario.ts --fase 2 --slug "<slug>" [--checkout "<url>"]
 *   bun run scripts/esteira-funcionario.ts --fase 3 --slug "<slug>"
 *   bun run scripts/esteira-funcionario.ts --tudo --tema "<nicho>"
 */

import { existsSync, mkdirSync, writeFileSync, readFileSync, appendFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "util";

// Carregar credenciais
const envFile = "/rogerio/core/cle-memory/.env";
let OPENROUTER_KEY = process.env.OPENROUTER_API_KEY || "";
let GROQ_KEY = process.env.GROQ_API_KEY || "";

if (existsSync(envFile)) {
  const content = readFileSync(envFile, "utf-8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx !== -1) {
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim().replace(/^["'\\]+|["'\\]+$/g, "");
      if (key === "OPENROUTER_API_KEY" && !OPENROUTER_KEY) OPENROUTER_KEY = val;
      if (key === "GROQ_API_KEY" && !GROQ_KEY) GROQ_KEY = val;
    }
  }
}

// Carregar memória transversal
const MEMORY_DIR = "/rogerio/core/cle-memory/conhecimento/fabrica-produtos";
let guardrailsText = "";
let padroesText = "";

if (existsSync(join(MEMORY_DIR, "guardrails.md"))) {
  guardrailsText = readFileSync(join(MEMORY_DIR, "guardrails.md"), "utf-8");
}
if (existsSync(join(MEMORY_DIR, "padroes-sucesso.md"))) {
  padroesText = readFileSync(join(MEMORY_DIR, "padroes-sucesso.md"), "utf-8");
}

async function callLLM(systemPrompt: string, userPrompt: string): Promise<string> {
  const fullSystem = `${systemPrompt}\n\n### GUARDRAILS MANDATÓRIOS (LEIS ABSOLUTAS):\n${guardrailsText}\n\n### PADRÕES VENCEDORES:\n${padroesText}`;

  // 1. Tentar Groq primeiro (velocidade ultra-rápida de 500ms e custo zero)
  if (GROQ_KEY) {
    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${GROQ_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          temperature: 0.6,
          messages: [
            { role: "system", content: fullSystem },
            { role: "user", content: userPrompt },
          ],
        }),
      });

      if (res.ok) {
        const data: any = await res.json();
        const text = data.choices?.[0]?.message?.content?.trim();
        if (text) return text;
      }
    } catch (e) {
      console.log("    ⚠️ Falha no Groq, tentando fallback...");
    }
  }

  // 2. Fallback: OpenRouter
  if (OPENROUTER_KEY) {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://rogeriomaciel.com.br",
        "X-Title": "CLE-MeuMelhorFuncionario",
      },
      body: JSON.stringify({
        model: "deepseek/deepseek-chat",
        temperature: 0.6,
        messages: [
          { role: "system", content: fullSystem },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Erro na API OpenRouter (${res.status}): ${err}`);
    }

    const data: any = await res.json();
    return data.choices?.[0]?.message?.content?.trim() || "";
  }

  throw new Error("Nenhum provedor LLM disponível.");
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

// ==========================================
// FASE 1: DESCOBERTA, PESQUISA E VIABILIDADE
// ==========================================
async function executarFase1(tema: string, outDir: string, slug: string) {
  console.log("\n=======================================================");
  console.log(`🔍 [FASE 1] MINERAÇÃO VOC & ENGENHARIA DA OFERTA`);
  console.log(`📌 Nicho/Tema: "${tema}"`);
  console.log("=======================================================");

  // 1.1 Pesquisa VoC
  console.log("  ⏳ [1/2] Operador @voc-miner: Minerando dores e linguagem do cliente...");
  const promptVoC = `Tema: "${tema}".
Conduza uma pesquisa profunda de Voz do Cliente (VoC) para este nicho.
Gere um relatório completo contendo:
1. Raio-X Demográfico e Comportamental (rotina, momento de vida, frustrações diárias).
2. Top 5 Dores Viscerais na primeira pessoa ("não aguento mais...", "tenho vergonha de...").
3. Top 5 Medos e Consequências de longo prazo caso o problema persista.
4. Top 5 Objeções de Compra reais com relação a infoprodutos.
5. Gírias e Expressões Típicas usadas pelo público.
Formate em Markdown claro e detalhado.`;

  const vocContent = await callLLM(
    "Você é o Operador Pesquisador VoC especialista em psicologia de consumo e mineração de dores viscerais.",
    promptVoC
  );
  writeFileSync(join(outDir, "01-pesquisa-voc.md"), vocContent, "utf-8");
  console.log("  ✅ Salvo: 01-pesquisa-voc.md");

  // 1.2 Matriz de Dores CSV
  console.log("  ⏳ Gerando matriz-dores.csv...");
  const promptCSV = `Com base nas dores mineradas para "${tema}", gere uma tabela CSV com exatamente as seguintes colunas:
id,dor_ou_objecao,intensidade_1_a_10,frequencia,linguagem_exata_do_cliente,angulo_de_neutralizacao
Gere de 6 a 8 linhas com dados precisos. Responda SOMENTE o bloco de código CSV.`;

  const csvRaw = await callLLM("Você é um extrator de matrizes de dados em CSV.", promptCSV);
  const csvClean = csvRaw.replace(/```csv|```/g, "").trim();
  writeFileSync(join(outDir, "matriz-dores.csv"), csvClean, "utf-8");
  console.log("  ✅ Salvo: matriz-dores.csv");

  // 1.3 Estratégia de Oferta Hormozi
  console.log("  ⏳ [2/2] Operador @oferta-hormozi: Modelando Tese da Oferta & Go/No-Go...");
  const promptOferta = `Com base na Pesquisa VoC:\n${vocContent.slice(0, 3000)}\n
Modele a Oferta Irrecusável (Framework Alex Hormozi) para o produto low ticket:
1. Nome Comercial Magnético + Subtítulo de Impacto
2. Grande Promessa (Dream Outcome em tempo realista)
3. Mecanismo Único Nomeado (o método proprietário)
4. Empilhamento de Valor (Stack com E-book principal R$ 97 + 2 Bônus práticos)
5. Ancoragem de Preço: De R$ 197 por apenas R$ 27,00
6. Order Bump Obrigatório (R$ 9,90 a R$ 14,90 - formato e promessa)
7. Parecer Executivo Go / No-Go fundamentado.`;

  const ofertaContent = await callLLM(
    "Você é o Operador Estrategista de Oferta especialista no framework $100M Offers de Alex Hormozi.",
    promptOferta
  );
  writeFileSync(join(outDir, "02-blueprint-oferta.md"), ofertaContent, "utf-8");
  console.log("  ✅ Salvo: 02-blueprint-oferta.md");

  // Registrar histórico
  const registro = {
    slug,
    nicho: tema,
    status: "fase_1_concluida",
    data: new Date().toISOString(),
  };
  appendFileSync(join(MEMORY_DIR, "historico-nichos.jsonl"), JSON.stringify(registro) + "\n", "utf-8");

  console.log("\n🎉 [FASE 1 CONCLUÍDA]");
  console.log("👉 Arquivos gerados em:", outDir);
  console.log("👉 Revise o relatório 02-blueprint-oferta.md e dê seu 'Aprovo' para rodar a Fase 2!\n");
}

// ==========================================
// FASE 2: CONSTRUÇÃO DO NEGÓCIO E LANÇAMENTO
// ==========================================
async function executarFase2(slug: string, checkoutUrl = "#checkout") {
  const outDir = join("/rogerio/core/rogeriomaciel/output", slug);
  if (!existsSync(join(outDir, "02-blueprint-oferta.md"))) {
    console.error(`❌ Erro: Blueprint da oferta não encontrado em ${outDir}. Execute a Fase 1 primeiro.`);
    process.exit(1);
  }

  const oferta = readFileSync(join(outDir, "02-blueprint-oferta.md"), "utf-8");
  const voc = existsSync(join(outDir, "01-pesquisa-voc.md")) ? readFileSync(join(outDir, "01-pesquisa-voc.md"), "utf-8") : "";

  console.log("\n=======================================================");
  console.log(`🚀 [FASE 2] PRODUÇÃO DO PRODUTO & MÁQUINA DE CONVERSÃO`);
  console.log(`📌 Produto: ${slug}`);
  console.log(`💳 Checkout: ${checkoutUrl}`);
  console.log("=======================================================");

  // 2.1 E-book Principal
  console.log("  ⏳ [1/3] Operador @ebook-editorial-a4: Escrevendo E-book completo...");
  const promptEbook = `Com base na Oferta:\n${oferta.slice(0, 3000)}\n
Escreva o E-book Editorial Completo com 4 capítulos aprofundados e práticos:
- Capa e Sumário
- Introdução acolhedora
- Capítulo 1: O Diagnóstico do Erro Comum
- Capítulo 2: O Mecanismo Único Explicado
- Capítulo 3: Plano de Ação em 4 Etapas
- Capítulo 4: Dúvidas e Obstáculos Superados
- Checklist Final Destacável de Aplicação Prática
Escreva texto real, educativo e rico.`;

  const ebookMd = await callLLM(
    "Você é o Operador Redator Editorial A4 especialista em infoprodutos práticos e didáticos.",
    promptEbook
  );
  writeFileSync(join(outDir, "03-ebook.md"), ebookMd, "utf-8");
  console.log("  ✅ Salvo: 03-ebook.md");

  // 2.2 E-book Diagramado HTML/CSS para Impressão A4
  console.log("  ⏳ Diagramando E-book em HTML/A4 (@media print)...");
  const ebookHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>${slug.toUpperCase()} — Guia Oficial</title>
  <style>
    @page { size: A4 portrait; margin: 20mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.6; color: #1e293b; max-width: 800px; margin: 0 auto; padding: 40px 20px; }
    h1 { color: #0f172a; font-size: 26pt; margin-bottom: 8px; border-bottom: 2px solid #3b82f6; padding-bottom: 12px; }
    h2 { color: #1e3a8a; font-size: 18pt; margin-top: 32px; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
    h3 { color: #2563eb; font-size: 14pt; margin-top: 24px; }
    p { margin-bottom: 14px; font-size: 11pt; }
    ul, ol { margin-bottom: 16px; padding-left: 24px; font-size: 11pt; }
    li { margin-bottom: 6px; }
    .box-destaque { background: #f8fafc; border-left: 4px solid #3b82f6; padding: 14px 18px; margin: 20px 0; border-radius: 4px; }
    .page-break { page-break-after: always; }
    @media print {
      body { padding: 0; }
      .no-print { display: none; }
    }
  </style>
</head>
<body>
  <div class="no-print" style="background: #e0e7ff; padding: 12px; border-radius: 6px; margin-bottom: 30px; text-align: center;">
    <strong>💡 Dica de Impressão:</strong> Pressione <code>Ctrl + P</code> ou <code>Cmd + P</code> para salvar este e-book em PDF perfeito com folhas A4.
  </div>
  <div class="box-destaque">
    <h1>${slug.replace(/-/g, " ").toUpperCase()}</h1>
    <p><em>Edição Oficial — Fábrica de Produtos Digitais</em></p>
  </div>
  <div>
    ${ebookMd.replace(/\n\n/g, "</p><p>").replace(/# (.*?)\n/g, "<h2>$1</h2>").replace(/## (.*?)\n/g, "<h3>$1</h3>")}
  </div>
</body>
</html>`;
  writeFileSync(join(outDir, "03-ebook.html"), ebookHtml, "utf-8");
  console.log("  ✅ Salvo: 03-ebook.html (Pronto para ler ou imprimir A4)");

  // 2.3 Copywriter: Landing Page One Page + Kit de Conversão
  console.log("  ⏳ [2/3] Operador @copywriter-venda-direta: Gerando Landing Page One Page...");
  const promptLP = `Com base na Oferta:\n${oferta}\n
Gere o código HTML5 completo e semântico de uma Landing Page One Page profissional com Tailwind CSS (via CDN).
Estrutura mandatória:
- Hero com promessa forte, mockup visual do produto e botão de compra com rolagem suave (#comprar)
- Seção de Dores Viscerais (baseada na pesquisa VoC)
- Seção do Método / Mecanismo Único
- Stack de Conteúdo (o que está incluído no Kit)
- Oferta Irrecusável com Ancoragem: De R$ 197 por apenas R$ 27 com botão apontando para "${checkoutUrl}"
- Aviso do Order Bump complementar no checkout
- Garantia Incondicional de 7 Dias (Risco Zero)
- FAQ com 5 dúvidas principais e dados estruturados JSON-LD (Schema FAQPage)
- Rodapé com links para /termos.html e /privacidade.html
Responda APENAS o código HTML completo.`;

  const lpHtml = await callLLM(
    "Você é o Operador Copywriter de Venda Direta especialista em landing pages de altíssima conversão com Tailwind.",
    promptLP
  );
  const cleanLpHtml = lpHtml.replace(/```html|```/g, "").trim();
  writeFileSync(join(outDir, "index.html"), cleanLpHtml, "utf-8");
  console.log("  ✅ Salvo: index.html (Landing Page One Page)");

  // 2.4 Páginas Legais (Compliance)
  console.log("  ⏳ [3/3] Gerando páginas legais de conformidade (Termos e Privacidade)...");
  const termosHtml = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>Termos de Uso</title><script src="https://cdn.tailwindcss.com"></script></head><body class="bg-slate-50 text-slate-800 p-8 max-w-3xl mx-auto"><h1 class="text-3xl font-bold mb-4">Termos de Uso</h1><p class="mb-4">Ao adquirir e acessar este material, você concorda com nossos termos de licença de uso individual e intransferível.</p><p class="mb-4">Garantia incondicional de 7 dias com reembolso integral caso solicitado dentro do prazo legal.</p><a href="/" class="text-blue-600 underline">Voltar para a página principal</a></body></html>`;
  const privacidadeHtml = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>Política de Privacidade</title><script src="https://cdn.tailwindcss.com"></script></head><body class="bg-slate-50 text-slate-800 p-8 max-w-3xl mx-auto"><h1 class="text-3xl font-bold mb-4">Política de Privacidade (LGPD)</h1><p class="mb-4">Seus dados são protegidos e tratados exclusivamente para o processamento da sua compra e entrega dos arquivos digitais.</p><p class="mb-4">Não compartilhamos seus dados com terceiros para fins de marketing sem sua autorização expressa.</p><a href="/" class="text-blue-600 underline">Voltar para a página principal</a></body></html>`;

  writeFileSync(join(outDir, "termos.html"), termosHtml, "utf-8");
  writeFileSync(join(outDir, "privacidade.html"), privacidadeHtml, "utf-8");
  console.log("  ✅ Salvo: termos.html e privacidade.html");

  console.log("\n🎉 [FASE 2 CONCLUÍDA]");
  console.log(`👉 Pacote estático autocontido pronto em: ${outDir}`);
  console.log("👉 Pronto para deploy no Cloudflare Pages sob o subdomínio!\n");
}

// ==========================================
// FASE 3: TRAÇÃO ORGÂNICA CONTÍNUA (SEO/GEO)
// ==========================================
async function executarFase3(slug: string) {
  const outDir = join("/rogerio/core/rogeriomaciel/output", slug);
  const artigosDir = join(outDir, "artigos");
  mkdirSync(artigosDir, { recursive: true });

  console.log("\n=======================================================");
  console.log(`🌱 [FASE 3] TRAÇÃO ORGÂNICA CONTÍNUA & GEO`);
  console.log(`📌 Produto: ${slug}`);
  console.log("=======================================================");

  console.log("  ⏳ Operador @artigo-seo-geo: Escrevendo novo artigo de tração orgânica...");
  const promptArtigo = `Nicho: "${slug.replace(/-/g, " ")}".
Escreva um artigo de blog altamente aprofundado (1.000 palavras) respondendo a uma dúvida real e frequente de busca desse público.
Inclua:
- Título H1 magnético otimizado para SEO
- Introdução direta sem enrolação
- 3 subtópicos H2 práticos com passos
- 2 blocos de banner/CTA destacados apontando para a raiz "/" convidando o leitor a conhecer o guia completo
- FAQ com 3 perguntas comuns
Responda com HTML semântico com Tailwind pronto para salvar.`;

  const artigoHtml = await callLLM(
    "Você é o Operador de Tração SEO/GEO especialista em rankeamento no Google e motores de IA.",
    promptArtigo
  );

  const cleanArtigo = artigoHtml.replace(/```html|```/g, "").trim();
  const artigoSlug = `guia-pratico-${Date.now().toString().slice(-4)}`;
  const artigoPath = join(artigosDir, `${artigoSlug}.html`);
  writeFileSync(artigoPath, cleanArtigo, "utf-8");
  console.log(`  ✅ Salvo: artigos/${artigoSlug}.html`);

  // Sitemap.xml
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://${slug}.rogeriomaciel.com.br/</loc><priority>1.0</priority></url>
  <url><loc>https://${slug}.rogeriomaciel.com.br/artigos/${artigoSlug}.html</loc><priority>0.8</priority></url>
</urlset>`;
  writeFileSync(join(outDir, "sitemap.xml"), sitemap, "utf-8");
  console.log("  ✅ Salvo: sitemap.xml");

  // llms.txt (GEO para Perplexity / ChatGPT)
  const llms = `# ${slug.toUpperCase()}
> Guia completo e recursos práticos para ${slug.replace(/-/g, " ")}.

- Landing Page Oficial: https://${slug}.rogeriomaciel.com.br/
- Artigo: https://${slug}.rogeriomaciel.com.br/artigos/${artigoSlug}.html
`;
  writeFileSync(join(outDir, "llms.txt"), llms, "utf-8");
  console.log("  ✅ Salvo: llms.txt (Otimização GEO)");

  console.log("\n🎉 [FASE 3 CONCLUÍDA]");
  console.log("👉 Artigo publicado e dados de SEO/GEO atualizados!\n");
}

// ==========================================
// CLI RUNNER
// ==========================================
async function main() {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      fase: { type: "string" },
      tema: { type: "string" },
      slug: { type: "string" },
      checkout: { type: "string", default: "#checkout" },
      tudo: { type: "boolean", default: false },
    },
    strict: false,
  });

  const tema = values.tema || "";
  const slug = values.slug || (tema ? slugify(tema) : "");

  if (values.tudo) {
    if (!tema) {
      console.error("❌ Especifique o tema: bun run scripts/esteira-funcionario.ts --tudo --tema \"<tema>\"");
      process.exit(1);
    }
    const outDir = join("/rogerio/core/rogeriomaciel/output", slug);
    mkdirSync(outDir, { recursive: true });
    await executarFase1(tema, outDir, slug);
    await executarFase2(slug, values.checkout);
    await executarFase3(slug);
    return;
  }

  if (values.fase === "1") {
    if (!tema) {
      console.error("❌ Especifique o tema: bun run scripts/esteira-funcionario.ts --fase 1 --tema \"<tema>\"");
      process.exit(1);
    }
    const outDir = join("/rogerio/core/rogeriomaciel/output", slug);
    mkdirSync(outDir, { recursive: true });
    await executarFase1(tema, outDir, slug);
  } else if (values.fase === "2") {
    if (!slug) {
      console.error("❌ Especifique o slug: bun run scripts/esteira-funcionario.ts --fase 2 --slug \"<slug>\" [--checkout \"<url>\"]");
      process.exit(1);
    }
    await executarFase2(slug, values.checkout);
  } else if (values.fase === "3") {
    if (!slug) {
      console.error("❌ Especifique o slug: bun run scripts/esteira-funcionario.ts --fase 3 --slug \"<slug>\"");
      process.exit(1);
    }
    await executarFase3(slug);
  } else {
    console.log(`
Uso da Esteira MeuMelhorFuncionario:
  bun run scripts/esteira-funcionario.ts --fase 1 --tema "<nicho ou tema>"
  bun run scripts/esteira-funcionario.ts --fase 2 --slug "<slug>" [--checkout "<url>"]
  bun run scripts/esteira-funcionario.ts --fase 3 --slug "<slug>"
  bun run scripts/esteira-funcionario.ts --tudo --tema "<tema>"
`);
  }
}

main().catch((err) => {
  console.error("❌ Falha na esteira:", err);
  process.exit(1);
});
