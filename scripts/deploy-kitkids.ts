#!/usr/bin/env bun
/**
 * Publicador Automático do Site kitkids.rogeriomaciel.com.br
 * Compila a Landing Page, os Ativos e Publica na VPS via Nginx + Cloudflare SSL
 */

import { existsSync, mkdirSync, writeFileSync, readFileSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { spawn } from "node:child_process";

const VPS_IP = "50.19.157.121";
const VPS_USER = "rogeriomaciel";
const VPS_PASS = "Clemilda@150707";
const DOMAIN = "kitkids.rogeriomaciel.com.br";
const REMOTE_DIR = `/home/rogeriomaciel/kitkids`;

async function runVps(cmd: string): Promise<string> {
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

async function uploadDirectory(localDir: string, remoteDir: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const tarCmd = `tar -czf - -C "${localDir}" . | sshpass -p "${VPS_PASS}" ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null "${VPS_USER}@${VPS_IP}" "tar -xzf - -C '${remoteDir}'"`;
    
    const proc = spawn("bash", ["-c", tarCmd]);

    let stderr = "";
    proc.stderr.on("data", (d) => (stderr += d.toString()));

    proc.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Upload Error (code ${code}): ${stderr}`));
    });
  });
}

async function main() {
  console.log(`🚀 Iniciando publicação em https://${DOMAIN} ...\n`);

  const outDir = join("/rogerio/core/rogeriomaciel/output/kitkids-deploy");
  mkdirSync(outDir, { recursive: true });

  const sourceDir = "/rogerio/core/rogeriomaciel/output/ebook-com-desenhos-cristaos-infantil-para-imprimir-e-colorir-para-levar-ao-culto";

  // 1. Copiar E-book diagramado, matriz e relatórios
  copyFileSync(join(sourceDir, "ebook-diagramado.html"), join(outDir, "ebook.html"));
  copyFileSync(join(sourceDir, "matriz-dores.csv"), join(outDir, "matriz-dores.csv"));
  copyFileSync(join(sourceDir, "01-pesquisa-voc.md"), join(outDir, "pesquisa-voc.md"));
  copyFileSync(join(sourceDir, "02-blueprint-oferta.md"), join(outDir, "blueprint-oferta.md"));

  // 2. Criar a Landing Page Oficial responsiva e de alta conversão
  const landingHtml = `<!DOCTYPE html>
<html lang="pt-BR" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pequeno Adorador — Desenhos Bíblicos para Colorir no Culto</title>
  <meta name="description" content="Descubra como o Método Foco Reverente 3C™ transforma a inquietação infantil em até 90 minutos de atenção silenciosa na igreja sem precisar de celular.">
  
  <!-- Favicon & Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,400&display=swap" rel="stylesheet">
  
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'sans-serif'],
            serif: ['"Playfair Display"', 'serif'],
          },
          colors: {
            brand: {
              50: '#eff6ff',
              100: '#dbeafe',
              500: '#3b82f6',
              600: '#2563eb',
              700: '#1d4ed8',
              800: '#1e40af',
              900: '#1e3a8a',
            },
            amber: {
              400: '#fbbf24',
              500: '#f59e0b',
              600: '#d97706',
            }
          }
        }
      }
    }
  </script>
  <style>
    .gradient-hero {
      background: radial-gradient(120% 120% at 50% 0%, #1e3a8a 0%, #0f172a 100%);
    }
  </style>
</head>
<body class="bg-slate-50 text-slate-800 antialiased font-sans">

  <!-- NAVBAR -->
  <nav class="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="text-2xl">🕊️</span>
        <span class="font-bold text-lg tracking-tight text-white">Pequeno Adorador</span>
      </div>
      <div class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
        <a href="#dores" class="hover:text-white transition">O Desafio</a>
        <a href="#metodo" class="hover:text-white transition">O Método 3C</a>
        <a href="#colecao" class="hover:text-white transition">O Que Vem no Kit</a>
        <a href="#bonus" class="hover:text-white transition">Bônus</a>
        <a href="#faq" class="hover:text-white transition">Dúvidas</a>
      </div>
      <a href="#oferta" class="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 rounded-full text-sm transition shadow-lg shadow-amber-500/20">
        Garantir Acesso
      </a>
    </div>
  </nav>

  <!-- HERO SECTION -->
  <header class="gradient-hero text-white pt-16 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
    <div class="max-w-4xl mx-auto relative z-10">
      <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs sm:text-sm font-semibold mb-6">
        <span>✨</span> Para pais cristãos que sonham com um culto em paz neste domingo
      </span>
      <h1 class="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
        Como Cultuar com a Alma em Paz e Ver Seu Filho Reverente <span class="text-amber-400">— Sem Dar o Celular</span>
      </h1>
      <p class="text-slate-300 text-base sm:text-xl font-normal max-w-2xl mx-auto mb-10 leading-relaxed">
        Descubra como o <strong class="text-white">Método Foco Reverente 3C™</strong> transforma a inquietação infantil em até <strong class="text-amber-400">90 minutos de atenção silenciosa</strong> no banco da igreja através de mais de 150 atividades bíblicas inteligentes.
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a href="#oferta" class="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-8 py-4 rounded-xl text-lg shadow-xl shadow-amber-500/25 transition transform hover:-translate-y-0.5">
          Quero Meu Culto em Paz Agora
        </a>
        <a href="ebook.html" target="_blank" class="w-full sm:w-auto bg-slate-800/80 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl text-base border border-slate-700 transition flex items-center justify-center gap-2">
          <span>📖</span> Ver Prévia do E-book
        </a>
      </div>

      <div class="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-400">
        <div class="flex items-center gap-1.5">
          <span class="text-emerald-400 font-bold">✓</span> Acesso Imediato em PDF
        </div>
        <div class="flex items-center gap-1.5">
          <span class="text-emerald-400 font-bold">✓</span> Imprima em Casa por Centavos
        </div>
        <div class="flex items-center gap-1.5">
          <span class="text-emerald-400 font-bold">✓</span> Traço Anti-Desperdício de Tinta
        </div>
        <div class="flex items-center gap-1.5">
          <span class="text-emerald-400 font-bold">✓</span> Garantia Blindada de 7 Dias
        </div>
      </div>
    </div>
  </header>

  <!-- DORES / IDENTIFICACAO -->
  <section id="dores" class="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
    <div class="text-center max-w-3xl mx-auto mb-16">
      <span class="text-brand-600 font-bold text-sm uppercase tracking-wider">Identificação Real</span>
      <h2 class="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4">
        O culto de domingo virou uma batalha silenciosa entre você e o relógio?
      </h2>
      <p class="text-slate-600 text-base sm:text-lg">
        Toda mãe e pai cristão conhece o frio na espinha quando o pastor abre a Bíblia para pregar:
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
        <div class="text-3xl mb-3">😨</div>
        <h3 class="font-bold text-lg text-slate-900 mb-2">O pavor do julgamento no banco</h3>
        <p class="text-slate-600 text-sm leading-relaxed">
          A cada chorinho alto ou sapato batendo no chão, você sente os olhares de desaprovação das irmãs ao redor julgando a sua criação. A vergonha faz você querer sumir.
        </p>
      </div>

      <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
        <div class="text-3xl mb-3">📱</div>
        <h3 class="font-bold text-lg text-slate-900 mb-2">A culpa dolorosa de entregar a tela</h3>
        <p class="text-slate-600 text-sm leading-relaxed">
          Para evitar um escândalo no meio do sermão, você entrega o celular. Mas a luz da tela no templo dói no peito: <em>"não era isso que eu queria ensinar para o meu filho na Casa de Deus"</em>.
        </p>
      </div>

      <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
        <div class="text-3xl mb-3">🤹</div>
        <h3 class="font-bold text-lg text-slate-900 mb-2">O fracasso dos rascunhos comuns</h3>
        <p class="text-slate-600 text-sm leading-relaxed">
          Você já tentou levar papel de rascunho ou brinquedinhos. Em 5 minutos a criança enjoa, rasga o papel, joga tudo no chão e volta a puxar sua roupa pedindo para ir embora.
        </p>
      </div>

      <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
        <div class="text-3xl mb-3">🥀</div>
        <h3 class="font-bold text-lg text-slate-900 mb-2">A exaustão de sair de mãos vazias</h3>
        <p class="text-slate-600 text-sm leading-relaxed">
          Você vai ao culto para ser renovada pelo Espírito Santo, mas volta para casa com os braços doendo e a alma esgotada, sem ter conseguido ouvir uma palavra inteira da pregação.
        </p>
      </div>
    </div>
  </section>

  <!-- O METODO 3C -->
  <section id="metodo" class="bg-slate-900 text-white py-20 px-4 sm:px-6 lg:px-8">
    <div class="max-w-5xl mx-auto">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <span class="text-amber-400 font-bold text-sm uppercase tracking-wider">O Mecanismo Único</span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold mt-2 mb-4">
          Conheça o Método Foco Reverente 3C™
        </h2>
        <p class="text-slate-300 text-base sm:text-lg">
          O motivo de folhas avulsas falharem é que elas competem com a igreja. O Método 3C integra a criança ao ambiente sagrado em 3 camadas:
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="bg-slate-800/80 p-8 rounded-2xl border border-slate-700">
          <div class="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xl mb-4">1C</div>
          <h3 class="font-bold text-xl text-white mb-2">Compreensão</h3>
          <p class="text-slate-300 text-sm leading-relaxed">
            <strong>Traçado Guiado de Baixa Frustração:</strong> Contornos reforçados e cenas narrativas completas da Bíblia que capturam a imaginação da criança desde o primeiro olhar, sem fazê-la desistir.
          </p>
        </div>

        <div class="bg-slate-800/80 p-8 rounded-2xl border border-slate-700">
          <div class="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xl mb-4">2C</div>
          <h3 class="font-bold text-xl text-white mb-2">Coloração</h3>
          <p class="text-slate-300 text-sm leading-relaxed">
            <strong>Desafio de Atenção Sustentada:</strong> Microdetalhes propositais ("ache as 3 ovelhas", "encontre os 5 pães") que exigem foco visual contínuo por até 90 minutos ininterruptos.
          </p>
        </div>

        <div class="bg-slate-800/80 p-8 rounded-2xl border border-slate-700">
          <div class="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xl mb-4">3C</div>
          <h3 class="font-bold text-xl text-white mb-2">Conexão</h3>
          <p class="text-slate-300 text-sm leading-relaxed">
            <strong>Ancoragem Espiritual:</strong> A criança sente que tem a sua própria "Bíblia Ilustrada de Trabalho", associando a Casa de Deus a um momento de alegria e pertencimento santo.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- O QUE VEM NO KIT -->
  <section id="colecao" class="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
    <div class="text-center max-w-3xl mx-auto mb-16">
      <span class="text-brand-600 font-bold text-sm uppercase tracking-wider">A Coleção Completa</span>
      <h2 class="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4">
        O Grande Livro do Pequeno Adorador
      </h2>
      <p class="text-slate-600 text-base sm:text-lg">
        Mais de 150 páginas organizadas cronologicamente do Gênesis ao Apocalipse.
      </p>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-center">
      <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div class="text-3xl mb-2">🌿</div>
        <div class="font-bold text-sm text-slate-900">A Criação</div>
        <div class="text-xs text-slate-500">Gênesis</div>
      </div>
      <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div class="text-3xl mb-2">🚢</div>
        <div class="font-bold text-sm text-slate-900">Arca de Noé</div>
        <div class="text-xs text-slate-500">Aliança</div>
      </div>
      <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div class="text-3xl mb-2">⚔️</div>
        <div class="font-bold text-sm text-slate-900">Davi e Golias</div>
        <div class="text-xs text-slate-500">Coragem</div>
      </div>
      <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div class="text-3xl mb-2">🦁</div>
        <div class="font-bold text-sm text-slate-900">Daniel e os Leões</div>
        <div class="text-xs text-slate-500">Fidelidade</div>
      </div>
      <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div class="text-3xl mb-2">✨</div>
        <div class="font-bold text-sm text-slate-900">Milagres de Jesus</div>
        <div class="text-xs text-slate-500">Evangelhos</div>
      </div>
      <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div class="text-3xl mb-2">👑</div>
        <div class="font-bold text-sm text-slate-900">A Ressurreição</div>
        <div class="text-xs text-slate-500">Vitória</div>
      </div>
    </div>
  </section>

  <!-- BONUS STACK -->
  <section id="bonus" class="bg-blue-50/50 py-20 px-4 sm:px-6 lg:px-8 border-y border-blue-100">
    <div class="max-w-5xl mx-auto">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <span class="text-brand-600 font-bold text-sm uppercase tracking-wider">Presentes Exclusivos</span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4">
          Stack de 4 Bônus Estratégicos Inclusos
        </h2>
        <p class="text-slate-600 text-base sm:text-lg">
          Tudo o que você precisa para garantir que o culto deste domingo seja uma bênção do começo ao fim:
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm flex gap-4">
          <div class="text-3xl">🚗</div>
          <div>
            <h3 class="font-bold text-slate-900 text-base mb-1">Bônus #1: Guia do Trajeto Sagrado</h3>
            <p class="text-slate-600 text-sm">O roteiro de conversa de 5 minutos no carro que prepara o coração da criança antes de pisar na igreja.</p>
          </div>
        </div>

        <div class="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm flex gap-4">
          <div class="text-3xl">🔎</div>
          <div>
            <h3 class="font-bold text-slate-900 text-base mb-1">Bônus #2: Caça-Palavras do Sermão</h3>
            <p class="text-slate-600 text-sm">Fichas de detetive bíblico para crianças de 7+ anos anotarem palavras-chave da pregação.</p>
          </div>
        </div>

        <div class="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm flex gap-4">
          <div class="text-3xl">🙏</div>
          <div>
            <h3 class="font-bold text-slate-900 text-base mb-1">Bônus #3: Diário da Gratidão Infantil</h3>
            <p class="text-slate-600 text-sm">Atividades de reflexão para fazer em família no almoço de domingo após o culto.</p>
          </div>
        </div>

        <div class="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm flex gap-4">
          <div class="text-3xl">🎨</div>
          <div>
            <h3 class="font-bold text-slate-900 text-base mb-1">Bônus #4: Certificado Oficial Pequeno Adorador</h3>
            <p class="text-slate-600 text-sm">Certificado de honra ao mérito para imprimir e celebrar cada mês de fidelidade e culto em paz.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- OFERTA SECTION -->
  <section id="oferta" class="py-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto text-center">
    <div class="bg-white rounded-3xl p-8 sm:p-12 border-2 border-amber-400 shadow-2xl relative">
      <span class="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider py-1.5 px-4 rounded-full shadow">
        Condição Especial de Lançamento
      </span>

      <h2 class="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
        Garanta o Seu Pacote Completo
      </h2>
      <p class="text-slate-600 text-base mb-8">
        Mais de 150 páginas de atividades bíblicas + 4 Bônus Estratégicos com acesso imediato em PDF.
      </p>

      <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 mb-8 max-w-md mx-auto">
        <div class="text-slate-400 line-through text-lg">De R$ 97,00</div>
        <div class="text-slate-900 font-extrabold text-4xl sm:text-5xl mt-1 mb-2">
          R$ 29<span class="text-2xl font-bold">,90</span>
        </div>
        <div class="text-emerald-600 font-semibold text-sm">ou 3x de R$ 10,60 sem juros</div>
        <p class="text-xs text-slate-500 mt-3">Pagamento único • Acesso vitalício com atualizações</p>
      </div>

      <a href="https://wa.me/556296232227?text=Olá%20Rogério,%20quero%20adquirir%20o%20Kit%20do%20Pequeno%20Adorador%20para%20o%20culto" target="_blank" class="block w-full max-w-md mx-auto bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-4 px-8 rounded-xl text-lg shadow-xl shadow-emerald-600/25 transition transform hover:-translate-y-0.5">
        👉 Quero Garantir pelo WhatsApp
      </a>

      <!-- GARANTIA -->
      <div id="garantia" class="mt-8 pt-8 border-t border-slate-200 flex items-center justify-center gap-4 text-left max-w-md mx-auto">
        <span class="text-4xl">🛡️</span>
        <div class="text-xs sm:text-sm text-slate-600">
          <strong class="text-slate-900">Garantia Incondicional de 7 Dias:</strong> Imprima, leve no próximo culto. Se seu filho não ficar entretido e seu culto não for em paz, devolvemos 100% do seu dinheiro.
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section id="faq" class="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
    <div class="text-center mb-12">
      <h2 class="font-serif text-3xl font-bold text-slate-900">Perguntas Frequentes</h2>
    </div>

    <div class="space-y-4">
      <details class="bg-white p-6 rounded-xl border border-slate-200 cursor-pointer">
        <summary class="font-bold text-slate-900">Como recebo o material?</summary>
        <p class="text-slate-600 text-sm mt-3 leading-relaxed">O acesso é imediato após a confirmação. Você recebe os arquivos em formato PDF de alta resolução no seu e-mail e WhatsApp para baixar quando quiser.</p>
      </details>

      <details class="bg-white p-6 rounded-xl border border-slate-200 cursor-pointer">
        <summary class="font-bold text-slate-900">E se eu não tiver impressora em casa?</summary>
        <p class="text-slate-600 text-sm mt-3 leading-relaxed">Você pode imprimir na gráfica rápida do seu bairro ou na papelaria por centavos. O arquivo é leve e você pode imprimir apenas 3 a 5 folhas por domingo.</p>
      </details>

      <details class="bg-white p-6 rounded-xl border border-slate-200 cursor-pointer">
        <summary class="font-bold text-slate-900">Gasta muita tinta da impressora?</summary>
        <p class="text-slate-600 text-sm mt-3 leading-relaxed">Não! Todos os desenhos foram diagramados com o nosso traço especial inteligente antidesperdício, projetado para gastar o mínimo de toner ou cartucho possível.</p>
      </details>

      <details class="bg-white p-6 rounded-xl border border-slate-200 cursor-pointer">
        <summary class="font-bold text-slate-900">Para qual faixa etária é recomendado?</summary>
        <p class="text-slate-600 text-sm mt-3 leading-relaxed">Ideal para crianças de 2 a 10 anos. Para os menores, os traços são amplos e fáceis de colorir. Para os maiores de 7 anos, incluímos atividades de caça-palavras e desafios de observação.</p>
      </details>
    </div>
  </section>

  <!-- FOOTER -->
  <footer class="bg-slate-950 text-slate-400 py-12 px-4 border-t border-slate-800 text-center text-xs">
    <div class="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-2 text-white font-bold text-sm">
        <span>🕊️</span> Kit Pequeno Adorador
      </div>
      <div>
        © 2026 kitkids.rogeriomaciel.com.br • Todos os direitos reservados.
      </div>
      <div class="flex gap-4">
        <a href="ebook.html" target="_blank" class="hover:text-white">Prévia do E-book</a>
        <a href="blueprint-oferta.md" target="_blank" class="hover:text-white">Blueprint</a>
        <a href="matriz-dores.csv" target="_blank" class="hover:text-white">Matriz VoC</a>
      </div>
    </div>
  </footer>

  <!-- WHATSAPP FLOAT -->
  <a href="https://wa.me/556296232227?text=Olá%20Rogério,%20estou%20no%20site%20kitkids.rogeriomaciel.com.br%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20material" target="_blank" class="fixed bottom-6 right-6 bg-emerald-500 hover:bg-emerald-400 text-white p-4 rounded-full shadow-2xl transition transform hover:scale-110 z-50 flex items-center justify-center">
    <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
  </a>

</body>
</html>`;

  writeFileSync(join(outDir, "index.html"), landingHtml, "utf-8");
  console.log("  ✓ Landing Page One Page compilada com sucesso.");

  // 3. Garantir diretório na VPS
  console.log(`\n📂 Preparando diretório ${REMOTE_DIR} na VPS...`);
  await runVps(`mkdir -p ${REMOTE_DIR}`);
  console.log("  ✓ Diretório pronto.");

  // 4. Enviar arquivos via Tar Stream
  console.log(`\n📤 Enviando arquivos para ${VPS_IP}:${REMOTE_DIR} ...`);
  await uploadDirectory(outDir, REMOTE_DIR);
  console.log("  ✓ Arquivos transferidos com sucesso.");

  // 5. Configurar Nginx
  console.log("\n⚙️ Configurando Nginx para", DOMAIN, "...");
  const nginxConf = `server {
    listen 80;
    listen 443 ssl http2;
    server_name ${DOMAIN};
    
    ssl_certificate /etc/ssl/certs/rogeriomaciel.crt;
    ssl_certificate_key /etc/ssl/private/rogeriomaciel.key;

    root ${REMOTE_DIR};
    index index.html;
    charset utf-8;

    # --- PROTECAO: APENAS CLOUDFLARE ---
    allow 173.245.48.0/20;
    allow 103.21.244.0/22;
    allow 103.22.200.0/22;
    allow 103.31.4.0/22;
    allow 141.101.64.0/18;
    allow 108.162.192.0/18;
    allow 190.93.240.0/20;
    allow 188.114.96.0/20;
    allow 197.234.240.0/22;
    allow 198.41.128.0/17;
    allow 162.158.0.0/15;
    allow 104.16.0.0/13;
    allow 104.24.0.0/14;
    allow 172.64.0.0/13;
    allow 131.0.72.0/22;
    allow 2400:cb00::/32;
    allow 2606:4700::/32;
    allow 2803:f800::/32;
    allow 2405:b500::/32;
    allow 2405:8100::/32;
    allow 2a06:98c0::/29;
    allow 2c0f:f248::/32;
    deny all;
    # -----------------------------------

    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied any;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml application/javascript application/json image/svg+xml;

    location / {
        try_files $uri $uri/ $uri/index.html /index.html;
    }

    location ~* \\.html$ {
        expires -1;
        add_header Cache-Control "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0";
    }
}`;

  const writeConfCmd = `echo '${VPS_PASS}' | sudo -S bash -c "cat << 'EOF' > /etc/nginx/sites-available/${DOMAIN}
${nginxConf}
EOF
ln -sf /etc/nginx/sites-available/${DOMAIN} /etc/nginx/sites-enabled/${DOMAIN}
nginx -t && systemctl reload nginx"`;

  await runVps(writeConfCmd);
  console.log("  ✓ Nginx configurado e recarregado com sucesso!");

  console.log("\n==========================================================");
  console.log(`🎉 SITE PUBLICADO COM SUCESSO!`);
  console.log(`🌐 Acesse agora: https://${DOMAIN}`);
  console.log(`📖 E-book online: https://${DOMAIN}/ebook.html`);
  console.log(`📊 Matriz CSV: https://${DOMAIN}/matriz-dores.csv`);
  console.log("==========================================================");
}

main().catch((err) => {
  console.error("❌ Falha no deploy:", err);
  process.exit(1);
});
