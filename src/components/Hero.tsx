import { Locale, i18nContent } from '../config/i18n.content';
import { ArrowRightIcon, GithubIcon } from './Icons';

export function Hero({ locale = 'pt' }: { locale?: Locale }) {
  const t = i18nContent[locale];
  const isEn = locale === 'en';

  const whatsappUrl = `https://wa.me/${t.profile.whatsappDigits}?text=${encodeURIComponent(
    isEn
      ? 'Hello Rogério! I saw your site and would like to discuss my current system bottleneck.'
      : 'Olá Rogério! Vi seu site e quero conversar sobre o meu cenário atual.'
  )}`;

  return (
    <section id="top" className="pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-white/[0.08] bg-[#07090E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* SIM 1: CLEAR HUMAN VALUE PROPOSITION + AEO DEFINITION */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
              {isEn
                ? 'Rogério Maciel • 20+ Years in Software & AI Engineering'
                : 'Rogério Maciel • 20+ Anos em Engenharia de Software e IA'}
            </p>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12]">
              {isEn
                ? 'I turn slow customer intake and fragile automations into fast, reliable systems that convert.'
                : 'Transformo atendimento lento e automação frágil em operação previsível — sem IA inventando resposta.'}
            </h1>

            {/* AEO Extraction Block (25-40 words, standalone) */}
            <blockquote className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl border-l-2 border-emerald-500/60 pl-4">
              {isEn
                ? 'Rogério Maciel is a software and AI automation architect with 20+ years of experience. He replaces fragile low-code workflows and hallucinating bots with fast production systems connecting WhatsApp intake, operations, and measurable ad ROI.'
                : 'Rogério Maciel é arquiteto de software e automação com IA com mais de 20 anos de experiência. Ele substitui fluxos lentos e robôs instáveis por sistemas em produção que ligam WhatsApp, operação e retorno real de anúncios.'}
            </blockquote>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold font-mono tracking-wide transition-colors"
              >
                <span>{isEn ? 'Chat on WhatsApp' : 'Conversar no WhatsApp'}</span>
                <ArrowRightIcon className="w-4 h-4 text-slate-950" />
              </a>

              <a
                href="#real-case"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-slate-200 text-sm font-mono transition-colors"
              >
                <span>{isEn ? 'See Real Case ↓' : 'Ver Caso Real ↓'}</span>
              </a>

              <a
                href={t.profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-slate-400 hover:text-white text-sm font-mono transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-xl">
              {isEn
                ? 'No sales pitch. Send 3 lines about your current bottleneck and I will tell you honestly in 5 minutes if and how it can be solved.'
                : 'Sem papo de vendedor. Você me manda 3 linhas sobre o seu cenário atual e eu te digo em 5 minutos se e como dá para resolver.'}
            </p>
          </div>

          {/* RIGHT: CLEAN PORTRAIT */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0B101B] border border-white/[0.08] overflow-hidden max-w-sm mx-auto lg:ml-auto">
              <div className="aspect-square w-full bg-[#090D16] overflow-hidden">
                <img
                  src="/images/rogerio-maciel.webp"
                  alt="Rogério Marinho Maciel — Software Architect"
                  width={480}
                  height={480}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-4 sm:p-5 border-t border-white/[0.06] flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-white">{t.profile.name}</div>
                  <div className="text-xs font-mono text-slate-400">
                    UFPB • Ex-Head Neoway • Ex-CTO
                  </div>
                </div>
                <a
                  href={isEn ? '/en/about/' : '/pt/sobre/'}
                  className="text-xs font-mono text-emerald-400 hover:text-emerald-300 whitespace-nowrap"
                >
                  {isEn ? 'Bio →' : 'História →'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
