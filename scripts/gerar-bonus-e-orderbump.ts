import { writeFileSync } from "fs";
import { join } from "path";

const OUT_DIR = "/rogerio/core/rogeriomaciel/output/ebook-com-desenhos-biblicos-infantis-pra-colorir";

// =========================================================
// GERADOR MATEMÁTICO DE LABIRINTOS PERFEITOS (DFS BACKTRACKER)
// Garante 100% de solucionabilidade com 1 caminho real + becos sem saída
// =========================================================
function gerarLabirintoSVG(cols: number, rows: number, seed: number, labelInicio: string, labelFim: string): string {
  // Gerador pseudo-aleatório determinístico (para sempre gerar o mesmo labirinto perfeito)
  let s = seed;
  const rand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };

  type Cell = { visited: boolean; top: boolean; right: boolean; bottom: boolean; left: boolean };
  const grid: Cell[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({ visited: false, top: true, right: true, bottom: true, left: true }))
  );

  const stack: [number, number][] = [[0, 0]];
  grid[0][0].visited = true;

  while (stack.length > 0) {
    const [r, c] = stack[stack.length - 1];
    const neighbors: [number, number, string][] = [];
    if (r > 0 && !grid[r - 1][c].visited) neighbors.push([r - 1, c, "top"]);
    if (c < cols - 1 && !grid[r][c + 1].visited) neighbors.push([r, c + 1, "right"]);
    if (r < rows - 1 && !grid[r + 1][c].visited) neighbors.push([r + 1, c, "bottom"]);
    if (c > 0 && !grid[r][c - 1].visited) neighbors.push([r, c - 1, "left"]);

    if (neighbors.length === 0) {
      stack.pop();
    } else {
      const [nr, nc, dir] = neighbors[Math.floor(rand() * neighbors.length)];
      if (dir === "top") { grid[r][c].top = false; grid[nr][nc].bottom = false; }
      if (dir === "right") { grid[r][c].right = false; grid[nr][nc].left = false; }
      if (dir === "bottom") { grid[r][c].bottom = false; grid[nr][nc].top = false; }
      if (dir === "left") { grid[r][c].left = false; grid[nr][nc].right = false; }
      grid[nr][nc].visited = true;
      stack.push([nr, nc]);
    }
  }

  // Abrir entrada no topo-esquerda e saída na base-direita
  grid[0][0].left = false;
  grid[rows - 1][cols - 1].right = false;

  const cellSize = 38;
  const padX = 35;
  const padY = 45;
  const width = cols * cellSize + padX * 2;
  const height = rows * cellSize + padY * 2;

  let lines = "";
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = padX + c * cellSize;
      const y = padY + r * cellSize;
      const cell = grid[r][c];
      if (cell.top) lines += `<line x1="${x}" y1="${y}" x2="${x + cellSize}" y2="${y}" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>`;
      if (cell.right) lines += `<line x1="${x + cellSize}" y1="${y}" x2="${x + cellSize}" y2="${y + cellSize}" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>`;
      if (cell.bottom) lines += `<line x1="${x}" y1="${y + cellSize}" x2="${x + cellSize}" y2="${y + cellSize}" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>`;
      if (cell.left) lines += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + cellSize}" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>`;
    }
  }

  return `
  <svg viewBox="0 0 ${width} ${height}" class="svg-box">
    <rect x="4" y="4" width="${width - 8}" height="${height - 8}" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
    <text x="${padX}" y="28" font-size="14" font-weight="800" fill="#059669">➔ ENTRADA: ${labelInicio}</text>
    <path d="M ${padX - 18} ${padY + cellSize / 2} L ${padX - 4} ${padY + cellSize / 2}" stroke="#059669" stroke-width="4" stroke-linecap="round"/>
    ${lines}
    <path d="M ${padX + cols * cellSize + 4} ${padY + (rows - 0.5) * cellSize} L ${padX + cols * cellSize + 18} ${padY + (rows - 0.5) * cellSize}" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
    <text x="${width - padX}" y="${height - 16}" font-size="14" font-weight="800" fill="#d97706" text-anchor="end">CHEGADA: ${labelFim} ★</text>
  </svg>`;
}

// =========================================================
// 1. BÔNUS #1: GUIA DE ATIVIDADES & LABIRINTOS (10 PÁGINAS)
// =========================================================
const cacaPalavras1 = [
  ["N","O","E","X","M","A","R","I","A","P"],
  ["K","L","D","A","V","I","W","Q","Z","E"],
  ["J","O","S","E","T","R","Y","U","I","D"],
  ["E","M","O","I","S","E","S","B","N","R"],
  ["S","C","V","B","N","M","K","L","P","O"],
  ["U","D","A","N","I","E","L","G","H","J"],
  ["S","A","B","R","A","A","O","F","D","S"],
  ["P","Q","W","E","R","T","Y","U","I","O"]
];

const cacaPalavras2 = [
  ["A","M","O","R","X","Z","P","A","Z","K"],
  ["L","B","O","N","D","A","D","E","W","Q"],
  ["E","F","E","T","Y","U","I","O","P","L"],
  ["G","M","A","N","S","I","D","A","O","J"],
  ["R","C","A","R","I","N","H","O","H","G"],
  ["I","P","E","R","D","A","O","F","D","S"],
  ["A","G","R","A","T","I","D","A","O","M"]
];

const gridToTable = (grid: string[][]) =>
  `<table class="grid-caca">${grid.map(row => `<tr>${row.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

const bonusLabirintosHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Bônus #1 — 10 Páginas de Atividades & Labirintos Bíblicos</title>
  <style>
    @page { size: A4 portrait; margin: 14mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0f172a; background: #f8fafc; }
    .no-print { background: #0f172a; color: white; padding: 14px; text-align: center; font-size: 13px; position: sticky; top: 0; z-index: 50; }
    .no-print button { background: #10b981; color: white; font-weight: bold; border: none; padding: 8px 18px; border-radius: 9999px; margin-left: 10px; cursor: pointer; }
    .container { max-width: 820px; margin: 0 auto; }
    .page-a4 { background: white; width: 100%; min-height: 272mm; padding: 14mm; page-break-after: always; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid #cbd5e1; margin-bottom: 20px; }
    .header-bonus { border-bottom: 3px solid #10b981; padding-bottom: 10px; margin-bottom: 14px; }
    .tag-bonus { font-size: 11px; text-transform: uppercase; font-weight: 800; color: #059669; letter-spacing: 0.1em; }
    .title-bonus { font-size: 22px; font-weight: 800; color: #0f172a; margin-top: 4px; }
    .desc-bonus { font-size: 13px; color: #475569; margin-top: 4px; }
    .area-desafio { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; }
    .svg-box { width: 100%; max-height: 175mm; }
    .grid-caca { border-collapse: collapse; margin: 0 auto; }
    .grid-caca td { width: 38px; height: 38px; border: 2px solid #0f172a; text-align: center; font-size: 18px; font-weight: 800; font-family: monospace; }
    .banco-palavras { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 12px; }
    .palavra-tag { border: 2px solid #0f172a; border-radius: 999px; padding: 6px 14px; font-size: 13px; font-weight: 700; }
    .quiz-item { width: 100%; border: 2px solid #cbd5e1; border-radius: 12px; padding: 12px 16px; margin-bottom: 8px; }
    .quiz-item h4 { font-size: 14px; margin-bottom: 6px; }
    .quiz-opts { font-size: 12px; color: #334155; display: flex; gap: 16px; flex-wrap: wrap; }
    .footer-bonus { border-top: 1px solid #e2e8f0; padding-top: 8px; display: flex; justify-content: space-between; font-size: 10px; color: #64748b; }
    @media print {
      body { background: white; }
      .no-print { display: none !important; }
      .page-a4 { border: none; margin: 0; padding: 0; page-break-after: always; height: 272mm; }
    }
  </style>
</head>
<body>
  <div class="no-print">
    <span>🧩 <strong>Bônus #1 Completo (10 Páginas):</strong> Labirintos, Caça-Palavras, Ligue-os-Pontos e Certificado.</span>
    <button onclick="window.print()">Imprimir Todas as 10 Páginas (PDF)</button>
  </div>

  <div class="container">
    <!-- PÁG 1: LABIRINTO OVELHA PERDIDA -->
    <section class="page-a4">
      <div class="header-bonus">
        <span class="tag-bonus">Página 1 • Labirinto Bíblico (Nível 1: Fácil)</span>
        <h2 class="title-bonus">Ajude o Bom Pastor a Encontrar a Ovelhinha Perdida</h2>
        <p class="desc-bonus">Use o lápis para guiar o Pastor pelo caminho correto até resgatar sua ovelhinha!</p>
      </div>
      <div class="area-desafio">
        ${gerarLabirintoSVG(8, 8, 101, "Bom Pastor", "Ovelhinha Perdida")}
      </div>
      <div class="footer-bonus"><span>Colorindo a Fé • Bônus #1</span><span>Página 1 de 10</span><span>Lucas 15:5</span></div>
    </section>

    <!-- PÁG 2: LABIRINTO ARCA DE NOÉ -->
    <section class="page-a4">
      <div class="header-bonus">
        <span class="tag-bonus">Página 2 • Labirinto Bíblico (Nível 2: Médio)</span>
        <h2 class="title-bonus">Guie os Animaizinhos até a Arca de Noé</h2>
        <p class="desc-bonus">A chuva vai começar! Trace a trilha segura levando o leãozinho e a girafa até a porta da Arca.</p>
      </div>
      <div class="area-desafio">
        ${gerarLabirintoSVG(10, 10, 202, "Animaizinhos", "Arca de Noé")}
      </div>
      <div class="footer-bonus"><span>Colorindo a Fé • Bônus #1</span><span>Página 2 de 10</span><span>Gênesis 7:9</span></div>
    </section>

    <!-- PÁG 3: LABIRINTO ESTRELA DE BELÉM -->
    <section class="page-a4">
      <div class="header-bonus">
        <span class="tag-bonus">Página 3 • Labirinto Bíblico (Nível 3: Desafio)</span>
        <h2 class="title-bonus">O Caminho dos Reis Magos até Belém</h2>
        <p class="desc-bonus">Siga a trilha iluminada pela Estrela de Belém evitando os caminhos sem saída até encontrar a manjedoura.</p>
      </div>
      <div class="area-desafio">
        ${gerarLabirintoSVG(12, 12, 303, "Reis Magos", "Manjedoura em Belém")}
      </div>
      <div class="footer-bonus"><span>Colorindo a Fé • Bônus #1</span><span>Página 3 de 10</span><span>Mateus 2:9</span></div>
    </section>

    <!-- PÁG 4: CAÇA-PALAVRAS HERÓIS DA FÉ -->
    <section class="page-a4">
      <div class="header-bonus">
        <span class="tag-bonus">Página 4 • Caça-Palavras Bíblico #1</span>
        <h2 class="title-bonus">Encontre os Grandes Personagens da Bíblia</h2>
        <p class="desc-bonus">Circule com lápis de cor os 8 nomes escondidos na horizontal e na vertical:</p>
      </div>
      <div class="area-desafio">
        ${gridToTable(cacaPalavras1)}
        <div class="banco-palavras">
          <span class="palavra-tag">NOE</span>
          <span class="palavra-tag">DAVI</span>
          <span class="palavra-tag">MOISES</span>
          <span class="palavra-tag">DANIEL</span>
          <span class="palavra-tag">JESUS</span>
          <span class="palavra-tag">MARIA</span>
          <span class="palavra-tag">JOSE</span>
          <span class="palavra-tag">PEDRO</span>
        </div>
      </div>
      <div class="footer-bonus"><span>Colorindo a Fé • Bônus #1</span><span>Página 4 de 10</span><span>Hebreus 11</span></div>
    </section>

    <!-- PÁG 5: CAÇA-PALAVRAS FRUTOS DO ESPÍRITO -->
    <section class="page-a4">
      <div class="header-bonus">
        <span class="tag-bonus">Página 5 • Caça-Palavras Bíblico #2</span>
        <h2 class="title-bonus">As Palavras do Coração Cristão</h2>
        <p class="desc-bonus">Encontre e pinte com carinho cada virtude que Jesus ensina para as crianças:</p>
      </div>
      <div class="area-desafio">
        ${gridToTable(cacaPalavras2)}
        <div class="banco-palavras">
          <span class="palavra-tag">AMOR</span>
          <span class="palavra-tag">PAZ</span>
          <span class="palavra-tag">ALEGRIA</span>
          <span class="palavra-tag">BONDADE</span>
          <span class="palavra-tag">FE</span>
          <span class="palavra-tag">MANSIDAO</span>
          <span class="palavra-tag">CARINHO</span>
          <span class="palavra-tag">PERDAO</span>
        </div>
      </div>
      <div class="footer-bonus"><span>Colorindo a Fé • Bônus #1</span><span>Página 5 de 10</span><span>Gálatas 5:22</span></div>
    </section>

    <!-- PÁG 6: LIGUE OS PONTOS ESTRELA DE BELÉM -->
    <section class="page-a4">
      <div class="header-bonus">
        <span class="tag-bonus">Página 6 • Ligue os Pontos (1 a 10)</span>
        <h2 class="title-bonus">Descubra a Grande Estrela de Belém</h2>
        <p class="desc-bonus">Ligue os números de 1 até 10 em ordem para formar a estrela que guiou os sábios e depois pinte bem bonita!</p>
      </div>
      <div class="area-desafio">
        <svg viewBox="0 0 400 400" class="svg-box">
          <circle cx="200" cy="40" r="6" fill="#0f172a"/><text x="195" y="25" font-size="16" font-weight="bold">1</text>
          <circle cx="240" cy="140" r="6" fill="#0f172a"/><text x="252" y="138" font-size="16" font-weight="bold">2</text>
          <circle cx="350" cy="145" r="6" fill="#0f172a"/><text x="362" y="150" font-size="16" font-weight="bold">3</text>
          <circle cx="265" cy="215" r="6" fill="#0f172a"/><text x="278" y="220" font-size="16" font-weight="bold">4</text>
          <circle cx="295" cy="330" r="6" fill="#0f172a"/><text x="308" y="340" font-size="16" font-weight="bold">5</text>
          <circle cx="200" cy="260" r="6" fill="#0f172a"/><text x="195" y="285" font-size="16" font-weight="bold">6</text>
          <circle cx="105" cy="330" r="6" fill="#0f172a"/><text x="85" y="340" font-size="16" font-weight="bold">7</text>
          <circle cx="135" cy="215" r="6" fill="#0f172a"/><text x="112" y="220" font-size="16" font-weight="bold">8</text>
          <circle cx="50" cy="145" r="6" fill="#0f172a"/><text x="28" y="150" font-size="16" font-weight="bold">9</text>
          <circle cx="160" cy="140" r="6" fill="#0f172a"/><text x="135" y="138" font-size="16" font-weight="bold">10</text>
        </svg>
      </div>
      <div class="footer-bonus"><span>Colorindo a Fé • Bônus #1</span><span>Página 6 de 10</span><span>Mateus 2:2</span></div>
    </section>

    <!-- PÁG 7: LIGUE OS PONTOS COROA DE DAVI -->
    <section class="page-a4">
      <div class="header-bonus">
        <span class="tag-bonus">Página 7 • Ligue os Pontos (1 a 9)</span>
        <h2 class="title-bonus">A Coroa do Pequeno Pastor que Virou Rei</h2>
        <p class="desc-bonus">Ligue os números de 1 até 9 para desenhar a coroa de Davi e depois decore com joias coloridas!</p>
      </div>
      <div class="area-desafio">
        <svg viewBox="0 0 400 350" class="svg-box">
          <circle cx="60" cy="280" r="6" fill="#0f172a"/><text x="40" y="285" font-size="16" font-weight="bold">1</text>
          <circle cx="60" cy="120" r="6" fill="#0f172a"/><text x="40" y="120" font-size="16" font-weight="bold">2</text>
          <circle cx="130" cy="200" r="6" fill="#0f172a"/><text x="125" y="182" font-size="16" font-weight="bold">3</text>
          <circle cx="200" cy="80" r="6" fill="#0f172a"/><text x="195" y="65" font-size="16" font-weight="bold">4</text>
          <circle cx="270" cy="200" r="6" fill="#0f172a"/><text x="268" y="182" font-size="16" font-weight="bold">5</text>
          <circle cx="340" cy="120" r="6" fill="#0f172a"/><text x="352" y="120" font-size="16" font-weight="bold">6</text>
          <circle cx="340" cy="280" r="6" fill="#0f172a"/><text x="352" y="285" font-size="16" font-weight="bold">7</text>
          <circle cx="200" cy="280" r="6" fill="#0f172a"/><text x="195" y="305" font-size="16" font-weight="bold">8</text>
          <circle cx="60" cy="280" r="6" fill="#0f172a"/><text x="55" y="305" font-size="16" font-weight="bold">9 (Fecha)</text>
        </svg>
      </div>
      <div class="footer-bonus"><span>Colorindo a Fé • Bônus #1</span><span>Página 7 de 10</span><span>1 Samuel 16:13</span></div>
    </section>

    <!-- PÁG 8: DESENHO ESPELHADO / COMPLETE A ARCA -->
    <section class="page-a4">
      <div class="header-bonus">
        <span class="tag-bonus">Página 8 • Desafio de Criatividade</span>
        <h2 class="title-bonus">Desenhe Sua Família Dentro da Proteção de Deus</h2>
        <p class="desc-bonus">Assim como Deus protegeu Noé e sua família, desenhe no quadro abaixo você, seu papai e sua mamãe sorrindo!</p>
      </div>
      <div class="area-desafio">
        <div style="width: 100%; height: 170mm; border: 4px dashed #0f172a; border-radius: 20px; display: flex; align-items: flex-end; justify-content: center; padding: 20px;">
          <span style="font-size: 13px; color: #64748b; font-weight: bold;">“Eu e a minha casa serviremos ao Senhor” (Josué 24:15)</span>
        </div>
      </div>
      <div class="footer-bonus"><span>Colorindo a Fé • Bônus #1</span><span>Página 8 de 10</span><span>Josué 24:15</span></div>
    </section>

    <!-- PÁG 9: QUIZ NO ALMOÇO DE DOMINGO -->
    <section class="page-a4">
      <div class="header-bonus">
        <span class="tag-bonus">Página 9 • Perguntas em Família</span>
        <h2 class="title-bonus">Desafio Bíblico para o Almoço de Domingo</h2>
        <p class="desc-bonus">Os pais leem em voz alta e a criança marca a resposta certa com um X!</p>
      </div>
      <div class="area-desafio" style="justify-content: flex-start; align-items: stretch;">
        <div class="quiz-item"><h4>1. Quem construiu uma grande arca para salvar os animais?</h4><div class="quiz-opts"><span>(  ) Davi</span><span>(  ) Noé</span><span>(  ) Jonas</span></div></div>
        <div class="quiz-item"><h4>2. O que Deus mandou para fechar a boca dos leões para Daniel?</h4><div class="quiz-opts"><span>(  ) Um anjo</span><span>(  ) Uma tempestade</span><span>(  ) Um gigante</span></div></div>
        <div class="quiz-item"><h4>3. O que Davi usou para vencer o gigante Golias?</h4><div class="quiz-opts"><span>(  ) Uma espada de ferro</span><span>(  ) Uma funda e pedrinha</span><span>(  ) Um cavalo</span></div></div>
        <div class="quiz-item"><h4>4. Quantos pães e peixinhos o menino deu para Jesus multiplicar?</h4><div class="quiz-opts"><span>(  ) 5 pães e 2 peixes</span><span>(  ) 10 pães e 10 peixes</span><span>(  ) 1 pão</span></div></div>
        <div class="quiz-item"><h4>5. Qual sinal lindo Deus colocou no céu após o dilúvio?</h4><div class="quiz-opts"><span>(  ) Um cometa</span><span>(  ) Um arco-íris</span><span>(  ) Uma nuvem preta</span></div></div>
        <div class="quiz-item"><h4>6. Onde o bebê Jesus foi deitado quando nasceu?</h4><div class="quiz-opts"><span>(  ) Numa manjedoura</span><span>(  ) Num castelo de ouro</span><span>(  ) Num barco</span></div></div>
      </div>
      <div class="footer-bonus"><span>Colorindo a Fé • Bônus #1</span><span>Página 9 de 10</span><span>Deuteronômio 6:7</span></div>
    </section>

    <!-- PÁG 10: CERTIFICADO OFICIAL -->
    <section class="page-a4" style="border: 8px double #0f172a; padding: 25mm 18mm; text-align: center; justify-content: center;">
      <div style="font-size: 44px; margin-bottom: 12px;">🏆🕊️✨</div>
      <span style="font-size: 13px; text-transform: uppercase; letter-spacing: 0.2em; font-weight: 800; color: #b45309;">Certificado Oficial de Dedicação</span>
      <h2 style="font-size: 32px; font-weight: 900; color: #0f172a; margin: 14px 0;">PEQUENO EXPLORADOR DA PALAVRA</h2>
      <p style="font-size: 15px; color: #334155; margin-bottom: 30px; line-height: 1.6;">
        Certificamos com muito orgulho e alegria no Senhor que:
      </p>
      <div style="border-bottom: 2px solid #0f172a; width: 80%; margin: 0 auto 10px auto; height: 32px;"></div>
      <span style="font-size: 11px; color: #64748b;">(Escreva aqui o nome da criança)</span>
      <p style="font-size: 14px; color: #334155; margin: 30px auto; max-width: 480px; line-height: 1.6;">
        Completou com dedicação os desenhos e desafios bíblicos de <strong>Colorindo a Fé</strong>, aprendendo sobre o amor de Jesus e a Palavra de Deus!
      </p>
      <div style="display: flex; justify-content: space-around; margin-top: 40px;">
        <div><div style="border-bottom: 1px solid #0f172a; width: 160px; margin-bottom: 6px;"></div><span style="font-size: 11px;">Assinatura do Papai / Mamãe</span></div>
        <div><div style="border-bottom: 1px solid #0f172a; width: 140px; margin-bottom: 6px;"></div><span style="font-size: 11px;">Data</span></div>
      </div>
    </section>
  </div>
</body>
</html>`;

writeFileSync(join(OUT_DIR, "03-bonus-labirintos.html"), bonusLabirintosHtml, "utf-8");
console.log("✅ Atualizado: 03-bonus-labirintos.html (10 Páginas Completas)");

// =========================================================
// 2. BÔNUS #2: ÁUDIO MP3 REAL + 7 CARTÕES COMPLETOS (SEG A DOM)
// =========================================================
const bonusOracaoHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Bônus #2 — Áudio de Oração Infantil + 7 Cartões da Semana</title>
  <style>
    @page { size: A4 portrait; margin: 14mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #1e293b; background: #faf5ff; }
    .no-print { background: #581c87; color: white; padding: 14px; text-align: center; font-size: 13px; position: sticky; top: 0; z-index: 50; }
    .no-print button { background: #facc15; color: #000; font-weight: bold; border: none; padding: 8px 18px; border-radius: 9999px; margin-left: 10px; cursor: pointer; }
    .audio-card { max-width: 820px; margin: 24px auto; background: #3b0764; color: white; border-radius: 24px; padding: 28px; box-shadow: 0 10px 25px rgba(88, 28, 135, 0.25); }
    .audio-card h2 { font-size: 22px; margin-bottom: 8px; }
    .audio-card p { font-size: 13px; color: #e9d5ff; margin-bottom: 18px; line-height: 1.5; }
    audio { width: 100%; border-radius: 999px; }
    .btn-download { display: inline-block; margin-top: 14px; background: #facc15; color: #0f172a; font-weight: 800; padding: 10px 20px; border-radius: 999px; text-decoration: none; font-size: 13px; }
    .container { max-width: 820px; margin: 0 auto; }
    .page-a4 { background: white; width: 100%; min-height: 270mm; padding: 12mm; page-break-after: always; border: 1px solid #e2e8f0; margin-bottom: 20px; }
    .grid-cartoes { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 10px; }
    .cartao { border: 2px dashed #9333ea; border-radius: 14px; padding: 16px; background: #faf5ff; display: flex; flex-direction: column; justify-content: space-between; min-height: 112mm; }
    .dia-tag { font-size: 10px; font-weight: 800; text-transform: uppercase; color: #7e22ce; letter-spacing: 0.1em; }
    .titulo-card { font-size: 18px; font-weight: 800; color: #3b0764; margin: 4px 0 8px 0; }
    .texto-oracao { font-size: 12px; line-height: 1.6; color: #4c1d95; font-style: italic; }
    .versiculo-card { font-size: 10px; font-weight: bold; color: #6b21a8; margin-top: 8px; border-top: 1px solid #e9d5ff; padding-top: 6px; }
    @media print {
      body { background: white; }
      .no-print, .audio-card { display: none !important; }
      .page-a4 { border: none; margin: 0; padding: 0; page-break-after: always; height: 270mm; }
    }
  </style>
</head>
<body>
  <div class="no-print">
    <span>🎧 <strong>Bônus #2 Completo:</strong> Ouça o Áudio MP3 abaixo e imprima os 7 Cartões de Cabeceira (Segunda a Domingo).</span>
    <button onclick="window.print()">Imprimir os 7 Cartões (PDF)</button>
  </div>

  <!-- PLAYER DE ÁUDIO REAL (NÃO IMPRIME) -->
  <div class="audio-card">
    <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; color: #facc15; font-weight: 800;">🎧 Áudio Guiado Oficial • Com Fundo Musical Sereno</span>
    <h2>Oração Infantil Guiada Para Antes de Dormir</h2>
    <p>Coloque este áudio para tocar baixinho ao lado da caminha na hora de dormir para acalmar o coração da criança e afastar o medo do escuro.</p>
    <audio controls preload="metadata">
      <source src="assets/audio/oracao-infantil-dormir.mp3" type="audio/mpeg">
      Seu navegador não suporta áudio HTML5.
    </audio>
    <a href="assets/audio/oracao-infantil-dormir.mp3" download="oracao-infantil-colorindo-a-fe.mp3" class="btn-download">⬇️ Baixar Áudio MP3 no Celular</a>
  </div>

  <div class="container">
    <!-- FOLHA 1: SEGUNDA A QUINTA -->
    <section class="page-a4">
      <div style="text-align: center; margin-bottom: 12px;">
        <span style="font-size: 11px; font-weight: bold; text-transform: uppercase; color: #7e22ce;">Folha 1 de 2 • Recorte na Linha Pontilhada</span>
        <h2 style="font-size: 20px; font-weight: 800; color: #3b0764;">Cartões de Oração (Segunda a Quinta)</h2>
      </div>
      <div class="grid-cartoes">
        <div class="cartao"><div><span class="dia-tag">Segunda-Feira • Gratidão</span><h3 class="titulo-card">Obrigado pelo Meu Dia ☀️</h3><p class="texto-oracao">“Querido Jesus, obrigado pela minha caminha fofa, pelo meu papai e pela minha mamãe. Guarda a minha noite com Teus anjos queridos. Amém!”</p></div><div class="versiculo-card">“Em paz me deito e logo pego no sono, pois só Tu, Senhor, me fazes viver seguro.” (Sl 4:8)</div></div>
        <div class="cartao"><div><span class="dia-tag">Terça-Feira • Coragem</span><h3 class="titulo-card">Não Tenho Medo do Escuro 🦁</h3><p class="texto-oracao">“Papai do Céu, assim como o Senhor cuidou de Daniel na cova dos leões, cuida de mim agora. O escuro não me assusta porque a Tua luz brilha aqui no meu quarto. Amém!”</p></div><div class="versiculo-card">“O Senhor é a minha luz e a minha salvação; de quem terei medo?” (Sl 27:1)</div></div>
        <div class="cartao"><div><span class="dia-tag">Quarta-Feira • Bondade</span><h3 class="titulo-card">Um Coração que Ama e Divide 🍞</h3><p class="texto-oracao">“Senhor Jesus, me ensina a ser obediente, a emprestar meus brinquedos e a tratar meus amiguinhos com respeito e carinho. Amém!”</p></div><div class="versiculo-card">“Sejam bondosos e compassivos uns para com os outros.” (Ef 4:32)</div></div>
        <div class="cartao"><div><span class="dia-tag">Quinta-Feira • Paz</span><h3 class="titulo-card">Acalma o Meu Coraçãozinho ⛵</h3><p class="texto-oracao">“Querido Deus, quando eu ficar triste ou agitado, sopra a Tua paz no meu peito igual Jesus soprou sobre o mar tempestuoso. Amém!”</p></div><div class="versiculo-card">“Deixo com vocês a paz; a minha paz lhes dou.” (Jo 14:27)</div></div>
      </div>
    </section>

    <!-- FOLHA 2: SEXTA A DOMINGO -->
    <section class="page-a4">
      <div style="text-align: center; margin-bottom: 12px;">
        <span style="font-size: 11px; font-weight: bold; text-transform: uppercase; color: #7e22ce;">Folha 2 de 2 • Recorte na Linha Pontilhada</span>
        <h2 style="font-size: 20px; font-weight: 800; color: #3b0764;">Cartões de Oração (Sexta a Domingo)</h2>
      </div>
      <div class="grid-cartoes">
        <div class="cartao"><div><span class="dia-tag">Sexta-Feira • Perdão</span><h3 class="titulo-card">Coração Limpo e Alegre 💧</h3><p class="texto-oracao">“Jesus querido, se hoje eu respondi feio ou desobedeci, me perdoa. Lava o meu coração e me ajuda a ser cada dia mais parecido contigo. Amém!”</p></div><div class="versiculo-card">“Cria em mim, ó Deus, um coração puro.” (Sl 51:10)</div></div>
        <div class="cartao"><div><span class="dia-tag">Sábado • Proteção da Família</span><h3 class="titulo-card">Cuidando da Minha Casa 🏠</h3><p class="texto-oracao">“Papai do Céu, abençoa a minha casa, os meus avós, os meus amiguinhos e prepara o meu coração para amanhã ir te adorar na igreja! Amém!”</p></div><div class="versiculo-card">“O anjo do Senhor acampa-se ao redor dos que o temem.” (Sl 34:7)</div></div>
        <div class="cartao" style="grid-column: span 2; min-height: 90mm;"><div><span class="dia-tag">Domingo • Dia do Senhor</span><h3 class="titulo-card">Alegria na Casa de Deus 🕊️</h3><p class="texto-oracao">“Obrigado, Senhor, pelo culto lindo de hoje! Obrigado pelas histórias da Bíblia que eu aprendi e colori. Que a Tua Palavra fique guardada no meu coração durante toda a semana que vai começar. Amém!”</p></div><div class="versiculo-card">“Alegrei-me quando me disseram: Vamos à casa do Senhor!” (Sl 122:1)</div></div>
      </div>
    </section>
  </div>
</body>
</html>`;

writeFileSync(join(OUT_DIR, "03-bonus-oracao.html"), bonusOracaoHtml, "utf-8");
console.log("✅ Atualizado: 03-bonus-oracao.html (Áudio MP3 + 7 Cartões Completos)");

// =========================================================
// 3. ORDER BUMP: "MÃOS QUE PINTAM" (15 PÁGINAS DE COORDENAÇÃO MOTORA)
// =========================================================
const letrasBiblicas = [
  { l: "A", p: "ARCA", d: "Arca de Noé" }, { l: "B", p: "BIBLIA", d: "Palavra de Deus" },
  { l: "C", p: "CRUZ", d: "Amor de Jesus" }, { l: "D", p: "DAVI", d: "Coragem e Fé" },
  { l: "E", p: "ESTRELA", d: "Luz de Belém" }, { l: "F", p: "FE", d: "Crer em Deus" },
  { l: "G", p: "GRACA", d: "Presente de Deus" }, { l: "H", p: "HARPA", d: "Louvor ao Senhor" },
  { l: "I", p: "IGREJA", d: "Casa de Oração" }, { l: "J", p: "JESUS", d: "Nosso Salvador" },
  { l: "L", p: "LUZ", d: "Jesus é a Luz" }, { l: "M", p: "MARIA", d: "Mãe de Jesus" },
  { l: "N", p: "NOE", d: "Obediência" }, { l: "O", p: "OVELHA", d: "O Bom Pastor" },
  { l: "P", p: "PAZ", d: "Paz no Coração" }, { l: "R", p: "REI", d: "Rei dos Reis" }
];

const paginasTracos = [
  { num: 1, titulo: "Linhas Retas da Arca de Noé", desc: "Passe o lápis sobre os pontilhados sem sair da linha para ajudar Noé a construir as tábuas da Arca.", svg: `<line x1="40" y1="80" x2="460" y2="80" stroke="#0f172a" stroke-width="5" stroke-dasharray="12 10"/><line x1="40" y1="160" x2="460" y2="160" stroke="#0f172a" stroke-width="5" stroke-dasharray="12 10"/><line x1="40" y1="240" x2="460" y2="240" stroke="#0f172a" stroke-width="5" stroke-dasharray="12 10"/><line x1="40" y1="320" x2="460" y2="320" stroke="#0f172a" stroke-width="5" stroke-dasharray="12 10"/>` },
  { num: 2, titulo: "Ondas Calmas do Mar da Galileia", desc: "Treine o movimento suave de curvas cobrindo as ondas do mar que Jesus acalmou.", svg: `<path d="M 40 100 Q 110 40 180 100 T 320 100 T 460 100" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="10 10"/><path d="M 40 200 Q 110 140 180 200 T 320 200 T 460 200" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="10 10"/><path d="M 40 300 Q 110 240 180 300 T 320 300 T 460 300" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="10 10"/>` },
  { num: 3, titulo: "As Montanhas do Deserto", desc: "Ligue os zigue-zagues pontilhados com firmeza para preparar a mãozinha para pintar sem rasgar.", svg: `<path d="M 40 140 L 110 60 L 180 140 L 250 60 L 320 140 L 390 60 L 460 140" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="10 10"/><path d="M 40 280 L 110 200 L 180 280 L 250 200 L 320 280 L 390 200 L 460 280" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="10 10"/>` },
  { num: 4, titulo: "O Voo da Pombinha da Paz", desc: "Cubra os laços suaves do voo da pombinha trazendo o ramo de oliveira.", svg: `<path d="M 40 160 C 120 40, 120 240, 200 160 C 280 80, 280 240, 360 160 C 420 100, 440 140, 460 160" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="10 10"/><path d="M 40 300 C 120 180, 120 380, 200 300 C 280 220, 280 380, 360 300 C 420 240, 440 280, 460 300" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="10 10"/>` },
  { num: 5, titulo: "As Pedrinhas da Funda de Davi", desc: "Treine círculos perfeitos contornando os círculos grandes e pequenos sem apertar demais o lápis.", svg: `<circle cx="130" cy="130" r="65" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="10 10"/><circle cx="350" cy="130" r="65" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="10 10"/><circle cx="130" cy="300" r="50" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="10 10"/><circle cx="350" cy="300" r="50" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="10 10"/>` }
];

const tracosPagesHtml = paginasTracos.map(p => `
  <section class="page-a4">
    <div class="header-ob"><span class="tag-ob">Mãos que Pintam • Exercício ${p.num} de 15</span><h2 class="title-ob">${p.titulo}</h2><p class="desc-ob">${p.desc}</p></div>
    <div class="area-ob"><svg viewBox="0 0 500 380" style="width:100%; max-height:175mm;">${p.svg}</svg></div>
    <div class="footer-ob"><span>Caderno Mãos que Pintam (Order Bump)</span><span>Página ${p.num} de 15</span><span>Coordenação Motora Fina</span></div>
  </section>
`).join("\n");

// Páginas 6 a 13: 2 letras por página (8 páginas = 16 letras principais bíblicas)
const alfabetoPagesHtml = Array.from({ length: 8 }, (_, idx) => {
  const l1 = letrasBiblicas[idx * 2];
  const l2 = letrasBiblicas[idx * 2 + 1];
  const pNum = 6 + idx;
  return `
  <section class="page-a4">
    <div class="header-ob"><span class="tag-ob">Mãos que Pintam • Alfabeto Bíblico Pontilhado</span><h2 class="title-ob">Treinando as Letras: ${l1.l} de ${l1.p} & ${l2.l} de ${l2.p}</h2><p class="desc-ob">Cubra a letra grande pontilhada e depois treine escrever na pauta abaixo.</p></div>
    <div class="area-ob" style="gap: 24px;">
      <div class="box-letra">
        <div class="letra-gigante">${l1.l}</div>
        <div class="info-letra"><strong>${l1.p}</strong><span>${l1.d}</span><div class="pauta-pontilhada">${l1.p}   ${l1.p}   ${l1.p}</div></div>
      </div>
      <div class="box-letra">
        <div class="letra-gigante">${l2.l}</div>
        <div class="info-letra"><strong>${l2.p}</strong><span>${l2.d}</span><div class="pauta-pontilhada">${l2.p}   ${l2.p}   ${l2.p}</div></div>
      </div>
    </div>
    <div class="footer-ob"><span>Caderno Mãos que Pintam (Order Bump)</span><span>Página ${pNum} de 15</span><span>Alfabetização Cristã</span></div>
  </section>`;
}).join("\n");

const orderBumpHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Order Bump — Caderno Mãos que Pintam (15 Páginas de Coordenação Motora)</title>
  <style>
    @page { size: A4 portrait; margin: 14mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0f172a; background: #fffbeb; }
    .no-print { background: #b45309; color: white; padding: 14px; text-align: center; font-size: 13px; position: sticky; top: 0; z-index: 50; }
    .no-print button { background: #fff; color: #b45309; font-weight: bold; border: none; padding: 8px 18px; border-radius: 9999px; margin-left: 10px; cursor: pointer; }
    .container { max-width: 820px; margin: 0 auto; }
    .page-a4 { background: white; width: 100%; min-height: 272mm; padding: 14mm; page-break-after: always; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid #fde68a; margin-bottom: 20px; }
    .header-ob { border-bottom: 3px solid #f59e0b; padding-bottom: 10px; margin-bottom: 14px; }
    .tag-ob { font-size: 11px; text-transform: uppercase; font-weight: 800; color: #d97706; letter-spacing: 0.1em; }
    .title-ob { font-size: 22px; font-weight: 800; color: #0f172a; margin-top: 4px; }
    .desc-ob { font-size: 13px; color: #475569; margin-top: 4px; }
    .area-ob { flex: 1; display: flex; flex-direction: column; justify-content: center; }
    .box-letra { border: 2px solid #cbd5e1; border-radius: 16px; padding: 20px; display: flex; align-items: center; gap: 24px; }
    .letra-gigante { font-size: 96px; font-weight: 900; color: transparent; -webkit-text-stroke: 3px #0f172a; border-right: 2px dashed #cbd5e1; padding-right: 24px; min-width: 120px; text-align: center; }
    .info-letra { flex: 1; }
    .info-letra strong { font-size: 20px; display: block; }
    .info-letra span { font-size: 12px; color: #64748b; display: block; margin-bottom: 14px; }
    .pauta-pontilhada { font-size: 28px; font-weight: 700; letter-spacing: 0.15em; color: transparent; -webkit-text-stroke: 1.5px #64748b; border-bottom: 2px dashed #94a3b8; padding-bottom: 6px; }
    .footer-ob { border-top: 1px solid #e2e8f0; padding-top: 8px; display: flex; justify-content: space-between; font-size: 10px; color: #64748b; }
    @media print {
      body { background: white; }
      .no-print { display: none !important; }
      .page-a4 { border: none; margin: 0; padding: 0; page-break-after: always; height: 272mm; }
    }
  </style>
</head>
<body>
  <div class="no-print">
    <span>✍️ <strong>Order Bump Completo (15 Páginas):</strong> Caderno de Coordenação Motora & Caligrafia "Mãos que Pintam".</span>
    <button onclick="window.print()">Imprimir Caderno Completo (PDF)</button>
  </div>

  <div class="container">
    ${tracosPagesHtml}
    ${alfabetoPagesHtml}

    <!-- PÁG 14: CONTORNE AS FORMAS DA CRIAÇÃO -->
    <section class="page-a4">
      <div class="header-ob"><span class="tag-ob">Mãos que Pintam • Exercício 14 de 15</span><h2 class="title-ob">As Formas Geométricas na Criação de Deus</h2><p class="desc-ob">Contorne os pontilhados do Sol (Círculo), Tenda (Triângulo) e Arca (Retângulo).</p></div>
      <div class="area-ob">
        <svg viewBox="0 0 500 380" style="width:100%; max-height:175mm;">
          <circle cx="130" cy="130" r="70" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="10 10"/>
          <polygon points="350,60 270,200 430,200" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="10 10"/>
          <rect x="100" y="250" width="300" height="100" rx="10" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="10 10"/>
        </svg>
      </div>
      <div class="footer-ob"><span>Caderno Mãos que Pintam (Order Bump)</span><span>Página 14 de 15</span><span>Formas & Controle Motor</span></div>
    </section>

    <!-- PÁG 15: FOLHA DE PRÁTICA LIVRE -->
    <section class="page-a4">
      <div class="header-ob"><span class="tag-ob">Mãos que Pintam • Exercício 15 de 15</span><h2 class="title-ob">Sua Obra de Arte Com Firmeza</h2><p class="desc-ob">Agora que você já treinou todas as curvas e letras, use esta moldura para desenhar sua história bíblica favorita sem rasgar a folha!</p></div>
      <div class="area-ob">
        <div style="width:100%; height:170mm; border:4px solid #0f172a; border-radius:20px; display:flex; align-items:flex-end; justify-content:center; padding:16px;">
          <span style="font-size:12px; color:#64748b; font-weight:bold;">“Tudo posso naquele que me fortalece.” (Filipenses 4:13)</span>
        </div>
      </div>
      <div class="footer-ob"><span>Caderno Mãos que Pintam (Order Bump)</span><span>Página 15 de 15</span><span>Conclusão</span></div>
    </section>
  </div>
</body>
</html>`;

writeFileSync(join(OUT_DIR, "03-order-bump-caligrafia.html"), orderBumpHtml, "utf-8");
console.log("✅ Criado: 03-order-bump-caligrafia.html (Order Bump Completo de 15 Páginas)");

// =========================================================
// 4. ATUALIZAR ÁREA DE ENTREGA COMPLETA DO COMPRADOR
// =========================================================
const areaEntregaHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sua Área de Acesso — Colorindo a Fé</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-[#FAF8F5] text-slate-800 antialiased min-h-screen py-12 px-4 flex flex-col justify-between">
  <div class="max-w-3xl mx-auto w-full">
    <div class="text-center mb-10">
      <span class="text-4xl">🕊️</span>
      <span class="inline-block mt-2 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold uppercase tracking-wider">Compra Aprovada com Sucesso</span>
      <h1 class="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mt-2">Todos os Seus Materiais Estão Prontos!</h1>
      <p class="text-slate-600 text-sm mt-2">Acesse abaixo o caderno principal, todos os bônus e o áudio MP3 para ouvir e imprimir.</p>
    </div>

    <div class="space-y-4">
      <!-- Produto Principal -->
      <div class="bg-white border-2 border-amber-300 rounded-3xl p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <div class="text-4xl p-3 bg-amber-50 rounded-2xl">🎨</div>
          <div>
            <span class="text-xs font-bold text-amber-700 uppercase">Produto Principal (30 Páginas Únicas)</span>
            <h3 class="text-xl font-bold text-slate-900">Caderno Colorindo a Fé (30 Ilustrações)</h3>
            <p class="text-slate-500 text-xs">30 desenhos bíblicos originais em A4 + historinhas de 1 minuto.</p>
          </div>
        </div>
        <a href="03-ebook" target="_blank" class="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm text-center transition">
          Abrir / Imprimir ➔
        </a>
      </div>

      <!-- Bônus 1 -->
      <div class="bg-white border border-slate-200 rounded-3xl p-6 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <div class="text-4xl p-3 bg-emerald-50 rounded-2xl">🧩</div>
          <div>
            <span class="text-xs font-bold text-emerald-700 uppercase">Bônus #1 (10 Páginas Completas)</span>
            <h3 class="text-lg font-bold text-slate-900">Labirintos, Caça-Palavras & Certificado</h3>
            <p class="text-slate-500 text-xs">Atividades lúdicas em A4 para manter a mente focada no culto.</p>
          </div>
        </div>
        <a href="03-bonus-labirintos" target="_blank" class="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-xl text-sm text-center transition">
          Abrir / Imprimir ➔
        </a>
      </div>

      <!-- Bônus 2 -->
      <div class="bg-white border border-slate-200 rounded-3xl p-6 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <div class="text-4xl p-3 bg-purple-50 rounded-2xl">🎧</div>
          <div>
            <span class="text-xs font-bold text-purple-700 uppercase">Bônus #2 (Áudio MP3 + 7 Cartões)</span>
            <h3 class="text-lg font-bold text-slate-900">Áudio de Oração + Cartões da Semana</h3>
            <p class="text-slate-500 text-xs">Áudio MP3 relaxante com fundo musical + 7 fichas de Segunda a Domingo.</p>
          </div>
        </div>
        <a href="03-bonus-oracao" target="_blank" class="w-full sm:w-auto bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-3 rounded-xl text-sm text-center transition">
          Ouvir / Imprimir ➔
        </a>
      </div>

      <!-- Order Bump -->
      <div class="bg-amber-50/70 border border-amber-300 rounded-3xl p-6 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <div class="text-4xl p-3 bg-white rounded-2xl border border-amber-200">✍️</div>
          <div>
            <span class="text-xs font-bold text-amber-800 uppercase">Order Bump Adicional (15 Páginas)</span>
            <h3 class="text-lg font-bold text-slate-900">Caderno “Mãos que Pintam”</h3>
            <p class="text-slate-600 text-xs">15 páginas de coordenação motora pontilhada e alfabeto bíblico.</p>
          </div>
        </div>
        <a href="03-order-bump-caligrafia" target="_blank" class="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-3 rounded-xl text-sm text-center transition">
          Abrir / Imprimir ➔
        </a>
      </div>
    </div>

    <div class="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-2xl text-xs text-blue-900 leading-relaxed text-center">
      <strong>💡 Como imprimir?</strong> Ao abrir qualquer um dos links acima, pressione <code>Ctrl + P</code> no computador ou toque em Compartilhar ➔ Imprimir no celular. Selecione folha comum A4 e pronto!
    </div>
  </div>

  <footer class="mt-12 text-center text-xs text-slate-400">
    Dúvidas ou suporte? Envie um e-mail para <a href="mailto:suporte@rogeriomaciel.com.br" class="underline">suporte@rogeriomaciel.com.br</a> • Todos os direitos reservados.
  </footer>
</body>
</html>`;

writeFileSync(join(OUT_DIR, "area-entrega.html"), areaEntregaHtml, "utf-8");
console.log("✅ Atualizado: area-entrega.html (Painel Completo com Produto, 2 Bônus + Áudio MP3 + Order Bump)");
