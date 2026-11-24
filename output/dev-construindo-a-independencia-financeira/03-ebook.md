```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DevFIRE: Construindo o Capital As Code e a Independência Financeira Tech</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap');

    :root {
      --primary: #2563eb;
      --primary-dark: #1d4ed8;
      --primary-light: #eff6ff;
      --secondary: #0f172a;
      --accent-green: #10b981;
      --accent-green-bg: #ecfdf5;
      --accent-amber: #f59e0b;
      --accent-amber-bg: #fffbeb;
      --accent-red: #ef4444;
      --accent-red-bg: #fef2f2;
      --text-main: #1e293b;
      --text-muted: #64748b;
      --bg-page: #0b0f19;
      --card-bg: #ffffff;
      --border-color: #e2e8f0;
      --code-bg: #0f172a;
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
      padding: 40px 16px;
    }

    .book-container {
      max-width: 900px;
      margin: 0 auto;
      background: var(--card-bg);
      border-radius: 20px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    /* CAPA */
    .cover {
      background: linear-gradient(135deg, #090d16 0%, #0f172a 45%, #1e3a8a 100%);
      color: #ffffff;
      padding: 100px 56px 84px 56px;
      text-align: left;
      position: relative;
      border-bottom: 4px solid var(--primary);
    }

    .cover-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(37, 99, 235, 0.2);
      border: 1px solid rgba(147, 197, 253, 0.3);
      padding: 6px 16px;
      border-radius: 9999px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: #93c5fd;
      margin-bottom: 24px;
    }

    .cover-badge::before {
      content: "";
      width: 8px;
      height: 8px;
      background: #10b981;
      border-radius: 50%;
      box-shadow: 0 0 10px #10b981;
    }

    .cover h1 {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 44px;
      line-height: 1.15;
      font-weight: 700;
      margin-bottom: 22px;
      letter-spacing: -1px;
    }

    .cover h1 span.highlight {
      background: linear-gradient(90deg, #60a5fa 0%, #34d399 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .cover p.subtitle {
      font-size: 18px;
      line-height: 1.6;
      color: #cbd5e1;
      max-width: 720px;
      margin-bottom: 40px;
    }

    .cover-terminal {
      background: rgba(0, 0, 0, 0.5);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 10px;
      padding: 14px 20px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 13px;
      color: #94a3b8;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .cover-terminal span.success {
      color: #34d399;
    }

    /* CORPO */
    .content {
      padding: 56px 64px;
    }

    /* SUMÁRIO */
    .toc {
      background: #f8fafc;
      border: 1px solid var(--border-color);
      border-radius: 14px;
      padding: 32px 36px;
      margin-bottom: 52px;
    }

    .toc h2 {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 20px;
      font-weight: 700;
      color: var(--secondary);
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      gap: 10px;
      border-bottom: 2px solid var(--border-color);
      padding-bottom: 12px;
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
      align-items: center;
      font-size: 15px;
      font-weight: 500;
      color: #334155;
    }

    .toc li span.ch-num {
      font-family: 'JetBrains Mono', monospace;
      font-weight: 700;
      color: var(--primary);
      margin-right: 10px;
      font-size: 14px;
    }

    .toc li span.dots {
      flex: 1;
      border-bottom: 1px dotted #cbd5e1;
      margin: 0 12px;
    }

    /* CAPÍTULOS */
    .chapter {
      margin-bottom: 56px;
      padding-bottom: 44px;
      border-bottom: 1px solid var(--border-color);
    }

    .chapter:last-of-type {
      border-bottom: none;
    }

    .chapter-tag {
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
      font-weight: 700;
      color: var(--primary);
      text-transform: uppercase;
      letter-spacing: 1.2px;
      margin-bottom: 8px;
    }

    h2.chapter-title {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 28px;
      font-weight: 700;
      color: var(--secondary);
      line-height: 1.3;
      margin-bottom: 22px;
      letter-spacing: -0.5px;
    }

    h3 {
      font-size: 19px;
      font-weight: 700;
      color: var(--secondary);
      margin: 32px 0 14px 0;
    }

    p {
      margin-bottom: 18px;
      color: #334155;
      font-size: 16px;
      line-height: 1.7;
    }

    /* BOXES DE ENGENHARIA */
    .box {
      border-radius: 12px;
      padding: 22px 26px;
      margin: 28px 0;
      font-size: 15px;
      line-height: 1.65;
    }

    .box-danger {
      background-color: var(--accent-red-bg);
      border-left: 4px solid var(--accent-red);
      color: #991b1b;
    }

    .box-danger strong {
      color: #7f1d1d;
      display: block;
      margin-bottom: 6px;
      font-size: 14px;
      font-family: 'JetBrains Mono', monospace;
      text-transform: uppercase;
    }

    .box-arch {
      background-color: var(--primary-light);
      border-left: 4px solid var(--primary);
      color: #1e3a8a;
    }

    .box-arch strong {
      color: #1d4ed8;
      display: block;
      margin-bottom: 6px;
      font-size: 14px;
      font-family: 'JetBrains Mono', monospace;
      text-transform: uppercase;
    }

    .box-metric {
      background-color: var(--accent-green-bg);
      border-left: 4px solid var(--accent-green);
      color: #065f46;
    }

    .box-metric strong {
      color: #047857;
      display: block;
      margin-bottom: 6px;
      font-size: 14px;
      font-family: 'JetBrains Mono', monospace;
      text-transform: uppercase;
    }

    /* PILARES ARQUITETURA */
    .arch-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: 16px;
      margin: 24px 0 32px 0;
    }

    .arch-card {
      background: #f8fafc;
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 22px;
    }

    .arch-card .icon {
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
      font-weight: 700;
      background: #e2e8f0;
      color: var(--secondary);
      padding: 4px 10px;
      border-radius: 6px;
      display: inline-block;
      margin-bottom: 14px;
    }

    .arch-card h4 {
      font-size: 17px;
      font-weight: 700;
      color: var(--secondary);
      margin-bottom: 10px;
    }

    .arch-card p {
      font-size: 14px;
      color: #64748b;
      margin-bottom: 0;
    }

    /* PSEUDOCÓDIGO & SCHEMA */
    .code-block {
      background: var(--code-bg);
      border-radius: 10px;
      padding: 20px 24px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 13.5px;
      color: #e2e8f0;
      overflow-x: auto;
      margin: 24px 0;
      line-height: 1.6;
      border: 1px solid #1e293b;
    }

    .code-block .keyword { color: #f43f5e; font-weight: 600; }
    .code-block .fun