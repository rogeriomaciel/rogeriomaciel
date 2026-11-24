#!/usr/bin/env bun
/**
 * Construtor do E-book Completo Diagramado e Ilustrado
 * Gera um e-book editorial com capa, sumário, método, capítulos,
 * ilustrações bíblicas prontas para imprimir e colorir, e botão de impressão/PDF.
 */

import { writeFileSync } from "node:fs";

const ebookHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Culto em Paz: O Guia do Pequeno Adorador</title>
  
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,400&display=swap" rel="stylesheet">
  
  <style>
    :root {
      --primary: #1e3a8a;
      --primary-dark: #0f172a;
      --accent: #d97706;
      --accent-light: #fef3c7;
      --text: #1e293b;
      --text-muted: #64748b;
      --border: #e2e8f0;
      --bg: #f8fafc;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.7;
      font-size: 16px;
      padding: 0;
    }

    .container {
      max-width: 820px;
      margin: 0 auto;
      padding: 32px 20px 80px;
    }

    /* BARRA FIXA SUPERIOR COM BOTAO DE IMPRIMIR */
    .top-bar {
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(15, 23, 42, 0.95);
      backdrop-filter: blur(8px);
      padding: 12px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: #fff;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .top-bar .title {
      font-size: 14px;
      font-weight: 700;
      color: #f8fafc;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn-print {
      background: #d97706;
      color: #0f172a;
      border: none;
      padding: 8px 18px;
      border-radius: 999px;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      text-decoration: none;
      transition: background 0.2s;
    }
    .btn-print:hover { background: #b45309; color: #fff; }

    .btn-back {
      color: #94a3b8;
      font-size: 13px;
      text-decoration: none;
      font-weight: 600;
    }
    .btn-back:hover { color: #fff; }

    /* CAPA EDITORIAL */
    .cover {
      background: linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%);
      color: white;
      padding: 60px 40px;
      border-radius: 24px;
      text-align: center;
      margin-bottom: 48px;
      box-shadow: 0 20px 40px rgba(15, 23, 42, 0.15);
      position: relative;
    }

    .cover-badge {
      display: inline-block;
      background: rgba(251, 191, 36, 0.15);
      border: 1px solid rgba(251, 191, 36, 0.3);
      color: #fbbf24;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 1px;
      text-transform: uppercase;
      padding: 6px 16px;
      border-radius: 999px;
      margin-bottom: 24px;
    }

    .cover h1 {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 38px;
      line-height: 1.25;
      margin-bottom: 16px;
      font-weight: 700;
    }

    .cover p {
      font-size: 18px;
      color: #cbd5e1;
      max-width: 600px;
      margin: 0 auto 32px;
      font-weight: 300;
    }

    .cover-author {
      font-size: 14px;
      color: #94a3b8;
      border-top: 1px solid rgba(255,255,255,0.1);
      padding-top: 20px;
      display: flex;
      justify-content: center;
      gap: 24px;
    }

    /* ARTIGO E CONTEUDO */
    .article {
      background: white;
      border-radius: 20px;
      padding: 48px;
      border: 1px solid var(--border);
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
      margin-bottom: 40px;
    }

    h2 {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 26px;
      color: var(--primary-dark);
      margin: 40px 0 16px;
      padding-bottom: 12px;
      border-bottom: 2px solid #f1f5f9;
    }

    h3 {
      font-size: 18px;
      color: var(--primary);
      margin: 24px 0 10px;
      font-weight: 700;
    }

    p { margin-bottom: 18px; color: #334155; }

    /* BOXES DE DESTAQUE */
    .callout {
      background: #eff6ff;
      border-left: 4px solid #2563eb;
      padding: 20px;
      border-radius: 0 12px 12px 0;
      margin: 24px 0;
    }

    .callout-title {
      font-weight: 700;
      color: #1e40af;
      margin-bottom: 6px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .quote-box {
      background: #fefce8;
      border: 1px dashed #ca8a04;
      border-radius: 12px;
      padding: 20px;
      margin: 24px 0;
      font-style: italic;
      color: #713f12;
    }

    /* ILUSTRACOES DE COLORIR */
    .coloring-page {
      background: #fff;
      border: 2px dashed #94a3b8;
      border-radius: 16px;
      padding: 32px;
      margin: 36px 0;
      text-align: center;
      page-break-inside: avoid;
    }

    .coloring-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 12px;
      margin-bottom: 24px;
      font-size: 14px;
      color: #64748b;
    }

    .coloring-title {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 22px;
      color: #0f172a;
      font-weight: 700;
    }

    .coloring-canvas {
      width: 100%;
      max-width: 440px;
      height: 380px;
      margin: 0 auto 20px;
      border: 3px solid #0f172a;
      border-radius: 12px;
      background: #ffffff;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    .verse-box {
      font-size: 13px;
      color: #475569;
      background: #f8fafc;
      padding: 10px 16px;
      border-radius: 8px;
      display: inline-block;
      margin-top: 10px;
    }

    .btn-print-page {
      background: #0f172a;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      margin-top: 16px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .btn-print-page:hover { background: #1e293b; }

    /* ESTILOS DE IMPRESSAO */
    @media print {
      .top-bar, .btn-print, .btn-print-page, .btn-back { display: none !important; }
      body { background: white !important; }
      .container { max-width: 100% !important; padding: 0 !important; }
      .article { border: none !important; box-shadow: none !important; padding: 0 !important; }
      .coloring-page { page-break-after: always; border: 1px solid #000 !important; }
      .cover { page-break-after: always; color: #000 !important; background: none !important; }
      .cover h1 { color: #000 !important; }
      .cover p { color: #333 !important; }
    }
  </style>
</head>
<body>

  <!-- BARRA SUPERIOR -->
  <aside class="top-bar" aria-label="Ações do leitor">
    <a href="https://kitkids.rogeriomaciel.com.br" class="btn-back">← Voltar para o Site</a>
    <div class="title">📖 Coleção Pequeno Adorador: Edição Culto em Paz</div>
    <button onclick="window.print()" class="btn-print">🖨️ Imprimir / Salvar PDF</button>
  </aside>

  <main class="container">

    <!-- CAPA -->
    <header class="cover">
      <span class="cover-badge">Guia Oficial & Livro de Atividades</span>
      <h1>Culto em Paz com Crianças</h1>
      <p>O Guia Prático e Livro de Colorir Bíblico do Método Foco Reverente 3C™ para manter seus filhos atentos, reverentes e felizes na igreja — sem telas de celular.</p>
      <div class="cover-author">
        <span>✍️ Rogério Maciel</span>
        <span>🕊️ Ministério Família & Reino</span>
        <span>📅 Edição 2026</span>
      </div>
    </header>

    <!-- ARTIGO PRINCIPAL -->
    <article class="article">

      <h2>Capítulo 1: O Fim do Pavor no Banco de Domingo</h2>
      <p>
        Domingo de manhã ou domingo à noite. O louvor termina, a igreja inteira se senta em silêncio reverente e o pastor abre as Escrituras para iniciar a pregação. Para muitos pais, esse é exatamente o momento em que a respiração trava e o suor frio começa a escorrer na nuca.
      </p>
      <p>
        Basta um sapatinho batendo na madeira do banco, uma pergunta feita em tom alto demais ou uma crise de tédio repentina para você sentir o peso do olhar reprovador de dezenas de irmãos ao redor. A sensação imediata é de constrangimento e culpa: <em>"Parece que sou a pior mãe do mundo. Não consigo controlar meu próprio filho."</em>
      </p>

      <div class="quote-box">
        "O problema nunca foi a agitação natural da criança. O problema foi tentar mantê-la quieta com ferramentas que competem com o culto em vez de integrá-la a ele."
      </div>

      <p>
        Muitos pais tentam o caminho fácil: pegam o celular da bolsa, abrem um vídeo no YouTube ou um joguinho e entregam para a criança. A criança se cala, mas o coração do pai se parte. A luz azul brilhando no templo escuro é um lembrete doloroso de que a criança está no corpo dentro da igreja, mas com a alma em outro mundo.
      </p>

      <h2>Capítulo 2: O Método Foco Reverente 3C™</h2>
      <p>
        O <strong>Método Foco Reverente 3C™</strong> foi desenhado a partir da neurociência do aprendizado infantil aplicada à dinâmica do culto cristão. Ele não busca 'anestesiar' a criança, mas sim engajar suas mãos e imaginação em 3 pilares contínuos:
      </p>

      <div class="callout">
        <div class="callout-title">1C • Compreensão (Traçado Guiado de Baixa Frustração)</div>
        <p>Desenhos com linhas grossas e contornos delimitados que dão à criança a sensação imediata de conquista. Ela não se frustra por 'borrar' e se sente estimulada a continuar pintando página após página.</p>
      </div>

      <div class="callout">
        <div class="callout-title">2C • Coloração (Atenção Sustentada com Microdesafios)</div>
        <p>Cenas bíblicas completas com elementos para procurar: 'Onde está a ovelha perdida?', 'Ache os 5 pães do milagre'. Esse desafio visual estende a concentração por até 45 a 90 minutos contínuos sem nenhum barulho.</p>
      </div>

      <div class="callout">
        <div class="callout-title">3C • Conexão (Ancoragem Espiritual e Amor pela Igreja)</div>
        <p>A criança não vê o material como um castigo, mas sim como a 'sua Bíblia de trabalho'. Ela sente que tem uma missão tão importante quanto a do pastor que está no púlpito.</p>
      </div>

      <h2>Capítulo 3: Caderno de Desenhos Bíblicos para Colorir no Culto</h2>
      <p>
        Abaixo estão páginas ilustradas selecionadas com contornos nítidos e traço inteligente que gasta o mínimo de tinta de impressora. Você pode imprimir cada página individualmente para levar no próximo culto!
      </p>

      <!-- ATIVIDADE 1: A ARCA DE NOÉ -->
      <div class="coloring-page">
        <div class="coloring-header">
          <span>Livro de Gênesis</span>
          <span>Nível: 3 a 8 anos</span>
        </div>
        <div class="coloring-title">A Arca de Noé e o Arco-Íris da Aliança</div>
        <div class="coloring-canvas">
          <!-- SVG Ilustração Bíblica de Colorir -->
          <svg viewBox="0 0 400 320" width="100%" height="100%" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <!-- Nuvens e Arco-íris -->
            <path d="M50 80 Q90 30 150 80 T250 80 T350 80" />
            <path d="M70 70 Q110 20 170 70 T270 70 T370 70" stroke-dasharray="6 6" />
            <path d="M30 110 Q45 95 65 110 T100 110" />
            <path d="M300 100 Q320 85 340 100 T375 100" />
            <!-- A Arca -->
            <path d="M70 200 L330 200 L290 260 L110 260 Z" fill="#ffffff" />
            <!-- Casa da Arca -->
            <rect x="130" y="140" width="140" height="60" fill="#ffffff" />
            <polygon points="120,140 200,95 280,140" fill="#ffffff" />
            <!-- Janela e Pomba -->
            <rect x="185" y="155" width="30" height="30" />
            <!-- Casal de Girafas -->
            <path d="M145 140 L145 105 Q145 95 155 95 L158 105" />
            <path d="M165 140 L165 100 Q165 90 175 90 L178 100" />
            <!-- Ondas do Mar -->
            <path d="M40 270 Q70 250 100 270 T160 270 T220 270 T280 270 T340 270 T380 270" />
            <path d="M20 290 Q60 270 100 290 T180 290 T260 290 T340 290 T400 290" />
          </svg>
        </div>
        <div class="verse-box">
          📖 <em>"Porei o meu arco nas nuvens; ele será o sinal da aliança entre mim e a terra." (Gênesis 9:13)</em>
        </div>
        <br>
        <button onclick="window.print()" class="btn-print-page">🖨️ Imprimir Esta Página da Arca</button>
      </div>

      <!-- ATIVIDADE 2: DAVI E GOLIAS -->
      <div class="coloring-page">
        <div class="coloring-header">
          <span>1 Samuel 17</span>
          <span>Nível: 4 a 10 anos</span>
        </div>
        <div class="coloring-title">O Pequeno Davi e o Gigante Golias</div>
        <div class="coloring-canvas">
          <!-- SVG Ilustração Bíblica de Colorir -->
          <svg viewBox="0 0 400 320" width="100%" height="100%" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <!-- Golias (Silhueta Gigante) -->
            <rect x="250" y="50" width="70" height="90" rx="10" />
            <path d="M250 80 L220 120 L230 160" />
            <circle cx="285" cy="30" r="22" />
            <!-- Escudo de Golias -->
            <path d="M210 100 L210 180 Q210 220 240 230 Q270 220 270 180 L270 100 Z" />
            <!-- Davi (Menino com Harpa e Funda) -->
            <circle cx="90" cy="180" r="16" />
            <path d="M90 196 L90 260 L75 300" />
            <path d="M90 260 L105 300" />
            <path d="M90 215 L60 240" />
            <!-- A Funda de Davi girando -->
            <path d="M90 215 L120 200 L140 180" />
            <circle cx="145" cy="175" r="7" fill="#0f172a" />
            <!-- 5 Pedrinhas no Chão -->
            <ellipse cx="60" cy="305" rx="8" ry="4" />
            <ellipse cx="80" cy="310" rx="7" ry="4" />
            <ellipse cx="100" cy="307" rx="6" ry="4" />
            <ellipse cx="120" cy="310" rx="8" ry="4" />
            <ellipse cx="140" cy="306" rx="7" ry="4" />
          </svg>
        </div>
        <div class="verse-box">
          📖 <em>"O Senhor que me livrou das garras do leão me livrará da mão deste filisteu." (1 Samuel 17:37)</em>
        </div>
        <br>
        <button onclick="window.print()" class="btn-print-page">🖨️ Imprimir Esta Página de Davi</button>
      </div>

      <!-- ATIVIDADE 3: JESUS E AS CRIANÇAS -->
      <div class="coloring-page">
        <div class="coloring-header">
          <span>Evangelho de Marcos</span>
          <span>Nível: Todas as idades</span>
        </div>
        <div class="coloring-title">Jesus Abençoa os Pequeninos</div>
        <div class="coloring-canvas">
          <!-- SVG Ilustração Bíblica de Colorir -->
          <svg viewBox="0 0 400 320" width="100%" height="100%" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <!-- Jesus Sentado -->
            <circle cx="200" cy="80" r="22" />
            <path d="M200 102 L200 210" />
            <!-- Manto de Jesus abraçando -->
            <path d="M150 140 Q200 110 250 140 L260 240 L140 240 Z" />
            <path d="M150 140 L100 170" />
            <path d="M250 140 L300 170" />
            <!-- Criança 1 no Colo -->
            <circle cx="175" cy="160" r="14" />
            <path d="M175 174 L175 220 L160 250" />
            <!-- Criança 2 Olhando -->
            <circle cx="230" cy="165" r="13" />
            <path d="M230 178 L230 220 L240 250" />
            <!-- Corações e Bênção -->
            <path d="M195 40 Q200 30 205 40 Q210 50 200 60 Q190 50 195 40 Z" />
            <path d="M130 90 Q135 80 140 90 Q145 100 135 110 Q125 100 130 90 Z" />
            <path d="M260 90 Q265 80 270 90 Q275 100 265 110 Q255 100 260 90 Z" />
          </svg>
        </div>
        <div class="verse-box">
          📖 <em>"Deixai vir a mim as criancinhas e não as impeçais, porque das tais é o Reino de Deus." (Marcos 10:14)</em>
        </div>
        <br>
        <button onclick="window.print()" class="btn-print-page">🖨️ Imprimir Esta Página de Jesus</button>
      </div>

      <h2>Capítulo 4: O Roteiro de 5 Minutos no Carro</h2>
      <p>
        A paz no culto de domingo começa muito antes de sentar no banco. Ela é semeada no trajeto de carro para a igreja. Se você chega com pressa, brigando e reclamando que estão atrasados, a criança entra no templo com o sistema de alerta ligado no máximo.
      </p>

      <div class="callout">
        <div class="callout-title">O Checklist dos Pais Sábios:</div>
        <ol style="margin-left: 20px; margin-top: 8px;">
          <li><strong>Anúncio Positivo:</strong> Diga no carro: <em>"Hoje você tem uma missão muito especial na Casa de Deus. O pastor vai falar com os adultos e você vai trabalhar no seu Livro Sagrado."</em></li>
          <li><strong>Separação Prévia:</strong> Já deixe as 3 páginas grampeadas e o estojo com 6 lápis de cor na mão da criança antes de descer do veículo.</li>
          <li><strong>Elogio no Final:</strong> Quando o culto terminar, abra o desenho na frente de outros irmãos e diga: <em>"Olha que lindo o trabalho que ele fez hoje durante a pregação."</em> Isso gera memória de orgulho sagrado na alma da criança.</li>
        </ol>
      </div>

      <h2>Conclusão: Seu Próximo Domingo Pode Ser em Paz</h2>
      <p>
        Você não precisa passar mais nenhum domingo se sentindo humilhada, tensa ou com vergonha no banco da igreja. A infância passa rápido demais para que a Casa de Deus seja lembrada com traumas, brigas ou dependência de telas de celular.
      </p>
      <p>
        Com as ferramentas certas, seu filho vai aprender a amar o templo e você vai finalmente conseguir sentar, abrir sua Bíblia e receber o alimento que o Senhor preparou para a sua alma.
      </p>

    </article>

    <!-- FOOTER DA PAGINA -->
    <footer style="text-align: center; color: #94a3b8; font-size: 14px; margin-top: 40px;">
      <p>© 2026 Coleção Pequeno Adorador • Todos os direitos reservados.</p>
      <p style="margin-top: 6px;"><a href="https://kitkids.rogeriomaciel.com.br" style="color: #2563eb; font-weight: 600; text-decoration: none;">Acessar o Pacote Completo com 150+ Atividades</a></p>
    </footer>

  </main>

</body>
</html>`;

writeFileSync("/rogerio/core/rogeriomaciel/output/kitkids-deploy/ebook.html", ebookHtml, "utf-8");
writeFileSync("/rogerio/core/rogeriomaciel/output/ebook-com-desenhos-cristaos-infantil-para-imprimir-e-colorir-para-levar-ao-culto/ebook-diagramado.html", ebookHtml, "utf-8");

console.log("✅ E-book diagramado e ilustrado gerado com 100% de sucesso!");
