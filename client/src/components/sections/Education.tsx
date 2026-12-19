import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { EDUCATION_ENTRIES } from '../../data/portfolio';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SpotlightCard } from '../ui/SpotlightCard';

const ENTRY_ICONS = {
  Education: GraduationCap,
  Internship: Briefcase,
  Training: Award,
};

export function Education() {
  return (
    <section id="education" className="border-b border-white/10 bg-[#080B0A] py-16 sm:py-20">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <ScrollReveal variant="curtain">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              04 · Credentials
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Education &amp; Training
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Academic foundation, internship experience, and structured software development training.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 space-y-5">
          {EDUCATION_ENTRIES.map((entry, index) => {
            const Icon = ENTRY_ICONS[entry.type];
            return (
              <ScrollReveal key={entry.id} delayMs={index * 90}>
                <SpotlightCard className="p-6">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-400"
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                          {entry.type}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-bold text-white">
                          {entry.title}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-zinc-400">
                          {entry.organization}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-zinc-400 sm:text-right">
                      <span className="font-mono tabular-nums">{entry.duration}</span>
                      {entry.highlight && (
                        <>
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                          <span className="font-mono font-semibold tabular-nums text-emerald-400">
                            {entry.highlight}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-white/8 pt-4 text-sm text-zinc-300 sm:pl-14">
                    {entry.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-emerald-400"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
