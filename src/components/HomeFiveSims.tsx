import { Locale, i18nContent } from '../config/i18n.content';
import { ArrowRightIcon, ExternalLinkIcon } from './Icons';

export function HomeFiveSims({ locale = 'pt' }: { locale?: Locale }) {
  const t = i18nContent[locale];
  const isEn = locale === 'en';

  const whatsappUrl = `https://wa.me/${t.profile.whatsappDigits}?text=${encodeURIComponent(
    isEn
      ? 'Hello Rogério! I saw your site and would like to discuss my current system bottleneck.'
      : 'Olá Rogério! Vi seu site e quero conversar sobre o meu cenário atual.'
  )}`;

  const doors = isEn
    ? [
        {
          num: '01',
          title: 'A website that brings zero leads',
          pain: 'You paid for a site, yet people searching for your service on Google land on competitors — or bounce because pages load too slowly.',
          action: 'See how fast pages capture demand',
          href: '/en/architecture/',
        },
        {
          num: '02',
          title: 'Leads cooling down on WhatsApp',
          pain: 'Quote requests wait because your team is busy — and you do not trust a generic chatbot that might invent prices or lose context.',
          action: 'See controlled WhatsApp AI',
          href: '/en/ai-systems/',
        },
        {
          num: '03',
          title: 'Ad spend with no revenue visibility',
          pain: 'You pay for ads every month and get click reports, but cannot trace which campaigns actually turned into fast replies and paid jobs.',
          action: 'See live systems in production',
          href: '/en/cases/',
        },
      ]
    : [
        {
          num: '01',
          title: 'Site bonito que não traz ninguém',
          pain: 'Você pagou por um site, mas quem procura o seu serviço no Google cai no concorrente — ou fecha a página porque demora para abrir.',
          action: 'Ver como destravar busca no Google',
          href: '/pt/arquitetura/',
        },
        {
          num: '02',
          title: 'Cliente esfriando no WhatsApp',
          pain: 'O orçamento chega e demora para ser respondido porque a equipe está ocupada — e você tem medo de colocar um robô que responda besteira.',
          action: 'Ver IA que não inventa preço',
          href: '/pt/ia-em-producao/',
        },
        {
          num: '03',
          title: 'Anúncio caro sem saber o retorno',
          pain: 'Você investe todo mês em tráfego pago, vê relatório de cliques, mas não sabe qual anúncio realmente virou serviço pago no caixa.',
          action: 'Ver sistemas rodando ao vivo',
          href: '/pt/cases/',
        },
      ];

  const faqs = isEn
    ? [
        {
          q: 'How does working with you actually start?',
          a: 'You send a short WhatsApp message explaining your bottleneck. In 5 minutes I tell you honestly whether you need architecture work, a targeted fix, or nothing at all.',
        },
        {
          q: 'Do you work with non-technical business owners or only engineering teams?',
          a: 'Both. For business owners I deliver turnkey operations (fast pages, WhatsApp AI, lead tracking). For CTOs and tech teams I architect and ship microservices, transpilers, and telemetry.',
        },
        {
          q: 'What makes your AI different from standard chatbots?',
          a: 'Instead of an unconstrained prompt, my agents run on Finite State Machines (FSM) with atomic locks and strict business rules — zero invented prices and zero duplicate replies.',
        },
        {
          q: 'Do you take international contracts?',
          a: 'Yes. I work remotely with companies in Brazil, the US, and Europe — both direct contracts and via Upwork.',
        },
      ]
    : [
        {
          q: 'Como funciona na prática quando eu chamo no WhatsApp?',
          a: 'Você me manda 3 linhas sobre o seu cenário atual. Em poucos minutos eu olho o gargalo e te digo com franqueza se faz sentido mexer e qual é o caminho mais simples.',
        },
        {
          q: 'Você atende empresário que não entende de código ou só times de TI?',
          a: 'Os dois. Para empresários, entrego a operação rodando (site rápido, IA no WhatsApp e medição de anúncios). Para times técnicos, atuo direto na arquitetura e no código em produção.',
        },
        {
          q: 'Por que a sua IA não inventa preço ou informação errada?',
          a: 'Porque ela não roda solta em um prompt genérico. Uso Máquinas de Estados Finitos (FSM) e travas atômicas que obrigam a IA a seguir as regras reais do seu negócio.',
        },
        {
          q: 'Quanto custa e qual é o formato de trabalho?',
          a: 'Depende do escopo: pode ser um diagnóstico pontual, uma migração fechada ou acompanhamento contínuo. Definimos tudo de forma transparente antes de começar qualquer trabalho.',
        },
      ];

  return (
    <>
      {/* SIM 2: WHO IS BEHIND IT + RADICAL HONESTY */}
      <section className="py-14 border-b border-white/[0.08] bg-[#090D16]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
              {isEn ? 'Why Trust This Work' : 'Quem Está Por Trás'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              {isEn
                ? 'Not a weekend prompt wrapper. Two decades of real systems.'
                : 'Não é experimento de fim de semana. São 20+ anos em produção.'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[#07090E] border border-white/[0.08] space-y-2">
              <div className="text-xs font-mono text-emerald-400">UFPB • CNPq / FINEP</div>
              <h3 className="text-base font-bold text-white">
                {isEn ? 'Real-Time Engineering Since 2001' : 'Tempo Real & Pesquisa Desde 2001'}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {isEn
                  ? 'B.S. in Computer Science and CNPq scholar building industrial telemetry showcased at Rio Oil & Gas. That means your system is engineered for stability, not guesswork.'
                  : 'Ciência da Computação pela UFPB e pesquisador CNPq/FINEP em telemetria industrial. Isso significa engenharia de verdade por trás da sua operação, sem improviso.'}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#07090E] border border-white/[0.08] space-y-2">
              <div className="text-xs font-mono text-cyan-400">NEOWAY • TRAFFEGA • SEFAZ</div>
              <h3 className="text-base font-bold text-white">
                {isEn ? 'M&A Exit & C-Level Execution' : 'M&A, Head de Engenharia & CTO'}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {isEn
                  ? 'Built software acquired by Latin America’s largest Big Data company (Neoway) and served as CTO. That means technology aligned with cash flow and margin.'
                  : 'Software próprio adquirido pela Neoway, liderança como Head de Aplicação Digital e ex-CTO. Isso significa tecnologia pensada para dar margem e lucro, não só código.'}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#07090E] border border-white/[0.08] space-y-2">
              <div className="text-xs font-mono text-emerald-400">2026 PRODUCTION</div>
              <h3 className="text-base font-bold text-white">
                {isEn ? 'Direct Hands-On Builder (40+ Repos)' : 'Mão na Massa Diária (40+ Repos)'}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {isEn
                  ? 'Active builder shipping live SaaS, AI FSMs, and Fastify transpilers in 2026. That means you talk directly to the person writing and shipping your solution.'
                  : 'Código vivo em produção toda semana. Isso significa que você conversa direto com quem projeta e coloca o sistema no ar — sem repassar seu projeto para terceiros.'}
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] text-xs sm:text-sm text-slate-300">
            <strong className="text-emerald-400 font-mono">
              {isEn ? 'Straight talk: ' : 'Transparência direta: '}
            </strong>
            {isEn
              ? 'I do not sell one-size-fits-all packages or AI hype. If your bottleneck only needs a simple fix in your existing setup, I will tell you upfront.'
              : 'Não vendo pacote pronto nem promessa mágica de IA. Se o seu gargalo se resolve com um ajuste simples no que você já tem, eu te falo na hora.'}
          </div>
        </div>
      </section>

      {/* REAL PROOF ON THE HOME: OFICINA KADOSH (R$ 884,66 -> R$ 35.164,32 IN 30 DAYS) */}
      <section id="real-case" className="py-16 border-b border-white/[0.08] bg-[#07090E]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* HEADER + HEADLINE RESULT */}
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                {isEn
                  ? 'Real Case • Oficina Kadosh • Last 30 Days'
                  : 'Case Real • Oficina Kadosh • Últimos 30 Dias'}
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                {isEn
                  ? 'R$ 884.66 in ads turned into R$ 35,164.32 in approved services in 30 days.'
                  : 'R$ 884,66 em anúncios viraram R$ 35.164,32 em serviços aprovados em 30 dias.'}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {isEn
                  ? 'Customers were already searching, but money leaked at every step: weak pages and leads waiting for the shop owner to crawl out from under a car to reply on WhatsApp. Instead of hiring three separate vendors, I built one connected machine.'
                  : 'Já existia procura na cidade, mas o dinheiro vazava no caminho: página fraca e cliente esperando o dono da oficina sair debaixo do carro para responder no WhatsApp. Em vez de três fornecedores separados, conectei tudo em uma máquina só.'}
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4 items-stretch">
              <div className="p-5 rounded-xl bg-[#090D16] border border-white/[0.08] flex flex-col justify-between gap-2">
                <div className="text-xs font-mono text-slate-400">
                  {isEn ? 'Ad Spend (30d)' : 'Investido em Ads (30d)'}
                </div>
                <div className="text-xl xl:text-2xl font-bold font-mono text-slate-200 whitespace-nowrap">
                  R$ 884,66
                </div>
              </div>
              <div className="p-5 rounded-xl bg-[#090D16] border border-emerald-500/30 flex flex-col justify-between gap-2">
                <div className="text-xs font-mono text-emerald-400">
                  {isEn ? 'Billed Services (30d)' : 'Faturamento Gerado'}
                </div>
                <div className="text-xl xl:text-2xl font-bold font-mono text-emerald-400 whitespace-nowrap">
                  R$ 35.164,32
                </div>
              </div>
            </div>
          </div>

          {/* THE 4-PIECE CLOSED LOOP */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-xl bg-[#090D16] border border-white/[0.08] space-y-2">
              <div className="text-xs font-mono text-emerald-400 font-bold">
                {isEn ? '01 • 189 PAIN PAGES' : '01 • 189 PÁGINAS POR DOR'}
              </div>
              <h3 className="text-sm font-bold text-white">
                {isEn ? 'Exact answer per search' : 'Resposta exata por busca'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {isEn
                  ? 'One dedicated page for each real problem drivers search on Google. Visitors land on their exact issue and enter WhatsApp ready to book.'
                  : 'Uma página para cada problema que o motorista pesquisa no Google. Quem busca pelo defeito cai na página certa e entra no WhatsApp pronto para orçar.'}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#090D16] border border-white/[0.08] space-y-2">
              <div className="text-xs font-mono text-emerald-400 font-bold">
                {isEn ? '02 • ZERO-WASTE ADS' : '02 • ANÚNCIO SEM VAZAMENTO'}
              </div>
              <h3 className="text-sm font-bold text-white">
                {isEn ? 'Only proven queries run' : 'Só anuncia o que dá retorno'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {isEn
                  ? 'Instead of guessing in the ad panel, automation promotes queries already proven by organic traffic and blocks competitor names and bad clicks.'
                  : 'Sem chute no painel do Google: o sistema só impulsiona buscas já validadas no orgânico e corta na hora clique de curioso e nome de concorrente.'}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#090D16] border border-white/[0.08] space-y-2">
              <div className="text-xs font-mono text-emerald-400 font-bold">
                {isEn ? '03 • INSTANT TRIAGE' : '03 • ATENDIMENTO NA HORA'}
              </div>
              <h3 className="text-sm font-bold text-white">
                {isEn ? 'Fast reply + follow-up' : 'Responde e faz follow-up'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {isEn
                  ? 'Our AI attendant replies immediately on WhatsApp, explains possibilities honestly without inventing prices, follows up next day, and grows free Status reach.'
                  : 'A IA atende no WhatsApp na hora, explica hipóteses sem inventar preço, chama no dia seguinte quem não agendou e cria audiência própria no Status.'}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#090D16] border border-cyan-500/30 space-y-2">
              <div className="text-xs font-mono text-cyan-400 font-bold">
                {isEn ? '04 • CLOSED LOOP' : '04 • O LOOP DO LUCRO'}
              </div>
              <h3 className="text-sm font-bold text-white">
                {isEn ? 'Paid jobs train Ads' : 'Serviço fecha e ensina o Ads'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {isEn
                  ? 'Every approved service order feeds back into Google Ads — so the algorithm stops chasing cheap clicks and hunts paying customers.'
                  : 'Cada OS aprovada volta como dado de conversão para o Ads. O algoritmo para de buscar clique barato e aprende a trazer quem fecha serviço.'}
              </p>
            </div>
          </div>

          {/* HONEST CONTEXT + LIVE LINKS */}
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
              <strong className="text-emerald-400 font-mono">
                {isEn ? 'Honest context (~R$ 40 per R$ 1 spent): ' : 'Contexto honesto (quase R$ 40 por R$ 1 investido): '}
              </strong>
              {isEn
                ? 'The machine didn’t invent demand out of thin air — it stopped losing the customers who were already searching for the shop.'
                : 'A máquina não inventou cliente do nada — ela parou de perder o cliente que já estava procurando a oficina.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono shrink-0">
              <a
                href="https://kadoshautomotiva.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300"
              >
                <span>kadoshautomotiva.com.br</span>
                <ExternalLinkIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://app.coreautocrm.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
              >
                <span>app.coreautocrm.com.br</span>
                <ExternalLinkIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={isEn ? '/en/cases/' : '/pt/cases/'}
                className="inline-flex items-center gap-1.5 text-slate-400 hover:text-emerald-400"
              >
                <span>{isEn ? 'More cases →' : 'Mais cases →'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SIM 3: THREE DOORS -> SUBFOLDERS */}
      <section id="doors" className="py-16 lg:py-20 border-b border-white/[0.08] bg-[#090D16]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
              {isEn ? 'Where Revenue Leaks' : 'Onde o Dinheiro Vaza'}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              {isEn
                ? 'Which of these bottlenecks hurts your business today?'
                : 'Qual desses três gargalos trava a sua empresa hoje?'}
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              {isEn
                ? 'Pick the area slowing down your sales to see how it is solved in practice:'
                : 'Clique no ponto que mais pesa na sua operação para ver como eu resolvo na prática:'}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {doors.map((door) => (
              <a
                key={door.num}
                href={door.href}
                className="group p-7 rounded-2xl bg-[#07090E] hover:bg-white/[0.03] border border-white/[0.08] hover:border-emerald-500/50 transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <span className="text-xs font-mono text-emerald-400 font-bold">{door.num}</span>
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {door.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{door.pain}</p>
                </div>

                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 group-hover:translate-x-1 transition-transform">
                  <span>{door.action}</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SIM 4: COST OF INACTION + COMPARISON TABLE */}
      <section className="py-16 border-b border-white/[0.08] bg-[#07090E]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
              {isEn ? 'Before vs. After in Business Terms' : 'O que Muda no Caixa da Empresa'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              {isEn ? 'What changes in practice when the path stops leaking' : 'O que muda na prática quando o caminho para de vazar'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[#090D16] border border-white/[0.08]">
              <div className="text-xs font-mono text-slate-400 mb-2">
                {isEn ? 'Mobile Page Speed' : 'Velocidade no Celular'}
              </div>
              <div className="flex items-baseline gap-2 font-mono">
                <span className="text-sm text-red-400 line-through">9s</span>
                <span className="text-slate-500">→</span>
                <span className="text-2xl font-bold text-emerald-400">0.38s</span>
              </div>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                {isEn
                  ? 'Pages open instantly on mobile. That means fewer paid clicks bouncing before reading your offer.'
                  : 'Páginas que abrem na hora no celular. Isso significa menos gente fechando o site antes mesmo de ler sua oferta.'}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#090D16] border border-white/[0.08]">
              <div className="text-xs font-mono text-slate-400 mb-2">
                {isEn ? 'WhatsApp Response' : 'Atendimento no WhatsApp'}
              </div>
              <div className="flex items-baseline gap-2 font-mono">
                <span className="text-sm text-red-400 line-through">{isEn ? 'Waiting' : 'Fila'}</span>
                <span className="text-slate-500">→</span>
                <span className="text-2xl font-bold text-emerald-400">{isEn ? 'Instant' : 'Na hora'}</span>
              </div>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                {isEn
                  ? 'AI replies in seconds without inventing prices and follows up next day. No quote cools down in silence.'
                  : 'IA responde em segundos sem inventar preço e faz follow-up no dia seguinte. Nenhum orçamento esfria no silêncio.'}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#090D16] border border-white/[0.08]">
              <div className="text-xs font-mono text-slate-400 mb-2">
                {isEn ? 'Ad Spend Control' : 'Controle dos Anúncios'}
              </div>
              <div className="flex items-baseline gap-2 font-mono">
                <span className="text-sm text-red-400 line-through">{isEn ? 'Blind Clicks' : 'Cliques'}</span>
                <span className="text-slate-500">→</span>
                <span className="text-2xl font-bold text-cyan-400">{isEn ? 'Paid Jobs' : 'OS no Caixa'}</span>
              </div>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                {isEn
                  ? 'Every closed sale feeds back into Google Ads — so campaigns optimize for paying customers instead of curious clicks.'
                  : 'Cada venda fechada volta como dado para o Google Ads parar de trazer curioso e buscar quem realmente paga.'}
              </p>
            </div>
          </div>

          {/* Concise Comparison Table (Human Language) */}
          <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#090D16]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-white/[0.08] text-slate-300 font-mono bg-white/[0.02]">
                <tr>
                  <th className="p-4">{isEn ? 'Area' : 'Frente'}</th>
                  <th className="p-4">{isEn ? 'Typical Setup / Agency' : 'Operação Comum / Agência'}</th>
                  <th className="p-4 text-emerald-400">{isEn ? 'Connected Machine' : 'Máquina Conectada'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-slate-300">
                <tr>
                  <td className="p-4 font-medium text-white">{isEn ? 'Site & Google' : 'Site e Google'}</td>
                  <td className="p-4 text-slate-400">{isEn ? 'Generic site that never shows up in searches' : 'Site genérico que não aparece nas buscas locais'}</td>
                  <td className="p-4 text-emerald-300">{isEn ? 'Fast pages built for each problem clients search' : 'Páginas rápidas feitas para cada dor que o cliente pesquisa'}</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-white">{isEn ? 'WhatsApp AI' : 'Atendimento WhatsApp'}</td>
                  <td className="p-4 text-slate-400">{isEn ? 'Slow manual replies or bots that invent info' : 'Demora para responder ou robô que inventa informação'}</td>
                  <td className="p-4 text-emerald-300">{isEn ? 'Instant reply following strict business rules + follow-up' : 'Resposta imediata com regras rígidas do negócio + follow-up'}</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-white">{isEn ? 'Paid Ads' : 'Anúncios (Google / Meta)'}</td>
                  <td className="p-4 text-slate-400">{isEn ? 'Click reports with no visibility into actual sales' : 'Relatório de cliques sem saber o que virou venda'}</td>
                  <td className="p-4 text-emerald-300">{isEn ? 'Ad spend guided by organic proof and closed sales' : 'Verba guiada pelo orgânico e ligada ao faturamento real'}</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-white">{isEn ? 'Best Fit' : 'Quando faz sentido'}</td>
                  <td className="p-4 text-slate-400">{isEn ? 'Just need a cheap online business card' : 'Só quer um cartão de visitas online barato'}</td>
                  <td className="p-4 text-slate-300">{isEn ? 'When slow intake and leaks are already costing sales' : 'Quando você quer parar de perder vendas que já estão batendo à porta'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* VISIBLE FAQ SECTION (ALIGNED WITH JSON-LD + AEO < 50 WORDS) */}
      <section id="faq" className="py-14 border-b border-white/[0.08] bg-[#090D16]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
              {isEn ? 'Frequently Asked Questions' : 'Dúvidas Frequentes'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              {isEn ? 'Direct answers before you reach out' : 'Respostas diretas antes de me chamar'}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((item) => (
              <div key={item.q} className="p-5 rounded-xl bg-[#07090E] border border-white/[0.08] space-y-2">
                <h3 className="text-sm font-bold text-white">{item.q}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIM 5: ZERO-PRESSURE NEXT STEP + CATALOG LINK */}
      <section className="py-16 lg:py-20 bg-[#07090E]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            {isEn ? 'Next Step' : 'Próximo Passo'}
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            {isEn
              ? 'Send me your current bottleneck. No sales pitch.'
              : 'Me conta o seu gargalo atual. Sem papo de vendedor.'}
          </h2>
          <p className="text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {isEn
              ? 'Whether you run a business or lead an engineering team, send 3 lines on WhatsApp explaining what is slowing you down. In 5 minutes I will tell you honestly if and how it can be fixed.'
              : 'Seja você dono do negócio ou líder técnico, me manda 3 linhas no WhatsApp explicando o que está travando hoje. Em 5 minutos eu te digo com franqueza se e como dá para resolver.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold font-mono transition-colors"
            >
              <span>{isEn ? 'Chat on WhatsApp' : 'Conversar no WhatsApp'}</span>
              <ArrowRightIcon className="w-4 h-4 text-slate-950" />
            </a>

            <a
              href={isEn ? '/en/solutions/' : '/solucoes/'}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-slate-200 text-sm font-mono transition-colors"
            >
              <span>{isEn ? 'Browse Full Engineering Catalog (38+ Guides)' : 'Explorar Catálogo Técnico Completo (38+ Guias)'}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
