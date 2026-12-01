"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { SiLaravel, SiNextdotjs, SiTypescript } from "react-icons/si";

import { Button } from "@/components/ui/button";
import { HeroScene } from "@/components/three/scenes";
import { heroStats, profile, socials } from "@/data/portfolio";

const coreStack = [
  { label: "Next.js", icon: SiNextdotjs, color: "#F1F5F9" },
  { label: "Laravel", icon: SiLaravel, color: "#FF2D20" },
  { label: "TypeScript", icon: SiTypescript, color: "#3178C6" },
];

const ease = [0.22, 1, 0.36, 1] as const;

function RotatingRole() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % profile.rotatingRoles.length),
      3000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-flex h-[1.4em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.rotatingRoles[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="whitespace-nowrap text-[#38BDF8]"
        >
          {profile.rotatingRoles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-dvh flex-col overflow-hidden pt-28 sm:pt-32"
    >
      {/* Fundo: glows + grade + cena 3D full-bleed */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-64 -left-40 size-[40rem] rounded-full bg-[#7000FF]/10 blur-[160px]" />
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black_10%,transparent_65%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full cursor-grab opacity-40 active:cursor-grabbing lg:pointer-events-auto [mask-image:radial-gradient(circle_at_center,black_35%,transparent_70%)] lg:w-[60%] lg:opacity-100"
      >
        <HeroScene />
      </motion.div>

      <div className="pointer-events-none mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-6 lg:px-8">
        {/* Prompt de terminal */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="flex flex-wrap items-center gap-x-2 font-mono text-xs text-muted-foreground sm:text-sm"
        >
          <span className="size-2 rounded-full bg-emerald-400" aria-hidden />
          <span>{profile.location}</span>
          <span className="text-white/20">/</span>
          <span>aberto a novos projetos</span>
        </motion.p>

        {/* Nome gigante */}
        <h1 className="mt-6 font-heading font-extrabold leading-[0.9] tracking-tighter">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="block text-[length:clamp(3.5rem,13vw,10rem)] text-[#F1F5F9]"
          >
            {first}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
            className="block text-[length:clamp(3.5rem,13vw,10rem)] text-[#64748B]"
          >
            {rest.join(" ")}
            <span className="text-[#00E5FF]">.</span>
          </motion.span>
        </h1>

        {/* Conteúdo inferior */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.35 }}
            className="pointer-events-auto min-w-0 lg:col-span-6"
          >
            <p className="font-heading text-xl font-medium text-foreground/90 sm:text-2xl">
              <RotatingRole />
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <a href="#projetos">
                  Ver Projetos <ArrowRight />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={profile.cv} download>
                  <Download /> Baixar CV
                </a>
              </Button>
              <ul className="flex items-center gap-1 sm:ml-2">
                {socials.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-[#00E5FF]"
                    >
                      <Icon className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Card de stack */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.5 }}
            className="pointer-events-auto lg:col-span-4 lg:col-start-9"
          >
            <div className="rounded-3xl border border-white/10 bg-[#030014]/60 p-5 backdrop-blur-xl">
              {/* Barra de janela (decorativa) */}
              <div className="relative flex items-center font-mono text-[11px] text-muted-foreground">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
                  <span className="size-2.5 rounded-full bg-[#28c840]/80" />
                </span>
                <span className="absolute left-1/2 -translate-x-1/2">stack.config.ts</span>
              </div>
              <ul className="mt-4 grid grid-cols-3 gap-2">
                {coreStack.map(({ label, icon: Icon, color }) => (
                  <li
                    key={label}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.03] py-4 text-xs text-foreground/90"
                  >
                    <Icon className="size-6" style={{ color }} aria-hidden />
                    {label}
                  </li>
                ))}
              </ul>
              <p className="mt-4 hidden font-mono text-[11px] text-muted-foreground lg:block">
                <span className="text-[#7000FF]">{"//"}</span> passe o mouse nos nós da constelação · clique para filtrar projetos
              </p>
            </div>
          </motion.div>
        </div>

        {/* Faixa de dados */}
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="pointer-events-auto mt-14 mb-8 grid grid-cols-2 gap-y-6 border-t border-white/10 pt-6 md:grid-cols-4"
        >
          {heroStats.map(({ value, label }) => (
            <div key={label} className="pr-4">
              <dt className="sr-only">{label}</dt>
              <dd className="font-heading text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
                {value}
              </dd>
              <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">{label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

    </section>
  );
}
