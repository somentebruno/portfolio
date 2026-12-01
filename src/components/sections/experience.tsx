"use client";

import { Reveal, SectionHeading } from "@/components/motion/reveal";
import { experiences } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <section id="experiencia" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Título fixo à esquerda */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="Experiência"
                className="mb-0 md:mb-0"
                title="Por onde passei"
                description="Desde 2018 em instituições públicas e sociais de Mato Grosso, quase sempre perto da área da saúde."
              />
            </div>
          </div>

          {/* Timeline */}
          <ol className="relative lg:col-span-8">
            <span
              aria-hidden
              className="absolute left-[7px] top-3 bottom-3 w-px bg-white/10"
            />

            {experiences.map((exp, i) => (
              <li key={exp.company} className="relative pb-14 pl-10 last:pb-0 sm:pl-14">
                <span className="absolute left-0 top-2 flex size-3.5" aria-hidden>
                  {exp.current && (
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#00E5FF] opacity-60" />
                  )}
                  <span
                    className={cn(
                      "relative inline-flex size-3.5 rounded-full border-2 border-[#030014]",
                      exp.current ? "bg-[#00E5FF]" : "bg-[#475569]"
                    )}
                  />
                </span>

                <Reveal delay={0.08 * i} y={16}>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest">
                    <span className={exp.current ? "text-[#00E5FF]" : "text-muted-foreground"}>
                      {exp.period}
                    </span>
                    {exp.current && (
                      <span className="rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-2 py-0.5 text-[10px] text-[#00E5FF]">
                        agora
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-heading text-2xl font-semibold sm:text-3xl">
                    {exp.company}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#38BDF8] sm:text-base">
                    {exp.role}
                  </p>

                  <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition-colors hover:border-white/20">
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {exp.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-foreground/70">
                      {exp.stack.map((s) => (
                        <li key={s} className="before:mr-1 before:text-[#00E5FF] before:content-['#']">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
