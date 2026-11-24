#!/usr/bin/env bun
/**
 * scripts/deploy-produto.ts
 * Publica qualquer produto da pasta output/<slug>/ no Cloudflare Pages sob <subdominio>.rogeriomaciel.com.br
 * 1. Cria o projeto no Cloudflare Pages se não existir
 * 2. Faz o deploy dos arquivos estáticos via Wrangler diretamente no Cloudflare Pages CDN
 * 3. Associa o subdomínio customizado (<subdominio>.rogeriomaciel.com.br) e configura o CNAME no Cloudflare DNS
 * 
 * Uso:
 *   bun run scripts/deploy-produto.ts --slug "ebook-com-desenhos-biblicos-infantis-pra-colorir" [--subdominio "colorindofeh"]
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { execSync } from "node:child_process";
import { parseArgs } from "util";

// Carregar credenciais
const envFile = "/rogerio/core/cle-memory/.env";
let CF_ACCOUNT_ID = "";
let CF_API_KEY = "";
let CF_EMAIL = "";
const CF_ZONE_ID = "7d7d7625a6a76f4cf1a6f780438c3c8d"; // rogeriomaciel.com.br

if (existsSync(envFile)) {
  const content = readFileSync(envFile, "utf-8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx !== -1) {
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim().replace(/^["'\\]+|["'\\]+$/g, "");
      if (key === "CLOUDFLARE_ACCOUNT_ID") CF_ACCOUNT_ID = val;
      if (key === "CLOUDFLARE_API_KEY") CF_API_KEY = val;
      if (key === "CLOUDFLARE_EMAIL") CF_EMAIL = val;
    }
  }
}

const { values } = parseArgs({
  args: Bun.argv.slice(2),
  options: {
    slug: { type: "string" },
    subdominio: { type: "string" },
  },
  strict: false,
});

if (!values.slug) {
  console.error("❌ Especifique o slug do produto: bun run scripts/deploy-produto.ts --slug \"<slug>\" [--subdominio \"<subdominio>\"]");
  process.exit(1);
}

const slug = values.slug;
const sub = values.subdominio || (slug.length > 20 ? slug.slice(0, 20).replace(/-+$/, "") : slug);
const DOMAIN = `${sub}.rogeriomaciel.com.br`;
const LOCAL_DIR = join("/rogerio/core/rogeriomaciel/output", slug);

if (!existsSync(LOCAL_DIR)) {
  console.error(`❌ Pasta local não encontrada: ${LOCAL_DIR}`);
  process.exit(1);
}

async function garantirProjetoPages(projectName: string): Promise<void> {
  console.log(`☁️ Garantindo projeto '${projectName}' no Cloudflare Pages...`);
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/pages/projects`, {
    method: "POST",
    headers: {
      "X-Auth-Email": CF_EMAIL,
      "X-Auth-Key": CF_API_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: projectName,
      production_branch: "main"
    })
  });
  const data: any = await res.json();
  if (data.success) {
    console.log(`  ✓ Projeto '${projectName}' criado no Cloudflare Pages!`);
  } else if (data.errors?.[0]?.code === 8000009) {
    console.log(`  ✓ Projeto '${projectName}' já existe no Cloudflare Pages.`);
  } else {
    console.log(`  ℹ️ Resposta da API:`, data.errors?.[0]?.message || "OK");
  }
}

async function vincularDominioCustomizado(projectName: string, domainName: string): Promise<void> {
  console.log(`🌐 Vinculando subdomínio https://${domainName} no Cloudflare Pages...`);
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/pages/projects/${projectName}/domains`, {
    method: "POST",
    headers: {
      "X-Auth-Email": CF_EMAIL,
      "X-Auth-Key": CF_API_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: domainName
    })
  });
  const data: any = await res.json();
  if (data.success) {
    console.log(`  ✓ Subdomínio ${domainName} vinculado com sucesso!`);
  }

  // Garantir DNS CNAME
  console.log(`📡 Configurando CNAME DNS no Cloudflare: ${sub} -> ${projectName}.pages.dev ...`);
  const listUrl = `https://api.cloudflare.com/client/v4/zones/${CF_ZONE_ID}/dns_records?name=${domainName}`;
  const listRes = await fetch(listUrl, {
    headers: { "X-Auth-Email": CF_EMAIL, "X-Auth-Key": CF_API_KEY }
  });
  const listData: any = await listRes.json();
  const existing = listData.result?.[0];

  if (existing) {
    if (existing.type !== "CNAME" || existing.content !== `${projectName}.pages.dev`) {
      await fetch(`https://api.cloudflare.com/client/v4/zones/${CF_ZONE_ID}/dns_records/${existing.id}`, {
        method: "PUT",
        headers: { "X-Auth-Email": CF_EMAIL, "X-Auth-Key": CF_API_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "CNAME",
          name: sub,
          content: `${projectName}.pages.dev`,
          ttl: 1,
          proxied: true
        })
      });
      console.log(`  ✓ Registro DNS atualizado para CNAME ${projectName}.pages.dev (Proxied).`);
    } else {
      console.log(`  ✓ Registro DNS CNAME já está correto e com proxy ativo.`);
    }
  } else {
    await fetch(`https://api.cloudflare.com/client/v4/zones/${CF_ZONE_ID}/dns_records`, {
      method: "POST",
      headers: { "X-Auth-Email": CF_EMAIL, "X-Auth-Key": CF_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "CNAME",
        name: sub,
        content: `${projectName}.pages.dev`,
        ttl: 1,
        proxied: true
      })
    });
    console.log(`  ✓ Novo CNAME criado com sucesso.`);
  }
}

async function main() {
  console.log("==========================================================");
  console.log(`🚀 PUBLICADOR CLOUDFLARE PAGES OFICIAL`);
  console.log(`📌 Produto: ${slug}`);
  console.log(`🌐 Destino: https://${DOMAIN} (e https://${sub}.pages.dev)`);
  console.log(`📁 Origem: ${LOCAL_DIR}`);
  console.log("==========================================================\n");

  // 1. Garantir projeto Pages
  await garantirProjetoPages(sub);

  // 2. Upload via Wrangler
  console.log(`📦 Enviando arquivos para a Edge Global do Cloudflare Pages...`);
  const wranglerCmd = `CLOUDFLARE_ACCOUNT_ID="${CF_ACCOUNT_ID}" CLOUDFLARE_API_KEY="${CF_API_KEY}" CLOUDFLARE_EMAIL="${CF_EMAIL}" bunx wrangler pages deploy "${LOCAL_DIR}" --project-name "${sub}" --commit-dirty=true`;
  execSync(wranglerCmd, { stdio: "inherit" });

  // 3. Vincular domínio e DNS
  await vincularDominioCustomizado(sub, DOMAIN);

  console.log("\n==========================================================");
  console.log(`🎉 PRODUTO 100% NO AR NO CLOUDFLARE PAGES!`);
  console.log(`🌐 URL Oficial: https://${DOMAIN}`);
  console.log(`⚡ URL Pages Edge: https://${sub}.pages.dev`);
  console.log(`📖 E-book diagramado: https://${DOMAIN}/03-ebook`);
  console.log(`📊 Matriz CSV: https://${DOMAIN}/matriz-dores.csv`);
  console.log(`🌱 Artigos do Blog: https://${DOMAIN}/artigos/`);
  console.log("==========================================================");
}

main().catch((err) => {
  console.error("❌ Falha no deploy:", err);
  process.exit(1);
});
