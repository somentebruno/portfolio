"use client";

import { ArrowUp } from "lucide-react";

import { profile, socials } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-heading text-base font-semibold text-[#F1F5F9]">{profile.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {profile.location} · © 2026
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          {socials.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="text-muted-foreground underline-offset-4 transition-colors hover:text-[#F1F5F9] hover:underline"
            >
              {label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Voltar ao topo"
            className="inline-flex cursor-pointer items-center gap-1.5 text-muted-foreground transition-colors hover:text-[#F1F5F9]"
          >
            Topo <ArrowUp className="size-3.5" aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  );
}
