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
          title: 'Slow Operations & Cloud Waste',
          pain: 'Automations break during ad spikes, pages load slowly, or n8n workflows hit memory limits.',
          action: 'See n8n → Fastify 5ms Architecture',
          href: '/en/architecture/',
        },
        {
          num: '02',
          title: 'WhatsApp AI Inventing Answers',
          pain: 'Your bot hallucinates prices, loses context, or sends duplicate replies when clients send multiple messages.',
          action: 'See 73-Workflow Deterministic AI',
          href: '/en/ai-systems/',
        },
        {
          num: '03',
          title: 'Blind Ad Spend & Slow Sales Intake',
          pain: 'You pay for Meta Ads and leads, but cannot trace which clicks actually turned into fast replies and revenue.',
          action: 'Explore All Live Systems & Cases',
          href: '/en/cases/',
        },
      ]
    : [
        {
          num: '01',
          title: 'Automação Travando & Site Lento',
          pain: 'Seus fluxos no n8n caem quando o volume sobe, o site demora para abrir no celular ou a conta de nuvem dispara.',
          action: 'Ver Arquitetura n8n → Fastify 5ms',
          href: '/pt/arquitetura/',
        },
        {
          num: '02',
          title: 'IA no WhatsApp Inventando Resposta',
          pain: 'Seu robô inventa preço, perde o fio da conversa ou responde duas vezes quando o cliente manda vários áudios.',
          action: 'Ver IA Determinística (FSM)',
          href: '/pt/ia-em-producao/',
        },
        {
          num: '03',
          title: 'Anúncio Sem Retorno Claro no Caixa',
          pain: 'Você investe em tráfego pago, mas não sabe qual anúncio virou atendimento rápido no WhatsApp e venda fechada.',
          action: 'Ver Sistemas Online & Cases Reais',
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
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                {isEn ? '02 / Why Trust This Work' : '02 / Quem Está Por Trás'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                {isEn
                  ? 'Not a weekend prompt wrapper. Two decades of real systems.'
                  : 'Não é experimento de fim de semana. São 20+ anos em produção.'}
              </h2>
            </div>
            <a
              href={isEn ? '/en/about/' : '/pt/sobre/'}
              className="text-sm font-mono text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>{isEn ? 'Full Executive Timeline' : 'Ver Trajetória Completa'}</span>
              <ArrowRightIcon className="w-4 h-4" />
            </a>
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

      {/* REAL PROOF ON THE HOME: OFICINA KADOSH */}
      <section id="real-case" className="py-16 border-b border-white/[0.08] bg-[#07090E]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                {isEn ? 'Real Production Proof' : 'Prova Real em Produção'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {t.kadoshSection.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {isEn
                  ? 'Before: 9-second mobile page loads, rising ad costs, and leads cooling down waiting for manual replies. After: 0.38s load time, 120+ local Google pages, deterministic WhatsApp AI that never invents prices, and live garage-floor telemetry.'
                  : 'Antes: site levando 9 segundos para abrir no celular, custo de anúncio subindo e orçamentos esfriando na fila do WhatsApp. Depois: abertura em 0.38s, 120+ páginas orgânicas no Google, IA determinística no WhatsApp que não inventa preço e painel de pátio ao vivo.'}
              </p>

              <blockquote className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] text-sm text-slate-300 italic">
                {t.kadoshSection.socialProofQuote}
              </blockquote>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono">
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
                  <span>{isEn ? 'See more live cases →' : 'Ver todos os cases →'}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {t.kadoshSection.results.map((item) => (
                <div
                  key={item.label}
                  className="p-5 rounded-xl bg-[#090D16] border border-white/[0.08] space-y-1.5"
                >
                  <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-400">
                    {item.metric}
                  </div>
                  <div className="text-xs text-slate-400 leading-snug">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SIM 3: THREE DOORS -> SUBFOLDERS */}
      <section id="doors" className="py-16 lg:py-20 border-b border-white/[0.08] bg-[#090D16]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
              {isEn ? '03 / Choose Your Bottleneck' : '03 / Escolha o Seu Gargalo'}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              {isEn ? 'Where do you want to dive deeper?' : 'Qual parte você quer ver em detalhes?'}
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              {isEn
                ? 'Pick the bottleneck that hurts most today to inspect the architecture diagrams, code, and live deployments.'
                : 'Se quiser ver o código, os diagramas e os bastidores técnicos, escolha o gargalo abaixo:'}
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
              {isEn ? '04 / Cost of Inaction vs. Real Impact' : '04 / O Custo de Não Resolver vs. Impacto Real'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              {isEn ? 'What changes in practice (for business and engineering)' : 'O que muda na prática para o caixa e para a tecnologia'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[#090D16] border border-white/[0.08]">
              <div className="text-xs font-mono text-slate-400 mb-2">
                {isEn ? 'Infrastructure Stability' : 'Estabilidade em Pico de Tráfego'}
              </div>
              <div className="flex items-baseline gap-2 font-mono">
                <span className="text-sm text-red-400 line-through">1.2 GB RAM</span>
                <span className="text-slate-500">→</span>
                <span className="text-2xl font-bold text-emerald-400">25 MB</span>
              </div>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                {isEn
                  ? '126 workflows transpiled to Fastify + Bun. That means your operation stays up during ad spikes while cutting cloud bills.'
                  : '126 fluxos transpilados para Fastify + Bun. Isso significa sistema firme no pico do anúncio e servidor custando menos.'}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#090D16] border border-white/[0.08]">
              <div className="text-xs font-mono text-slate-400 mb-2">
                {isEn ? 'Response Speed' : 'Velocidade de Resposta'}
              </div>
              <div className="flex items-baseline gap-2 font-mono">
                <span className="text-sm text-red-400 line-through">~500 ms</span>
                <span className="text-slate-500">→</span>
                <span className="text-2xl font-bold text-emerald-400">5 ms</span>
              </div>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                {isEn
                  ? '5.8x throughput verified. That means leads do not cool down waiting on slow pages or sluggish bots.'
                  : '5.8x mais vazão comprovada. Isso significa cliente atendido na hora antes de clicar no concorrente.'}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#090D16] border border-white/[0.08]">
              <div className="text-xs font-mono text-slate-400 mb-2">
                {isEn ? 'Revenue Accountability' : 'Controle do Dinheiro em Anúncios'}
              </div>
              <div className="flex items-baseline gap-2 font-mono">
                <span className="text-sm text-red-400 line-through">{isEn ? 'Blind Clicks' : 'Cliques Cegos'}</span>
                <span className="text-slate-500">→</span>
                <span className="text-2xl font-bold text-cyan-400">Ad → P&amp;L</span>
              </div>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                {isEn
                  ? 'Exact-second SLA + closed-loop attribution. That means knowing which ad generated fast replies and profit.'
                  : 'SLA ao segundo + rastreamento ponta a ponta. Isso significa saber exatamente qual anúncio deu lucro.'}
              </p>
            </div>
          </div>

          {/* Concise Comparison Table (AEO / GEO + Decision Clarity) */}
          <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#090D16]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-white/[0.08] text-slate-300 font-mono bg-white/[0.02]">
                <tr>
                  <th className="p-4">{isEn ? 'Criteria' : 'Critério'}</th>
                  <th className="p-4">{isEn ? 'Generic Setup / Agency' : 'Operação Comum / Agência'}</th>
                  <th className="p-4 text-emerald-400">{isEn ? 'Rogério Maciel Engineering' : 'Engenharia Rogério Maciel'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-slate-300">
                <tr>
                  <td className="p-4 font-medium text-white">{isEn ? 'WhatsApp AI' : 'IA no WhatsApp'}</td>
                  <td className="p-4 text-slate-400">{isEn ? 'Loose prompt; invents prices or repeats replies' : 'Prompt solto; inventa preço ou duplica resposta'}</td>
                  <td className="p-4 text-emerald-300">{isEn ? 'Deterministic FSM + atomic locks' : 'Máquina de Estados (FSM) + travas rígidas'}</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-white">{isEn ? 'Load & Scale' : 'Carga e Escala'}</td>
                  <td className="p-4 text-slate-400">{isEn ? 'Heavy low-code / CMS crashes under traffic' : 'Low-code ou CMS pesado cai em pico de anúncio'}</td>
                  <td className="p-4 text-emerald-300">{isEn ? 'Compiled Fastify/Bun + sub-second SSG' : 'Fastify/Bun compilado + páginas < 0.5s'}</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-white">{isEn ? 'Best Fit' : 'Quando NÃO contratar'}</td>
                  <td className="p-4 text-slate-400">{isEn ? 'Quick, cheap visual site in 24h' : 'Site institucional genérico só para constar'}</td>
                  <td className="p-4 text-slate-300">{isEn ? 'When you need reliability, speed, and ROI tracking' : 'Ideal quando lentidão e erro já estão custando vendas'}</td>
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
            {isEn ? '05 / Next Step' : '05 / Próximo Passo'}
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
