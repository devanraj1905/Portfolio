import { Code2, Database, Layers, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolio';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SpotlightCard } from '../ui/SpotlightCard';

const CATEGORY_ICONS = [Layers, Server, Database, Code2, Wrench];
const BENTO_SPANS = [
  'lg:col-span-3',
  'lg:col-span-3',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
];

export function Skills() {
  return (
    <section id="skills" className="border-b border-white/10 bg-[#080B0A] py-16 sm:py-20">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <ScrollReveal variant="curtain">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              02 · Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Technical Skills
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Core technologies, languages, and engineering tools used across full-stack web applications.
            </p>
          </div>
        </ScrollReveal>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[index] ?? Code2;
            const spanClass = BENTO_SPANS[index] ?? 'lg:col-span-2';
            const useTwoCols = category.items.length >= 4;

            return (
              <ScrollReveal key={category.title} delayMs={index * 75} className={spanClass}>
                <SpotlightCard className="flex h-full flex-col p-6">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-400"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-base font-semibold text-white">
                      {category.title}
                    </h3>
                  </div>

                  <ul
                    className={`mt-5 grid gap-x-4 gap-y-2.5 border-t border-white/8 pt-4 ${
                      useTwoCols ? 'grid-cols-2' : 'grid-cols-1'
                    }`}
                  >
                    {category.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2.5 text-sm font-medium text-zinc-300 transition-colors hover:text-emerald-300"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-[2px] bg-emerald-400"
                        />
                        <span>{skill}</span>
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
