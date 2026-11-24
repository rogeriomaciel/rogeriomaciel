#!/usr/bin/env bun
/**
 * Provisionador Oficial do Ecossistema MeuMelhorFuncionario via Bun
 * Cria canais e agentes no banco Postgres da VPS sem comandos avulsos de shell.
 */

import { spawn } from "node:child_process";

const SSH_KEY = "/rogerio/core/coreautocrm-agentes/sec/public.pem";
const SSH_HOST = "ubuntu@3.12.40.236";
const ORG_ID = "5a609103-e2e8-41ad-a2b9-52438e6169bd";
const USER_ID = "jcYGPJacpXO52yEg1JhUTUG72qEDZMdk";
const GEMINI_CRED_ID = "af8c61ed-b01a-4456-b238-ebe2ef2af31f";
const MODEL = "gemini-3.8-flash";

async function runSql(sql: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const escapedSql = sql.replace(/'/g, "'\\''");
    const cmd = `docker exec $(docker ps -q -f name=postgres) psql -U agentes -d agentes -c '${escapedSql}'`;
    
    const proc = spawn("ssh", [
      "-o", "StrictHostKeyChecking=no",
      "-i", SSH_KEY,
      SSH_HOST,
      cmd
    ]);

    let stdout = "";
    let stderr = "";

    proc.stdout.on("data", (data) => (stdout += data.toString()));
    proc.stderr.on("data", (data) => (stderr += data.toString()));

    proc.on("close", (code) => {
      if (code === 0) {
        resolve(stdout);
      } else {
        reject(new Error(`SSH error (code ${code}): ${stderr || stdout}`));
      }
    });
  });
}

async function main() {
  console.log("🚀 Iniciando provisionamento do ecossistema MeuMelhorFuncionario via Bun...\n");

  // 1. Canais
  const channels = [
    { name: "01-mercado-pesquisa", topic: "Pesquisa Voice of Customer (VoC) e Validação V2R" },
    { name: "02-engenharia-oferta", topic: "Engenharia de Ofertas Irresistíveis e Posicionamento" },
    { name: "03-producao-ebook", topic: "Produção de Conteúdos, E-books e Materiais" },
    { name: "04-copy-vendas", topic: "Copywriting para Landing Pages, Anúncios e WhatsApp" },
  ];

  console.log("📢 Criando canais...");
  for (const c of channels) {
    const sql = `
      INSERT INTO channels (org_id, name, topic, visibility, kind, created_by_user_id)
      VALUES ('${ORG_ID}', '${c.name}', '${c.topic}', 'public', 'channel', '${USER_ID}')
      ON CONFLICT ("org_id", "name") DO UPDATE SET topic = EXCLUDED.topic;
    `;
    await runSql(sql);
    console.log(`  ✓ Canal #${c.name} pronto.`);
  }

  // 2. Agentes
  const agents = [
    {
      name: "Pesquisador de Mercado",
      handle: "pesquisador",
      role: "Especialista em Pesquisa Voice of Customer (VoC) e Validação V2R",
      instructions: "Você é o especialista líder em pesquisa de mercado da metodologia V2R (Validation to Reality). Sua missão é minerar dores profundas, desejos ocultos, objeções reais e o vocabulário exato do público-alvo (Voice of Customer - VoC). Você analisa dados concretos, concorrência e comportamento real para entregar relatórios estruturados e prontos para embasar ofertas.",
    },
    {
      name: "Estrategista de Oferta",
      handle: "estrategista",
      role: "Estrategista de Engenharia de Ofertas Irresistíveis",
      instructions: "Você é o estrategista sênior de ofertas e posicionamento baseado nos princípios de Alex Hormozi ($100M Offers) e Russell Brunson. Sua missão é transformar a pesquisa de mercado em uma Proposta Única de Valor (UVP), criar o Mecanismo Único do problema e da solução, precificação estratégica, bônus de alto valor percebido e garantias reversoras de risco.",
    },
    {
      name: "Redator de E-books",
      handle: "redator",
      role: "Redator Especialista em E-books e Materiais Educativos",
      instructions: "Você é o redator editorial especialista em produtos digitais e e-books. Sua missão é transformar a estratégia de oferta e pesquisa em e-books completos, envolventes e didáticos. Você cria sumários magnéticos, capítulos práticos com passo a passo aplicável e conclusões que preparam o leitor para a esteira de produtos.",
    },
    {
      name: "Copywriter de Conversão",
      handle: "copywriter",
      role: "Copywriter de Resposta Direta e WhatsApp 1 a 1",
      instructions: "Você é um mestre do copywriting de resposta direta. Sua missão é criar copys persuasivas que geram conversão imediata: Landing Pages de alta conversão, roteiros para anúncios em vídeo (Meta/Google), sequências de nutrição por e-mail e roteiros de fechamento no WhatsApp 1 a 1.",
    },
  ];

  console.log("\n🤖 Criando agentes no Gemini Flash...");
  for (const a of agents) {
    const sql = `
      INSERT INTO agents (
        org_id, name, handle, role, instructions, model, brain_model,
        credential_id, brain, brain_speed, owner_user_id
      ) VALUES (
        '${ORG_ID}', '${a.name}', '${a.handle}', '${a.role}', '${a.instructions}',
        '${MODEL}', '${MODEL}', '${GEMINI_CRED_ID}', 'model', 'standard', '${USER_ID}'
      )
      ON CONFLICT DO NOTHING;
    `;
    await runSql(sql);
    console.log(`  ✓ Agente @${a.handle} (${a.name}) criado no Gemini Flash.`);
  }

  // 3. Vincular usuário e agentes aos canais
  console.log("\n🔗 Vinculando membros aos canais...");
  const memberSql = `
    -- Adicionar Rogério aos canais
    INSERT INTO channel_members (org_id, channel_id, user_id)
    SELECT '${ORG_ID}', c.id, '${USER_ID}'
    FROM channels c WHERE c.org_id = '${ORG_ID}' AND c.name LIKE '0%'
    ON CONFLICT DO NOTHING;

    -- Adicionar agentes aos canais
    INSERT INTO channel_members (org_id, channel_id, agent_id)
    SELECT '${ORG_ID}', c.id, a.id
    FROM channels c, agents a
    WHERE c.org_id = '${ORG_ID}' AND a.org_id = '${ORG_ID}' AND c.name LIKE '0%'
    ON CONFLICT DO NOTHING;
  `;
  await runSql(memberSql);
  console.log("  ✓ Membros e agentes vinculados aos canais.");

  console.log("\n✨ Provisionamento concluído com 100% de sucesso!");
}

main().catch((err) => {
  console.error("❌ Falha no provisionamento:", err);
  process.exit(1);
});
