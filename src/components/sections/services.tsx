"use client";

import { ArrowUpRight } from "lucide-react";

import { Reveal, SectionHeading } from "@/components/motion/reveal";
import { services } from "@/data/portfolio";

export function Services() {
  return (
    <section id="servicos" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Serviços"
          title="No que eu posso te ajudar"
          aside={
            <p className="max-w-xs text-sm text-muted-foreground md:text-right">
              Do primeiro rascunho ao sistema rodando em produção.
            </p>
          }
        />

        <ul className="border-t border-white/10">
          {services.map(({ title, description, icon: Icon }, i) => (
            <li key={title}>
              <Reveal delay={0.06 * i} y={16}>
                <a
                  href="#contato"
                  className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 overflow-hidden border-b border-white/10 px-2 py-8 transition-colors hover:bg-white/[0.02] sm:px-4 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.2fr)_auto] md:gap-x-8"
                >
                  {/* Barra gradiente no hover */}
                  <span
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-[#00E5FF] transition-transform duration-500 group-hover:scale-y-100"
                  />
                  <span className="font-mono text-sm text-muted-foreground transition-colors group-hover:text-[#00E5FF]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="flex items-center gap-3 font-heading text-xl font-semibold transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl md:text-3xl">
                    <Icon className="hidden size-6 text-[#00E5FF] sm:block" aria-hidden />
                    {title}
                  </h3>
                  <p className="col-span-3 col-start-1 text-sm leading-relaxed text-muted-foreground md:col-span-1 md:col-start-3 md:row-start-1">
                    {description}
                  </p>
                  <span className="col-start-3 row-start-1 flex size-11 items-center justify-center rounded-full border border-white/10 text-muted-foreground transition-all duration-300 group-hover:rotate-45 group-hover:border-[#00E5FF]/50 group-hover:bg-[#00E5FF] group-hover:text-[#030014] md:col-start-4">
                    <ArrowUpRight className="size-5" aria-hidden />
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
