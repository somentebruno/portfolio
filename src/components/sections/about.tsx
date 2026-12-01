"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal, SectionHeading } from "@/components/motion/reveal";
import { AboutScene } from "@/components/three/scenes";
import { highlights, mainTechs, profile } from "@/data/portfolio";

function ProfilePhoto() {
  const [failed, setFailed] = useState(false);
  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div className="relative size-14 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0b0820]">
      {failed ? (
        <span className="flex size-full items-center justify-center font-heading text-xl font-bold text-[#E2E8F0]">
          {initials}
        </span>
      ) : (
        <Image
          src={profile.photo}
          alt={`Foto de ${profile.name}`}
          fill
          sizes="56px"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export function About() {
  return (
    <section id="sobre" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Sobre"
          title="Um pouco sobre mim"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Esquerda: cena 3D com cartão de identidade sobreposto */}
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.02] lg:sticky lg:top-28">
              <div
                aria-hidden
                className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
              />
              <div className="absolute inset-0">
                <AboutScene />
              </div>


              <div className="absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-2xl border border-white/10 bg-[#030014]/75 p-4 backdrop-blur-xl">
                <ProfilePhoto />
                <div className="min-w-0">
                  <h3 className="font-heading text-lg font-semibold">{profile.name}</h3>
                  <p className="truncate text-xs text-muted-foreground">{profile.title}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground/80">
                    <MapPin className="size-3" aria-hidden /> {profile.location}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Direita: declaração + destaques */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-heading text-2xl font-medium leading-snug text-[#E2E8F0] sm:text-[1.7rem]">
                Sou engenheiro de computação pela UFMT e trabalho com tecnologia desde
                2018. Comecei no suporte ao ensino a distância da Escola de Saúde
                Pública e hoje desenvolvo sistemas e sites para a Saúde Digital de
                Mato Grosso.
              </p>
              <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
                No meio do caminho passei cinco anos no Conselho da Comunidade de
                Cuiabá, cuidando dos sistemas internos e dos dados da instituição. O
                que mais gosto é pegar um problema do começo ao fim: entender quem vai
                usar, modelar o banco, construir a interface e colocar no ar.
              </p>
            </Reveal>

            <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {highlights.map(({ icon: Icon, text }, i) => (
                <li
                  key={text}
                  className={`group bg-[#05021a] p-6 transition-colors hover:bg-[#0a0624] ${
                    i === highlights.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <Reveal delay={0.05 * i} y={12}>
                    <div className="flex items-center justify-between">
                      <Icon
                        className="size-5 text-[#00E5FF] transition-transform group-hover:scale-110"
                        aria-hidden
                      />
                      <span className="font-mono text-xs text-muted-foreground/60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-foreground/90 sm:text-base">
                      {text}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {mainTechs.map(({ name, icon: Icon, color }) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-foreground/90"
                  >
                    <Icon className="size-3.5" style={{ color }} aria-hidden />
                    {name}
                  </span>
                ))}
              </div>
              <Button asChild variant="outline" className="shrink-0">
                <a href="#projetos">
                  Ver projetos <ArrowRight />
                </a>
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
