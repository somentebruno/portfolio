"use client";

import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { Reveal, SectionHeading } from "@/components/motion/reveal";
import { skillCategories, techStrip, type SkillCategory } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/** Snippet de código decorativo (Frontend). */
function CodeVisual() {
  return (
    <pre className="hidden overflow-hidden rounded-2xl border border-white/[0.06] bg-[#030014]/70 p-4 font-mono text-[11px] leading-relaxed text-muted-foreground sm:block">
      <code>
        <span className="text-[#7000FF]">export default</span>{" "}
        <span className="text-[#38BDF8]">async function</span>{" "}
        <span className="text-[#00E5FF]">Page</span>() {"{"}
        {"\n  "}
        <span className="text-[#7000FF]">const</span> data ={" "}
        <span className="text-[#7000FF]">await</span>{" "}
        <span className="text-[#00E5FF]">getTenant</span>();
        {"\n  "}
        <span className="text-[#7000FF]">return</span> {"<"}
        <span className="text-[#38BDF8]">Dashboard</span>{" "}
        <span className="text-[#6366F1]">data</span>={"{data}"} {"/>"};{"\n"}
        {"}"}
      </code>
    </pre>
  );
}

/** Mini diagrama de tenants (Arquitetura). */
function TenantsVisual() {
  return (
    <div className="hidden items-center gap-3 sm:flex" aria-hidden>
      <div className="rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-3 py-2 font-mono text-[11px] text-[#00E5FF]">
        core
      </div>
      <div className="h-px w-8 bg-white/20" />
      <div className="flex flex-col gap-1.5">
        {["tenant_a", "tenant_b", "tenant_c"].map((t) => (
          <div
            key={t}
            className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
          >
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

function TechList({ cat, layout }: { cat: SkillCategory; layout: "row" | "grid" }) {
  return (
    <ul className={cn(layout === "grid" ? "grid grid-cols-2 gap-2" : "flex flex-wrap gap-2")}>
      {cat.techs.map(({ name, icon: Icon, color }) => (
        <li
          key={name}
          className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-[#030014]/60 px-3 py-2 transition-colors hover:border-white/20"
        >
          <Icon className="size-4 shrink-0" style={{ color }} aria-hidden />
          <span className="truncate text-xs font-medium text-foreground/90 sm:text-sm">{name}</span>
        </li>
      ))}
    </ul>
  );
}

export function Skills() {
  const [frontend, backend, data, arch] = skillCategories;

  const cards = [
    {
      cat: frontend,
      header: (
        <div className="grid gap-4 sm:grid-cols-2 sm:items-start">
          <TechList cat={frontend} layout="grid" />
          <CodeVisual />
        </div>
      ),
    },
    { cat: backend, header: <TechList cat={backend} layout="grid" /> },
    { cat: data, header: <TechList cat={data} layout="grid" /> },
    {
      cat: arch,
      header: (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <TechList cat={arch} layout="row" />
          <TenantsVisual />
        </div>
      ),
    },
  ];

  return (
    <section id="habilidades" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Habilidades"
          title="O que eu uso no dia a dia"
          description="Não é tudo que já usei na vida, é o que uso de verdade no trabalho."
        />

        <BentoGrid>
          {cards.map(({ cat, header }, i) => {
            const Icon = cat.icon;
            return (
              <Reveal key={cat.title} delay={0.08 * i} className={cn(cat.className, "flex")}>
                <BentoGridItem
                  className="w-full"
                  title={
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#00E5FF]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {cat.title}
                    </span>
                  }
                  description={cat.description}
                  icon={<Icon className="size-5 text-muted-foreground" aria-hidden />}
                  header={header}
                />
              </Reveal>
            );
          })}
        </BentoGrid>
      </div>

      {/* Marquee infinito de tecnologias */}
      <Reveal delay={0.2} className="mask-x mt-16 overflow-hidden">
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {[...techStrip, ...techStrip].map(({ name, icon: Icon, color }, i) => (
            <span
              key={`${name}-${i}`}
              aria-hidden={i >= techStrip.length}
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-muted-foreground backdrop-blur-xl transition-colors hover:border-white/20 hover:text-foreground"
            >
              <Icon
                className="size-4 opacity-70 transition group-hover:opacity-100"
                style={{ color }}
                aria-hidden
              />
              {name}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
