"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Reveal, SectionHeading } from "@/components/motion/reveal";
import { projectFilters, projects, type Project } from "@/data/portfolio";
import { PROJECT_FILTER_EVENT } from "@/lib/events";
import { cn } from "@/lib/utils";

function ProjectCard({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-500 hover:border-white/25">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={project.image}
          alt={`Prévia do projeto ${project.title}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          unoptimized={project.image.endsWith(".svg")}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05021a] via-[#05021a]/20 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#030014]/70 px-2.5 py-1 font-mono text-[11px] text-foreground/80 backdrop-blur-xl">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6">
        <h3 className="font-heading text-2xl font-semibold">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-[#38BDF8]">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
          {project.codeUrl ? (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver código do projeto ${project.title}`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <FaGithub className="size-4" /> Código
            </a>
          ) : (
            <span
              title={project.privateNote}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground/40 cursor-default select-none"
            >
              <FaGithub className="size-4" /> Privado
            </span>
          )}
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver demonstração do projeto ${project.title}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#00E5FF]/10 px-4 py-2 text-sm font-medium text-[#00E5FF] transition-colors hover:bg-[#00E5FF] hover:text-[#030014]"
          >
            Demo <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<string>("Todos");

  // Filtro disparado de fora (ex.: clique num nó da constelação 3D)
  useEffect(() => {
    const onFilter = (e: Event) => setFilter((e as CustomEvent<string>).detail);
    window.addEventListener(PROJECT_FILTER_EVENT, onFilter);
    return () => window.removeEventListener(PROJECT_FILTER_EVENT, onFilter);
  }, []);

  // Tag vinda da constelação que não está nos filtros fixos vira uma pílula extra
  const filterOptions: string[] = (projectFilters as readonly string[]).includes(filter)
    ? [...projectFilters]
    : [...projectFilters, filter];
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  const filtered = useMemo(
    () =>
      filter === "Todos"
        ? projects
        : projects.filter((p) => p.tags.includes(filter)),
    [filter]
  );

  // Sincroniza indicadores e volta ao início ao trocar de filtro
  useEffect(() => {
    if (!api) return;
    const update = () => {
      setSnaps(api.scrollSnapList());
      setSelected(api.selectedScrollSnap());
    };
    api.reInit();
    api.scrollTo(0, true);
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api, filtered]);

  return (
    <section id="projetos" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Carousel setApi={setApi} opts={{ align: "start", loop: false }}>
          <SectionHeading
            eyebrow="Projetos"
            title="Alguns projetos"
            description="Uma parte do que construí nos últimos anos. Filtre pela tecnologia ou clique num nó da constelação lá no topo."
            aside={
              <div className="hidden shrink-0 gap-2 md:flex">
                <CarouselPrevious className="static size-11 translate-y-0" />
                <CarouselNext className="static size-11 translate-y-0" />
              </div>
            }
          />

          <Reveal
            className="mb-8 flex flex-wrap gap-2"
            role="group"
            aria-label="Filtrar projetos por tecnologia"
          >
            {filterOptions.map((f) => {
              const count =
                f === "Todos" ? projects.length : projects.filter((p) => p.tags.includes(f)).length;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                    filter === f
                      ? "border-[#00E5FF]/50 bg-[#00E5FF]/10 text-[#F1F5F9]"
                      : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/20 hover:text-foreground"
                  )}
                >
                  {f}
                  <span
                    className={cn(
                      "font-mono text-[10px]",
                      filter === f ? "text-[#00E5FF]" : "text-muted-foreground/60"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </Reveal>

          <Reveal delay={0.1}>
            <CarouselContent>
              {filtered.map((project, i) => (
                <CarouselItem
                  key={project.title}
                  className="basis-[88%] sm:basis-1/2 lg:basis-1/3"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="h-full"
                  >
                    <ProjectCard project={project} index={i} total={filtered.length} />
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {snaps.length > 1 && (
              <div className="mt-8 flex items-center gap-4">
                <div className="flex gap-2">
                  {snaps.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => api?.scrollTo(i)}
                      aria-label={`Ir para o slide ${i + 1}`}
                      aria-current={selected === i}
                      className={cn(
                        "h-1.5 cursor-pointer rounded-full transition-all",
                        selected === i ? "w-10 bg-[#00E5FF]" : "w-4 bg-white/20 hover:bg-white/40"
                      )}
                    />
                  ))}
                </div>
                <span className="font-mono text-xs text-muted-foreground md:hidden">
                  deslize →
                </span>
              </div>
            )}

            {filtered.length === 0 && (
              <p className="py-12 text-center text-muted-foreground">
                Nenhum projeto com essa tecnologia ainda.
              </p>
            )}
          </Reveal>
        </Carousel>
      </div>
    </section>
  );
}
