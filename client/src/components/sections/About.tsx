import { ABOUT_PARAGRAPHS, PROFESSIONAL_FACTS } from '../../data/portfolio';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SpotlightCard } from '../ui/SpotlightCard';

export function About() {
  return (
    <section id="about" className="overflow-x-clip border-b border-white/10 bg-[#0B0F0D] py-16 sm:py-20">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <ScrollReveal variant="curtain">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              01 · Background
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              About Me
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal variant="slide-left" className="lg:col-span-7" delayMs={70}>
            <div className="space-y-4 text-base leading-relaxed text-zinc-300">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p key={index} className="max-w-[66ch]">
                  {paragraph}
                </p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal variant="slide-right" className="lg:col-span-5" delayMs={140}>
            <SpotlightCard className="p-6">
              <h3 className="font-display text-base font-semibold text-white">
                Developer Profile
              </h3>
              <dl className="mt-4 divide-y divide-white/10">
                {PROFESSIONAL_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="text-xs font-medium text-zinc-400 shrink-0">{fact.label}</dt>
                    <dd
                      className={`text-sm font-medium text-zinc-100 sm:text-right ${
                        fact.label === 'Graduation' ? 'font-mono tabular-nums text-emerald-400' : ''
                      }`}
                    >
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
