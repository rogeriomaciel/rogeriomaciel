```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Culto em Paz: O Guia Definitivo do Método Foco Reverente 3C™</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,400&display=swap');

    :root {
      --primary: #2563eb;
      --primary-dark: #1d4ed8;
      --primary-light: #eff6ff;
      --accent: #d97706;
      --accent-light: #fef3c7;
      --text-main: #1e293b;
      --text-muted: #64748b;
      --border-soft: #e2e8f0;
      --bg-page: #f8fafc;
      --bg-card: #ffffff;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background-color: var(--bg-page);
      color: var(--text-main);
      line-height: 1.68;
      font-size: 16px;
      -webkit-font-smoothing: antialiased;
    }

    .book-wrapper {
      max-width: 880px;
      margin: 40px auto;
      background: var(--bg-card);
      border-radius: 16px;
      box-shadow: 0 12px 35px -8px rgba(15, 23, 42, 0.08), 0 4px 6px -2px rgba(15, 23, 42, 0.03);
      border: 1px solid var(--border-soft);
      overflow: hidden;
    }

    /* CAPA EDITORIAL */
    .cover {
      background: linear-gradient(145deg, #0f172a 0%, #1e3a8a 65%, #2563eb 100%);
      color: #ffffff;
      padding: 96px 48px 84px 48px;
      text-align: center;
      position: relative;
    }

    .cover-tag {
      display: inline-block;
      background: rgba(255, 255, 255, 0.12);
      border: 1px solid rgba(255, 255, 255, 0.25);
      backdrop-filter: blur(8px);
      padding: 6px 18px;
      border-radius: 9999px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      color: #93c5fd;
      margin-bottom: 28px;
    }

    .cover h1 {
      font-size: 40px;
      line-height: 1.15;
      font-weight: 800;
      margin-bottom: 22px;
      letter-spacing: -0.8px;
    }

    .cover h1 span.gold {
      color: #fcd34d;
    }

    .cover p.subtitle {
      font-size: 18px;
      line-height: 1.55;
      color: #e2e8f0;
      max-width: 680px;
      margin: 0 auto 36px auto;
      font-weight: 400;
    }

    .cover-meta {
      border-top: 1px solid rgba(255, 255, 255, 0.16);
      padding-top: 24px;
      font-size: 14px;
      color: #cbd5e1;
      display: flex;
      justify-content: space-between;
      max-width: 620px;
      margin: 0 auto;
    }

    /* CORPO DO E-BOOK */
    .content {
      padding: 56px 64px;
    }

    /* SUMÁRIO EXECUTIVO */
    .toc {
      background: #f8fafc;
      border: 1px solid var(--border-soft);
      border-radius: 12px;
      padding: 32px 36px;
      margin-bottom: 48px;
    }

    .toc h2 {
      font-size: 20px;
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 18px;
      padding-bottom: 10px;
      border-bottom: 2px solid var(--border-soft);
    }

    .toc ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .toc li {
      display: flex;
      justify-content: space-between;
      font-size: 15px;
      font-weight: 500;
      color: #334155;
    }

    .toc li span.num {
      font-weight: 700;
      color: var(--primary);
      margin-right: 8px;
    }

    /* CAPÍTULOS */
    .chapter {
      margin-bottom: 52px;
      padding-bottom: 44px;
      border-bottom: 1px solid var(--border-soft);
    }

    .chapter:last-of-type {
      border-bottom: none;
    }

    .chapter-eyebrow {
      font-size: 13px;
      font-weight: 800;
      color: var(--primary);
      text-transform: uppercase;
      letter-spacing: 1.2px;
      margin-bottom: 8px;
    }

    h2.chapter-title {
      font-size: 28px;
      font-weight: 800;
      color: #0f172a;
      line-height: 1.25;
      margin-bottom: 20px;
      letter-spacing: -0.4px;
    }

    h3 {
      font-size: 20px;
      font-weight: 700;
      color: #1e293b;
      margin: 28px 0 12px 0;
      line-height: 1.35;
    }

    p {
      margin-bottom: 18px;
      color: #334155;
      font-size: 16px;
    }

    /* BOXES DE DESTAQUE */
    .box {
      border-radius: 10px;
      padding: 22px 26px;
      margin: 28px 0;
      font-size: 15px;
      line-height: 1.6;
    }

    .box-pain {
      background-color: #fef2f2;
      border-left: 4px solid #ef4444;
      color: #991b1b;
    }

    .box-pain strong {
      color: #7f1d1d;
      display: block;
      margin-bottom: 6px;
      font-size: 15px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .box-method {
      background-color: var(--primary-light);
      border-left: 4px solid var(--primary);
      color: #1e3a8a;
    }

    .box-method strong {
      color: #1d4ed8;
      display: block;
      margin-bottom: 6px;
      font-size: 15px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .box-alert {
      background-color: var(--accent-light);
      border-left: 4px solid var(--accent);
      color: #92400e;
    }

    .box-alert strong {
      color: #78350f;
      display: block;
      margin-bottom: 6px;
      font-size: 15px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    /* PILARES 3C EM GRID */
    .pillar-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px;
      margin: 24px 0 32px 0;
    }

    .pillar-card {
      background: #f8fafc;
      border: 1px solid var(--border-soft);
      border-radius: 12px;
      padding: 22px;
      transition: all 0.2s ease;
    }

    .pillar-badge {
      display: inline-block;
      background: #dbeafe;
      color: var(--primary);
      font-size: 12px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 6px;
      margin-bottom: 12px;
      text-transform: uppercase;
    }

    .pillar-card h4 {
      font-size: 17px;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 8px;
    }

    .pillar-card p {
      font-size: 14px;
      color: #475569;
      margin-bottom: 0;
      line-height: 1.55;
    }

    /* CHECKLISTS E PASSOS */
    .step-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin: 24px 0;
    }

    .step-list li {
      display: flex;
      align-items: flex-start;
      gap: 14px;
    }

    .step-number {
      width: 28px;
      height: 28px;
      background: var(--primary);
      color: #ffffff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 13px;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .step-text h4 {
      font-size: 16px;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 4px;
    }

    .step-text p {
      font-size: 15px;
      color: #475569;
      margin-bottom: 0;
    }

    /* DEPOIMENTOS */
    .quote-box {
      background: #fafafa;
      border: 1px solid var(--border-soft);
      border-radius: 12px;
      padding: 24px 28px;
      margin: 26px 0;
      font-style: italic;
    }

    .quote-box p {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 16px;
      color: #334155;
      margin-bottom: 12px;
    }

    .quote-author {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-style: normal;
      font-weight: 700;
      font-size: 14px;
      color: #0f172a;
      text-align: right;
    }

    /* SEÇÃO DA OFERTA */
    .offer-box {
      background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
      border: 2px dashed #2563eb;
      border-radius: 16px;
      padding: 44px 38px;
      margin-top: 48px;
      text-align: center;
    }

    .offer-pill {
      display: inline-block;
      background: #2563