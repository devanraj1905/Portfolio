import { ArrowUpRight, Github } from 'lucide-react';
import { PORTFOLIO_PROFILE, PROJECTS } from '../../data/portfolio';
import { resolveProjectUrl } from '../../utils/validation';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SpotlightCard } from '../ui/SpotlightCard';

export function Projects() {
  const [featuredProject, ...secondaryProjects] = PROJECTS;

  return (
    <section id="projects" className="border-b border-white/10 bg-[#0B0F0D] py-16 sm:py-20">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <ScrollReveal variant="curtain">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                03 · Selected Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Projects
              </h2>
              <p className="mt-3 text-base text-zinc-400">
                End-to-end applications built with React, Node.js, Express, MongoDB, and third-party APIs.
              </p>
            </div>

            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-subtle inline-flex min-h-[40px] items-center gap-2 self-start rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 sm:self-auto"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>All Repositories</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>

        {/* Featured Wide Project Card */}
        {featuredProject && (
          <ScrollReveal delayMs={70} className="mt-10">
            <SpotlightCard className="p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold tabular-nums text-emerald-400">
                        01
                      </span>
                      <span className="text-xs font-medium text-zinc-400">
                        {featuredProject.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {featuredProject.name}
                    </h3>

                    <p className="mt-2.5 text-xs font-medium leading-relaxed text-emerald-300/90">
                      {featuredProject.technologies.join(' · ')}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {featuredProject.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={resolveProjectUrl(featuredProject.githubUrl, PORTFOLIO_PROFILE.githubUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${featuredProject.name} source code on GitHub`}
                      className="btn-surface inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold whitespace-nowrap"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>

                    <a
                      href={resolveProjectUrl(featuredProject.liveUrl, PORTFOLIO_PROFILE.githubUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${featuredProject.name} live demo`}
                      className="btn-accent group inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-bold whitespace-nowrap"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    Key Features
                  </h4>
                  <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-zinc-300 sm:grid-cols-2">
                    {featuredProject.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-emerald-400"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        )}

        {/* Secondary 2-Column Showcase */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {secondaryProjects.map((project, idx) => {
            const index = idx + 1;
            const githubHref = resolveProjectUrl(project.githubUrl, PORTFOLIO_PROFILE.githubUrl);
            const liveHref = resolveProjectUrl(project.liveUrl, PORTFOLIO_PROFILE.githubUrl);

            return (
              <ScrollReveal key={project.id} delayMs={index * 90} className="flex">
                <SpotlightCard className="flex w-full flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-xs font-semibold tabular-nums text-emerald-400">
                        0{index + 1}
                      </span>
                      <span className="text-xs font-medium text-zinc-400">{project.subtitle}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                      {project.name}
                    </h3>

                    <p className="mt-2 text-xs font-medium leading-relaxed text-emerald-300/90">
                      {project.technologies.join(' · ')}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                      {project.description}
                    </p>

                    <div className="mt-5 border-t border-white/10 pt-4">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
                        Key Features
                      </h4>
                      <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 text-sm text-zinc-300 sm:grid-cols-2">
                        {project.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-emerald-400"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                    <a
                      href={githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.name} source code on GitHub`}
                      className="btn-surface inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>

                    <a
                      href={liveHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.name} live demo`}
                      className="btn-accent group inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold whitespace-nowrap"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
