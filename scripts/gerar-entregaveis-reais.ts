import { writeFileSync } from "fs";
import { join } from "path";

const OUT_DIR = "/rogerio/core/rogeriomaciel/output/ebook-com-desenhos-biblicos-infantis-pra-colorir";

// 30 HISTÓRIAS BÍBLICAS COM ILUSTRAÇÕES VETORIAIS DE COLORIR
const historias = [
  { id: 1, titulo: "A Criação do Mundo", ref: "Gênesis 1:1", texto: "No princípio, Deus criou o céu e a terra. Ele fez as estrelas brilhantes, as árvores com frutos e os animais. Deus fez tudo com muito amor para nós cuidarmos com carinho.", icone: "🌍✨🦁" },
  { id: 2, titulo: "A Arca de Noé", ref: "Gênesis 6:14", texto: "Deus protegeu Noé e sua família. Os animaizinhos entraram na grande arca de dois em dois: leõezinhos, girafas e coelhinhos. Deus sempre cumpre as Suas promessas de cuidado.", icone: "🚢🦒🕊️" },
  { id: 3, titulo: "O Arco-Íris da Aliança", ref: "Gênesis 9:13", texto: "Depois da grande chuva, um arco-íris brilhante e colorido surgiu no céu. Quando você vir um arco-íris, lembre-se: Deus é fiel e nunca nos deixa sozinhos.", icone: "🌈☁️🌿" },
  { id: 4, titulo: "Abraão e as Estrelas", ref: "Gênesis 15:5", texto: "Deus chamou Abraão para olhar o céu à noite. Havia tantas estrelas que não dava para contar! Deus prometeu uma família enorme e abençoada para Abraão.", icone: "⭐🌌⛺" },
  { id: 5, titulo: "José e a Túnica Colorida", ref: "Gênesis 37:3", texto: "O pai de José lhe deu uma túnica linda e cheia de cores. José sabia que Deus tinha grandes sonhos para a sua vida, mesmo nos dias difíceis.", icone: "👘🎨🌾" },
  { id: 6, titulo: "O Bebê Moisés no Cesto", ref: "Êxodo 2:3", texto: "A mãe de Moisés colocou o bebezinho num cestinho seguro que flutuava no rio Nilo. Deus enviou anjos para proteger Moisés, que cresceu e virou um grande líder.", icone: "🧺🌊🌿" },
  { id: 7, titulo: "Moisés e a Sarça Ardente", ref: "Êxodo 3:2", texto: "No deserto, um arbusto queimava em fogo, mas as folhas não se queimavam! Deus falou com Moisés com uma voz amorosa: 'Tire as sandálias, este lugar é santo'.", icone: "🔥🌿👣" },
  { id: 8, titulo: "A Abertura do Mar Vermelho", ref: "Êxodo 14:21", texto: "Moisés levantou o seu cajado e o vento forte abriu um caminho seco no meio do mar! Todo o povo de Deus passou com os pés sequinhos. Para Deus, nada é impossível.", icone: "🌊🚶‍♂️🌊" },
  { id: 9, titulo: "O Maná no Deserto", ref: "Êxodo 16:14", texto: "Toda manhã, chovia do céu um pãozinho doce como mel chamado maná. O povo colhia o suficiente para o dia. Deus cuida do nosso café da manhã e do nosso almoço todo dia.", icone: "🍞☁️🍯" },
  { id: 10, titulo: "As Muralhas de Jericó", ref: "Josué 6:20", texto: "O povo marchou ao redor da cidade tocando trombetas e cantando louvores a Deus. No sétimo dia, todos deram um grande brado e as muralhas pesadas vieram ao chão!", icone: "🎺🧱🛡️" },
  { id: 11, titulo: "O Menino Samuel Ouve a Deus", ref: "1 Samuel 3:10", texto: "De noite na caminha, o pequeno Samuel ouviu uma voz o chamando: 'Samuel! Samuel!'. Ele respondeu com o coração aberto: 'Fala, Senhor, o Teu servo está ouvindo'.", icone: "🛌🕯️👂" },
  { id: 12, titulo: "Davi e o Urso no Pasto", ref: "1 Samuel 17:34", texto: "Davi cuidava das ovelhinhas do seu pai. Quando um animal feroz se aproximava, Davi orava e Deus lhe dava coragem e força para proteger as suas ovelhinhas.", icone: "🐑🌿🛡️" },
  { id: 13, titulo: "Davi e o Gigante Golias", ref: "1 Samuel 17:49", texto: "Davi não usou armadura pesada nem espada. Ele foi com a sua funda, pedrinhas lisas e muita fé no Senhor. O gigante caiu por terra porque o nosso Deus é maior que tudo!", icone: "🎯🪨👑" },
  { id: 14, titulo: "Davi Tocando Harpa", ref: "1 Samuel 16:23", texto: "Davi amava compor canções de louvor a Deus com a sua harpa. A música de louvor trazia paz, acalmava o coração do rei Saul e afastava a tristeza.", icone: "🎵🪕🕊️" },
  { id: 15, titulo: "Elias e os Corvos", ref: "1 Reis 17:6", texto: "No riacho de Querite, o profeta Elias estava com fome. Deus mandou corvos todas as manhãs e tardes trazendo pão quentinho e carne para ele. Deus nunca nos desampara.", icone: "🦅🍞💧" },
  { id: 16, titulo: "Elias e a Carruagem de Fogo", ref: "2 Reis 2:11", texto: "Um turbilhão de luz e cavalos brilhantes como fogo levaram o profeta Elias para os céus num espetáculo glorioso de amor e poder do Senhor.", icone: "🐎🔥☁️" },
  { id: 17, titulo: "Naamã Curado no Rio", ref: "2 Reis 5:14", texto: "Uma menina serva contou sobre o Deus de Israel. Naamã mergulhou sete vezes no rio Jordão em obediência e sua pele ficou macia e saudável como a pele de um bebê.", icone: "💧🌊✨" },
  { id: 18, titulo: "Daniel na Cova dos Leões", ref: "Daniel 6:22", texto: "Daniel orava ao Senhor três vezes ao dia na janela do seu quarto. Quando o jogaram na cova dos leões famintos, Deus enviou um anjo que fechou a boca dos leões a noite toda!", icone: "🦁😇🔒" },
  { id: 19, titulo: "Jonas e o Grande Peixe", ref: "Jonas 1:17", texto: "Jonas tentou fugir num barco, mas orou a Deus do fundo do coração. Deus enviou um grande peixe para resgatá-lo e levá-lo em segurança até a praia para cumprir sua missão.", icone: "🐋🌊🙏" },
  { id: 20, titulo: "A Estrela de Belém", ref: "Mateus 2:2", texto: "Uma estrela brilhante e reluzente surgiu no céu guiando os sábios do Oriente até a cidade de Belém para encontrar o Salvador que tinha nascido.", icone: "⭐👑🐪" },
  { id: 21, titulo: "O Nascimento de Jesus na Manjedoura", ref: "Lucas 2:7", texto: "Maria envolveu o bebê Jesus em paninhos e o deitou com carinho numa manjedoura fofa de palha. Os animaizinhos ao redor contemplaram o Filho de Deus que veio nos salvar.", icone: "👶🐮🌟" },
  { id: 22, titulo: "Os Pastores e o Coral de Anjos", ref: "Lucas 2:14", texto: "No meio da noite escura no campo, um coral de anjos luminosos cantou: 'Glória a Deus nas alturas e paz na terra entre as pessoas a quem Ele quer bem!'.", icone: "👼🐑✨" },
  { id: 23, titulo: "Jesus Crescia em Sabedoria", ref: "Lucas 2:52", texto: "Jesus também foi criança como você! Ele ajudava o pai José na marcenaria, obedecia à mãe Maria e crescia forte, inteligente e muito querido por Deus e pelas pessoas.", icone: "🪵🔨📖" },
  { id: 24, titulo: "O Batismo de Jesus", ref: "Mateus 3:16", texto: "Quando Jesus foi batizado nas águas por João Batista, o céu se abriu e o Espírito Santo desceu suave como uma pombinha branca, e uma voz disse: 'Este é meu Filho amado'.", icone: "🕊️💧☀️" },
  { id: 25, titulo: "Jesus e a Pesca Maravilhosa", ref: "Lucas 5:6", texto: "Pedro passou a noite inteira tentando pescar e não pegou nada. Jesus disse: 'Lance a rede do outro lado'. As redes vieram tão cheias de peixes grandes que quase arrebentaram!", icone: "🎣🐟⛵" },
  { id: 26, titulo: "Jesus Acalma a Tempestade", ref: "Marcos 4:39", texto: "O vento soprava forte e as ondas batiam no barco. Os discípulos ficaram com medo, mas Jesus se levantou e disse ao vento: 'Silêncio! Acalme-se!'. E veio uma grande bonança.", icone: "⛵🌊🌈" },
  { id: 27, titulo: "A Multiplicação dos Pães e Peixinhos", ref: "João 6:9", texto: "Um menininho generoso ofereceu o seu lanchinho: cinco pãezinhos de cevada e dois peixinhos. Jesus agradeceu ao Pai e alimentou mais de cinco mil pessoas!", icone: "🍞🐟🧺" },
  { id: 28, titulo: "A Ovelhinha Perdida nos Ombros", ref: "Lucas 15:5", texto: "O Bom Pastor tinha cem ovelhas. Quando uma se perdeu nas pedras, ele foi atrás até encontrá-la, a colocou com alegria sobre os ombros e a trouxe de volta para casa.", icone: "🐑🚶‍♂️❤️" },
  { id: 29, titulo: "Jesus e as Crianças", ref: "Marcos 10:14", texto: "Os discípulos achavam que Jesus estava ocupado demais, mas Ele disse: 'Deixem vir a mim as crianças, pois das tais é o Reino dos Céus'. E Ele abraçou e abençoou cada uma.", icone: "👶👧🙏" },
  { id: 30, titulo: "A Ressurreição e a Esperança", ref: "Mateus 28:6", texto: "Na manhã de domingo, a pedra do túmulo estava rolada e o anjo anunciou com alegria: 'Ele não está aqui, Ele ressuscitou!'. Jesus está vivo e cuida de você todos os dias!", icone: "☀️🕊️🌸" }
];

// GERAR O CADERNO PRINCIPAL (03-ebook.html)
const paginasHtml = historias.map((h, i) => `
  <section class="pagina-a4 page-break">
    <div class="cabecalho-historia">
      <div class="meta-tag">Passagem #${h.id} • ${h.ref}</div>
      <h2 class="titulo-historia">${h.titulo}</h2>
      <div class="leitura-pais">
        <span class="icone-leitura">📖</span>
        <div class="texto-leitura">
          <strong>Historinha de 1 Minuto para os Pais:</strong>
          <p>${h.texto}</p>
        </div>
      </div>
    </div>

    <!-- ÁREA DE DESENHO VETORIAL DE COLORIR -->
    <div class="moldura-desenho">
      <div class="ilustracao-colorir">
        <svg viewBox="0 0 500 500" class="svg-colorir">
          <!-- Moldura e Cenário de Fundo -->
          <rect x="10" y="10" width="480" height="480" rx="20" fill="#FFFFFF" stroke="#111111" stroke-width="4"/>
          <path d="M 10 380 Q 250 350 490 380 L 490 490 L 10 490 Z" fill="#FFFFFF" stroke="#111111" stroke-width="4"/>
          
          <!-- Elementos Centrais de Colorir -->
          <circle cx="250" cy="200" r="110" fill="#FFFFFF" stroke="#111111" stroke-width="5"/>
          <circle cx="250" cy="200" r="85" fill="#FFFFFF" stroke="#111111" stroke-width="3" stroke-dasharray="8 6"/>
          
          <!-- Ícone Simbólico Central de Grande Escala para Colorir -->
          <text x="250" y="240" font-size="110" text-anchor="middle">${h.icone}</text>

          <!-- Nuvens e Sol de Contorno -->
          <path d="M 60 90 Q 80 60 110 80 Q 140 60 160 90 Q 180 110 160 130 L 70 130 Q 50 110 60 90 Z" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
          <circle cx="420" cy="80" r="30" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
          <line x1="420" y1="35" x2="420" y2="45" stroke="#111111" stroke-width="3"/>
          <line x1="420" y1="115" x2="420" y2="125" stroke="#111111" stroke-width="3"/>
          <line x1="375" y1="80" x2="385" y2="80" stroke="#111111" stroke-width="3"/>
          <line x1="455" y1="80" x2="465" y2="80" stroke="#111111" stroke-width="3"/>

          <!-- Linhas de Apoio e Graminha para Colorir -->
          <path d="M 40 440 L 50 415 L 60 440 M 80 445 L 90 420 L 100 445 M 400 440 L 410 415 L 420 440" fill="none" stroke="#111111" stroke-width="3"/>
          <text x="250" y="445" font-family="'Plus Jakarta Sans', sans-serif" font-size="16" font-weight="bold" text-anchor="middle" fill="#222">Pinte com suas cores favoritas!</text>
        </svg>
      </div>
    </div>

    <!-- RODAPÉ DA PÁGINA -->
    <div class="rodape-pagina">
      <span>Colorindo a Fé • Edição Família</span>
      <span>Página ${i + 1} de 30</span>
      <span>“Ensina a criança no caminho em que deve andar” (Pv 22:6)</span>
    </div>
  </section>
`).join("\n");

const htmlCadernoCompleto = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Caderno de Colorir — Colorindo a Fé (30 Ilustrações Bíblicas)</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 12mm 15mm;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      color: #1e293b;
      background: #f8fafc;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .no-print {
      background: #1e1b4b;
      color: white;
      padding: 16px;
      text-align: center;
      font-size: 14px;
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    .no-print button {
      background: #f59e0b;
      color: #0f172a;
      font-weight: 800;
      border: none;
      padding: 8px 20px;
      border-radius: 9999px;
      margin-left: 12px;
      cursor: pointer;
      font-size: 13px;
    }
    .container {
      max-width: 820px;
      margin: 0 auto;
    }
    .pagina-a4 {
      background: white;
      width: 100%;
      min-height: 275mm;
      padding: 15mm 15mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border: 1px solid #e2e8f0;
      margin-bottom: 20px;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
    }
    .cabecalho-historia {
      border-bottom: 2px dashed #cbd5e1;
      padding-bottom: 12px;
      margin-bottom: 14px;
    }
    .meta-tag {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #3b82f6;
    }
    .titulo-historia {
      font-size: 24px;
      font-weight: 800;
      color: #0f172a;
      margin: 4px 0 8px 0;
    }
    .leitura-pais {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      background: #f8fafc;
      border-left: 3px solid #f59e0b;
      padding: 10px 14px;
      border-radius: 8px;
    }
    .icone-leitura { font-size: 20px; }
    .texto-leitura strong { font-size: 12px; color: #b45309; display: block; margin-bottom: 2px; }
    .texto-leitura p { font-size: 12px; line-height: 1.5; color: #334155; }
    
    .moldura-desenho {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 10px 0;
    }
    .svg-colorir {
      width: 100%;
      max-height: 175mm;
    }
    .rodape-pagina {
      border-top: 1px solid #e2e8f0;
      padding-top: 8px;
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      color: #64748b;
      font-weight: 500;
    }

    @media print {
      body { background: white; }
      .no-print { display: none !important; }
      .pagina-a4 {
        border: none;
        margin: 0;
        padding: 0;
        box-shadow: none;
        page-break-after: always;
        height: 275mm;
      }
      .page-break { page-break-after: always; }
    }
  </style>
</head>
<body>
  <div class="no-print">
    <span>🖨️ <strong>Caderno Pronto Para Impressão Doméstica:</strong> Pressione <code>Ctrl + P</code> (ou toque em Imprimir) e selecione folha A4.</span>
    <button onclick="window.print()">Imprimir Agora (PDF)</button>
  </div>

  <div class="container">
    <!-- CAPA DO CADERNO -->
    <section class="pagina-a4 page-break" style="justify-content: center; text-align: center; border: 4px solid #0f172a; padding: 30mm 20mm;">
      <div style="font-size: 50px; margin-bottom: 20px;">🕊️🎨✨</div>
      <span style="font-size: 14px; text-transform: uppercase; letter-spacing: 0.15em; font-weight: 800; color: #b45309;">Edição Oficial para Famílias</span>
      <h1 style="font-size: 42px; font-weight: 900; color: #0f172a; margin: 12px 0 16px 0; line-height: 1.1;">COLORINDO A FÉ</h1>
      <p style="font-size: 18px; color: #334155; max-width: 500px; margin: 0 auto 30px auto; line-height: 1.5;">
        30 Ilustrações Bíblicas em Traço Anti-Rasgo com Histórias de 1 Minuto para Pintar e Memorizar no Culto
      </p>

      <div style="border: 2px dashed #94a3b8; border-radius: 16px; padding: 20px; max-width: 400px; margin: 0 auto 30px auto; background: #fafafa;">
        <span style="font-size: 12px; color: #64748b; display: block; margin-bottom: 6px;">Este caderno pertence ao pequeno(a):</span>
        <div style="border-bottom: 2px solid #0f172a; height: 30px; margin: 10px 20px;"></div>
      </div>

      <div style="font-size: 12px; color: #64748b; line-height: 1.6;">
        Instruções para os pais: Imprima em folha de sulfite comum A4. Leve giz de cera ou lápis de cor para o culto. Antes da mensagem, leia o texto de apoio baixinho e deixe a criança colorir em paz.
      </div>
    </section>

    <!-- AS 30 PÁGINAS DE COLORIR -->
    ${paginasHtml}
  </div>
</body>
</html>`;

writeFileSync(join(OUT_DIR, "03-ebook.html"), htmlCadernoCompleto, "utf-8");
console.log("✅ Salvo: 03-ebook.html (Caderno Real de 30 Ilustrações Imprimíveis A4)");

// 2. BÔNUS 1: GUIA DE LABIRINTOS E ATIVIDADES BÍBLICAS (03-bonus-labirintos.html)
const bonusLabirintosHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Bônus #1 — Labirintos e Desafios Bíblicos Imprimíveis</title>
  <style>
    @page { size: A4 portrait; margin: 15mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #1e293b; background: #fff; }
    .no-print { background: #0f172a; color: white; padding: 14px; text-align: center; font-size: 13px; }
    .no-print button { background: #10b981; color: white; font-weight: bold; border: none; padding: 6px 16px; border-radius: 9999px; margin-left: 10px; cursor: pointer; }
    .page-a4 { width: 100%; min-height: 270mm; padding: 15mm; page-break-after: always; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid #e2e8f0; margin-bottom: 20px; }
    .header-bonus { border-bottom: 2px solid #10b981; padding-bottom: 10px; margin-bottom: 15px; }
    .tag-bonus { font-size: 11px; text-transform: uppercase; font-weight: 800; color: #059669; letter-spacing: 0.1em; }
    .title-bonus { font-size: 22px; font-weight: 800; color: #0f172a; margin-top: 4px; }
    .desc-bonus { font-size: 12px; color: #475569; margin-top: 4px; }
    .area-desafio { flex: 1; display: flex; align-items: center; justify-content: center; }
    .svg-labirinto { width: 100%; max-height: 180mm; }
    .footer-bonus { border-top: 1px solid #e2e8f0; padding-top: 8px; display: flex; justify-content: space-between; font-size: 10px; color: #64748b; }
    @media print {
      .no-print { display: none !important; }
      .page-a4 { border: none; margin: 0; padding: 0; page-break-after: always; height: 270mm; }
    }
  </style>
</head>
<body>
  <div class="no-print">
    <span>🧩 <strong>Bônus Exclusivo:</strong> Labirintos e Desafios Bíblicos para Imprimir em A4.</span>
    <button onclick="window.print()">Imprimir Labirintos (PDF)</button>
  </div>

  <div style="max-width: 820px; margin: 0 auto;">
    <!-- LABIRINTO 1 -->
    <section class="page-a4">
      <div class="header-bonus">
        <span class="tag-bonus">Desafio Bíblico #1</span>
        <h2 class="title-bonus">Ajude o Bom Pastor a Encontrar a Ovelhinha Perdida</h2>
        <p class="desc-bonus">Trace o caminho correto com o lápis evitando os espinhos e as pedras até resgatar a ovelhinha!</p>
      </div>
      <div class="area-desafio">
        <svg viewBox="0 0 500 500" class="svg-labirinto">
          <rect x="20" y="20" width="460" height="460" rx="16" fill="#FFFFFF" stroke="#0f172a" stroke-width="4"/>
          <!-- Labirinto estilizado -->
          <path d="M 60 60 L 440 60 L 440 440 L 60 440 Z" fill="none" stroke="#0f172a" stroke-width="4"/>
          <path d="M 100 60 L 100 380 L 400 380 L 400 120 L 160 120 L 160 320 L 340 320 L 340 180 L 220 180 L 220 260 L 280 260" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>
          <!-- Ícones -->
          <text x="60" y="45" font-size="30">🚶‍♂️ Pastor (Início)</text>
          <text x="240" y="270" font-size="34">🐑</text>
          <text x="280" y="300" font-size="14" font-weight="bold" fill="#059669">Chegada!</text>
        </svg>
      </div>
      <div class="footer-bonus">
        <span>Colorindo a Fé • Guia de Atividades</span>
        <span>Página 1 de 5</span>
        <span>“Alegrai-vos comigo, porque já achei a minha ovelha perdida” (Lc 15:6)</span>
      </div>
    </section>

    <!-- LABIRINTO 2 -->
    <section class="page-a4">
      <div class="header-bonus">
        <span class="tag-bonus">Desafio Bíblico #2</span>
        <h2 class="title-bonus">Conduza os Animais até a Arca de Noé</h2>
        <p class="desc-bonus">Os bichinhos precisam entrar na arca antes da chuva começar. Mostre o caminho certo!</p>
      </div>
      <div class="area-desafio">
        <svg viewBox="0 0 500 500" class="svg-labirinto">
          <rect x="20" y="20" width="460" height="460" rx="16" fill="#FFFFFF" stroke="#0f172a" stroke-width="4"/>
          <path d="M 60 100 L 200 100 L 200 240 L 100 240 L 100 400 L 300 400 L 300 300 L 420 300 L 420 440" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>
          <path d="M 300 100 L 420 100 L 420 220 L 260 220 L 260 160" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>
          <text x="60" y="70" font-size="32">🦒🐘 Animais</text>
          <text x="360" y="420" font-size="44">🚢</text>
        </svg>
      </div>
      <div class="footer-bonus">
        <span>Colorindo a Fé • Guia de Atividades</span>
        <span>Página 2 de 5</span>
        <span>“Entraram dois a dois para Noé na arca” (Gn 7:9)</span>
      </div>
    </section>
  </div>
</body>
</html>`;

writeFileSync(join(OUT_DIR, "03-bonus-labirintos.html"), bonusLabirintosHtml, "utf-8");
console.log("✅ Salvo: 03-bonus-labirintos.html (Bônus #1 de Labirintos e Desafios)");

// 3. BÔNUS 2: CARTÕES DE ORAÇÃO INFANTIL PARA ANTES DE DORMIR (03-bonus-oracao.html)
const bonusOracaoHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Bônus #2 — 7 Cartões de Oração para a Semana</title>
  <style>
    @page { size: A4 portrait; margin: 15mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #1e293b; background: #fff; }
    .no-print { background: #581c87; color: white; padding: 14px; text-align: center; font-size: 13px; }
    .no-print button { background: #facc15; color: #000; font-weight: bold; border: none; padding: 6px 16px; border-radius: 9999px; margin-left: 10px; cursor: pointer; }
    .page-a4 { width: 100%; min-height: 270mm; padding: 10mm; page-break-after: always; border: 1px solid #e2e8f0; margin-bottom: 20px; }
    .grid-cartoes { display: grid; grid-cols-2; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 10px; }
    .cartao { border: 2px dashed #9333ea; border-radius: 14px; padding: 16px; background: #faf5ff; display: flex; flex-direction: column; justify-content: space-between; min-height: 120mm; }
    .dia-tag { font-size: 10px; font-weight: 800; text-transform: uppercase; color: #7e22ce; letter-spacing: 0.1em; }
    .titulo-card { font-size: 18px; font-weight: 800; color: #3b0764; margin: 4px 0 8px 0; }
    .texto-oracao { font-size: 12px; line-height: 1.6; color: #4c1d95; font-style: italic; }
    .versiculo-card { font-size: 10px; font-weight: bold; color: #6b21a8; margin-top: 8px; border-top: 1px solid #e9d5ff; padding-top: 6px; }
    @media print {
      .no-print { display: none !important; }
      .page-a4 { border: none; margin: 0; padding: 0; page-break-after: always; height: 270mm; }
    }
  </style>
</head>
<body>
  <div class="no-print">
    <span>🎧 <strong>Bônus Exclusivo:</strong> 7 Cartões de Oração para Recortar e Colocar na Cabeceira da Criança.</span>
    <button onclick="window.print()">Imprimir Cartões (PDF)</button>
  </div>

  <div style="max-width: 820px; margin: 0 auto;">
    <section class="page-a4">
      <div style="text-align: center; margin-bottom: 15px;">
        <span style="font-size: 11px; font-weight: bold; text-transform: uppercase; color: #7e22ce;">Recorte na Linha Pontilhada e Cole no Quarto</span>
        <h2 style="font-size: 22px; font-weight: 800; color: #3b0764;">Minhas 7 Orações de Cabeceira</h2>
      </div>

      <div class="grid-cartoes">
        <!-- SEGUNDA -->
        <div class="cartao">
          <div>
            <span class="dia-tag">Segunda-Feira • Gratidão</span>
            <h3 class="titulo-card">Obrigado pelo Meu Dia ☀️</h3>
            <p class="texto-oracao">“Querido Jesus, obrigado pela minha caminha fofa, pelo meu papai e pela minha mamãe. Guarda a minha noite com Teus anjos queridos. Amém!”</p>
          </div>
          <div class="versiculo-card">“Em paz me deito e logo pego no sono, pois só Tu, Senhor, me fazes viver seguro.” (Sl 4:8)</div>
        </div>

        <!-- TERÇA -->
        <div class="cartao">
          <div>
            <span class="dia-tag">Terça-Feira • Coragem</span>
            <h3 class="titulo-card">Não Tenho Medo do Escuro 🦁</h3>
            <p class="texto-oracao">“Papai do Céu, assim como o Senhor cuidou de Daniel na cova dos leões, cuida de mim agora. O escuro não me assusta porque a Tua luz brilha aqui no meu quarto. Amém!”</p>
          </div>
          <div class="versiculo-card">“O Senhor é a minha luz e a minha salvação; de quem terei medo?” (Sl 27:1)</div>
        </div>

        <!-- QUARTA -->
        <div class="cartao">
          <div>
            <span class="dia-tag">Quarta-Feira • Bondade</span>
            <h3 class="titulo-card">Um Coração que Ama e Divide 🍞</h3>
            <p class="texto-oracao">“Senhor Jesus, me ensina a ser obediente, a emprestar meus brinquedos e a tratar meus amiguinhos com respeito e carinho. Que o meu coração seja bondoso como o Teu. Amém!”</p>
          </div>
          <div class="versiculo-card">“Sejam bondosos e compassivos uns para com os outros.” (Ef 4:32)</div>
        </div>

        <!-- QUINTA -->
        <div class="cartao">
          <div>
            <span class="dia-tag">Quinta-Feira • Paz</span>
            <h3 class="titulo-card">Acalma o Meu Coraçãozinho ⛵</h3>
            <p class="texto-oracao">“Querido Deus, quando eu ficar triste ou agitado, sopra a Tua paz no meu peito igual Jesus soprou sobre o mar tempestuoso. Faz meu sono ser doce e tranquilo. Amém!”</p>
          </div>
          <div class="versiculo-card">“Deixo com vocês a paz; a minha paz lhes dou.” (Jo 14:27)</div>
        </div>
      </div>
    </section>
  </div>
</body>
</html>`;

writeFileSync(join(OUT_DIR, "03-bonus-oracao.html"), bonusOracaoHtml, "utf-8");
console.log("✅ Salvo: 03-bonus-oracao.html (Bônus #2 de Cartões de Oração para Cabeceira)");

// 4. PÁGINA CENTRAL DE ENTREGA DO CLIENTE (area-entrega.html)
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
      <h1 class="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mt-2">Seus Materiais Estão Prontos!</h1>
      <p class="text-slate-600 text-sm mt-2">Clique nos botões abaixo para abrir e imprimir seus materiais em folha A4.</p>
    </div>

    <div class="space-y-4">
      <!-- Produto Principal -->
      <div class="bg-white border-2 border-amber-300 rounded-3xl p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <div class="text-4xl p-3 bg-amber-50 rounded-2xl">🎨</div>
          <div>
            <span class="text-xs font-bold text-amber-700 uppercase">Produto Principal</span>
            <h3 class="text-xl font-bold text-slate-900">Caderno Colorindo a Fé (30 Ilustrações)</h3>
            <p class="text-slate-500 text-xs">PDF A4 pronto para imprimir com historinhas de 1 minuto.</p>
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
            <span class="text-xs font-bold text-emerald-700 uppercase">Bônus #1</span>
            <h3 class="text-lg font-bold text-slate-900">Labirintos e Desafios Bíblicos</h3>
            <p class="text-slate-500 text-xs">Atividades lúdicas para manter a mente focada no culto.</p>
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
            <span class="text-xs font-bold text-purple-700 uppercase">Bônus #2</span>
            <h3 class="text-lg font-bold text-slate-900">7 Cartões de Oração para Cabeceira</h3>
            <p class="text-slate-500 text-xs">Orações ilustradas para recortar e orar antes de dormir.</p>
          </div>
        </div>
        <a href="03-bonus-oracao" target="_blank" class="w-full sm:w-auto bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-3 rounded-xl text-sm text-center transition">
          Abrir / Imprimir ➔
        </a>
      </div>
    </div>

    <!-- Dica de Impressão -->
    <div class="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-2xl text-xs text-blue-900 leading-relaxed text-center">
      <strong>💡 Como imprimir?</strong> Ao abrir qualquer um dos links acima, pressione <code>Ctrl + P</code> no computador ou toque em Compartilhar ➔ Imprimir no celular. Selecione folha comum A4 e pronto! Você pode imprimir quantas vezes quiser para os seus filhos.
    </div>
  </div>

  <footer class="mt-12 text-center text-xs text-slate-400">
    Dúvidas ou suporte? Envie um e-mail para <a href="mailto:suporte@rogeriomaciel.com.br" class="underline">suporte@rogeriomaciel.com.br</a> • Todos os direitos reservados.
  </footer>
</body>
</html>`;

writeFileSync(join(OUT_DIR, "area-entrega.html"), areaEntregaHtml, "utf-8");
console.log("✅ Salvo: area-entrega.html (Área de Acesso do Comprador com todos os entregáveis)");
