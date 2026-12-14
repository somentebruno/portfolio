/**
 * Dados centrais do portfólio.
 * Edite este arquivo para atualizar textos, links, projetos e experiências.
 */
import type { IconType } from "react-icons";
import {
  SiDocker,
  SiFilament,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiFigma,
} from "react-icons/si";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import {
  Boxes,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  HeartPulse,
  Layers,
  Mail,
  Plug,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

type AnyIcon = IconType | LucideIcon;

// ---------------------------------------------------------------------------
// Perfil
// ---------------------------------------------------------------------------
export const profile = {
  brand: "{ bruno_lucas }",
  name: "Bruno Lucas",
  title: "Engenheiro de Computação & Desenvolvedor Full-Stack",
  rotatingRoles: [
    "Desenvolvedor Full-Stack",
    "Arquiteto de SaaS Multi-tenant",
    "Engenheiro de Saúde Digital",
  ],
  bio: "Engenheiro de Computação pela UFMT focado em aplicações web escaláveis, arquiteturas SaaS multi-tenant e plataformas de saúde digital. Experiência ponta a ponta com Next.js, React, TypeScript, PHP/Laravel, Node.js, Supabase/PostgreSQL e deploy em nuvem.",
  photo: "/images/perfil.jpg",
  cv: "/cv.pdf",
  email: "brunolucasdev@gmail.com",
  whatsapp: "5565981228869", // apenas números com DDI
  whatsappDisplay: "(65) 98122-8869",
  location: "Cuiabá, MT",
};

export type SocialLink = {
  label: string;
  href: string;
  icon: AnyIcon;
  handle?: string;
};

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/somentebruno",
    icon: FaGithub,
    handle: "@somentebruno",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/blsf/",
    icon: FaLinkedin,
    handle: "in/blsf",
  },
  {
    label: "E-mail",
    href: `mailto:${profile.email}`,
    icon: Mail,
    handle: profile.email,
  },
];

export const whatsappLink = {
  label: "WhatsApp",
  href: `https://wa.me/${profile.whatsapp}`,
  icon: FaWhatsapp,
  handle: profile.whatsappDisplay,
};

// ---------------------------------------------------------------------------
// Navegação
// ---------------------------------------------------------------------------
export const navLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Serviços", href: "#servicos" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];

// ---------------------------------------------------------------------------
// Tecnologias
// ---------------------------------------------------------------------------
export type Tech = { name: string; icon: AnyIcon; color: string };

export const techs = {
  react: { name: "React", icon: SiReact, color: "#61DAFB" },
  next: { name: "Next.js", icon: SiNextdotjs, color: "#F1F5F9" },
  typescript: { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  tailwind: { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  php: { name: "PHP", icon: SiPhp, color: "#777BB4" },
  laravel: { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
  filament: { name: "Filament", icon: SiFilament, color: "#FDAE4B" },
  node: { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  postgres: { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  supabase: { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
  mysql: { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  docker: { name: "Docker", icon: SiDocker, color: "#2496ED" },
  vercel: { name: "Vercel", icon: SiVercel, color: "#F1F5F9" },
  oracle: { name: "Oracle Cloud", icon: Cloud, color: "#F80000" },
  figma: { name: "UI/UX", icon: SiFigma, color: "#A259FF" },
} satisfies Record<string, Tech>;

/** Pílulas exibidas no card de perfil (Sobre). */
export const mainTechs: Tech[] = [
  techs.next,
  techs.react,
  techs.typescript,
  techs.laravel,
  techs.supabase,
  techs.postgres,
];

/** Faixa de pílulas abaixo do Bento Grid. */
export const techStrip: Tech[] = Object.values(techs);

// ---------------------------------------------------------------------------
// Destaques (Sobre)
// ---------------------------------------------------------------------------
export const highlights: { icon: LucideIcon; text: string }[] = [
  { icon: GraduationCap, text: "Engenheiro de Computação formado pela UFMT" },
  { icon: HeartPulse, text: "Plataformas de saúde digital para o SUS em Mato Grosso" },
  { icon: Layers, text: "Arquiteturas SaaS multi-tenant escaláveis" },
  { icon: ShieldCheck, text: "Sistemas aderentes à LGPD e boas práticas de segurança" },
  { icon: Rocket, text: "Entrega ponta a ponta: do design ao deploy em nuvem" },
];

// ---------------------------------------------------------------------------
// Skills (Bento Grid)
// ---------------------------------------------------------------------------
export type SkillCategory = {
  title: string;
  description: string;
  icon: LucideIcon;
  techs: { name: string; icon: AnyIcon; color: string }[];
  className: string;
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    description:
      "Onde passo a maior parte do tempo hoje. Next.js com TypeScript e Tailwind é meu padrão para qualquer coisa nova.",
    icon: Code2,
    techs: [techs.react, techs.next, techs.typescript, techs.tailwind],
    className: "md:col-span-2",
  },
  {
    title: "Backend & APIs",
    description:
      "Laravel com Filament quando o projeto precisa de um painel administrativo pronto rápido. Node para serviços menores.",
    icon: Server,
    techs: [techs.php, techs.laravel, techs.filament, techs.node],
    className: "md:col-span-1",
  },
  {
    title: "Dados & Cloud",
    description:
      "Postgres na maioria dos projetos, quase sempre via Supabase. Deploy na Vercel ou em VM na Oracle Cloud.",
    icon: Database,
    techs: [
      techs.postgres,
      techs.supabase,
      techs.mysql,
      techs.docker,
      techs.vercel,
      techs.oracle,
    ],
    className: "md:col-span-1",
  },
  {
    title: "Arquitetura",
    description:
      "Trabalhando com dados de saúde, LGPD não é detalhe. Também tenho projetado sistemas multi-tenant, em que cada cliente vê só os próprios dados.",
    icon: Boxes,
    techs: [
      { name: "SaaS Multi-tenant", icon: Layers, color: "#00E5FF" },
      { name: "LGPD", icon: ShieldCheck, color: "#6366F1" },
      techs.figma,
    ],
    className: "md:col-span-2",
  },
];

// ---------------------------------------------------------------------------
// Serviços
// ---------------------------------------------------------------------------
export const services: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Desenvolvimento Full-Stack",
    description:
      "Do banco de dados à tela. Você fala com uma pessoa só e o sistema sai inteiro.",
    icon: Code2,
  },
  {
    title: "Plataformas SaaS",
    description:
      "Sistemas para vários clientes ao mesmo tempo, com login, permissões e painel de administração.",
    icon: Sparkles,
  },
  {
    title: "APIs & Integrações",
    description:
      "Ligar o seu sistema a outros: APIs REST, serviços de terceiros e aquele sistema antigo que ninguém quer mexer.",
    icon: Plug,
  },
  {
    title: "Deploy e infraestrutura",
    description:
      "Colocar no ar e manter no ar: Docker, deploy automático e servidor configurado.",
    icon: Cloud,
  },
];

// ---------------------------------------------------------------------------
// Experiência
// ---------------------------------------------------------------------------
export type Experience = {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  description: string;
  stack: string[];
};

export const experiences: Experience[] = [
  {
    company: "Saúde Digital Mato Grosso (SES-MT)",
    role: "Desenvolvedor — Plataforma IntegraSUS de Telessaúde & Saúde Digital",
    period: "Atual",
    current: true,
    description:
      "Prestando serviços ao Gabinete do Secretário Adjunto Executivo de Saúde, contribuindo ativamente para a plataforma IntegraSUS de Telessaúde e Saúde Digital. Atuação abrangente: refatoração de código e revisão de fluxos, correção de bugs, propostas de UX/UI, colaboração na implantação do módulo de telerregulador na teleconsultoria, implementação de módulos de importação de pacientes e unidades de saúde, correção de inconsistências de vazamento de permissões entre perfis, implantação de motivo obrigatório ao acessar prontuário, reorganização de campos e validações no cadastro de pacientes, reorganização visual do card de solicitação de teleconsultoria, botões de devolução à fila de telerregulação e redesenho do card de respostas da teleconsultoria com exibição mais clara das interações.",
    stack: ["PHP", "Laravel", "Vue.js", "PostgreSQL", "Docker"],
  },
  {
    company: "Conselho da Comunidade de Cuiabá",
    role: "Programador de Sistemas & Analista da Informação",
    period: "2020 - 2025",
    description:
      "Criação e manutenção de sistemas internos, análise e organização de dados institucionais e automação de processos administrativos.",
    stack: ["PHP", "Laravel", "MySQL", "JavaScript"],
  },
  {
    company: "ESPMT / SES-MT",
    role: "Estágio em TI / Educação a Distância",
    period: "2018 - 2020",
    description:
      "Suporte ao ambiente de educação a distância, administração de plataformas de ensino e apoio técnico a cursos da Escola de Saúde Pública.",
    stack: ["Moodle", "PHP", "MySQL", "Suporte TI"],
  },
];

// ---------------------------------------------------------------------------
// Projetos
// ---------------------------------------------------------------------------
export const projectFilters = [
  "Todos",
  "Next.js",
  "Laravel",
  "Supabase",
  "TypeScript",
] as const;

export type ProjectFilter = (typeof projectFilters)[number];

export type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  codeUrl?: string;
  demoUrl: string;
  privateNote?: string;
};

export const projects: Project[] = [
  {
    title: "IntegraSUS — Plataforma de Telessaúde",
    description:
      "Plataforma de Telessaúde e Saúde Digital da SES-MT em uso pelos 141 municípios de Mato Grosso, integrando teleconsultoria, telerregulação, telediagnóstico e teleatendimento. Contribuições: implantação do módulo de telerregulador, importação de pacientes e unidades de saúde, correção de vazamento de permissões entre perfis, obrigatoriedade de motivo ao acessar prontuário, reorganização do cadastro de pacientes, redesenho visual do card de teleconsultoria com exibição de interações, botões de devolução à fila de telerregulação, além de refatorações gerais de código e melhorias de UX/UI.",
    image: "/images/projects/integra-sus-telessaude.png",
    tags: ["Laravel", "PHP", "Telessaúde", "Saúde Digital"],
    demoUrl: "https://servicos.saude.mt.gov.br/telessaude/",
    privateNote: "Código privado — plataforma institucional da SES-MT",
  },
  {
    title: "Tele Educa SES",
    description:
      "Plataforma de ensino a distância da SES-MT, integrada ao Portal IntegraSUS Digital. Cursos com módulos e atividades, aulas ao vivo no Jitsi com registro de presença, declarações verificáveis por código e gamificação com XP, conquistas e ranking.",
    image: "/images/projects/tele-educa-ses.png",
    tags: ["Laravel", "Filament", "PHP", "MySQL", "Jitsi"],
    codeUrl: "https://github.com/somentebruno/TeleEducaSES",
    demoUrl: "https://teleeduca.integrasus.online/",
  },
  {
    title: "Tele Educa MT",
    description:
      "Plataforma de tele-educação em saúde feita para a Uysi, em produção. Aulas ao vivo no Jitsi ou YouTube com presença auditável, cursos no estilo Moodle com 12 tipos de recurso e declarações com verificação pública por código. Atende várias instituições na mesma instalação, com dados isolados, e tem 365 testes cobrindo permissões e isolamento.",
    image: "/images/projects/teleeducamt.svg",
    tags: ["Next.js", "TypeScript", "Supabase", "Jitsi"],
    codeUrl: "https://github.com/somentebruno/TeleEducaMT",
    demoUrl: "https://uysi.com.br/teleeduca",
  },
  {
    title: "IntegraSUS Digital",
    description:
      "Portal público e painel administrativo do programa de saúde digital da SES-MT, que leva Telessaúde, Telediagnóstico e Tele-educação aos 141 municípios e 16 Escritórios Regionais de Saúde. Inclui CMS em Filament e mapa de cobertura em D3. Integrado ao Tele Educa: com a mesma conta, o profissional acessa o portal e os cursos.",
    image: "/images/projects/integrasus.png",
    tags: ["Laravel", "Filament", "Livewire", "MySQL", "D3"],
    codeUrl: "https://github.com/somentebruno/IntegraSUSDigital",
    demoUrl: "https://integrasus.online",
  },
  {
    title: "UYSI Digital",
    description:
      "Site institucional da UYSI, agência de transformação digital e governança pública. Mapa interativo do Brasil com a cobertura por município, blog em Markdown publicado pelo Supabase sem novo deploy e páginas de LGPD com banner de cookies que trata Aceitar e Recusar com o mesmo peso.",
    image: "/images/projects/uysi.png",
    tags: ["Next.js", "Tailwind", "Supabase", "LGPD"],
    codeUrl: "https://github.com/somentebruno/uysi",
    demoUrl: "https://uysi.vercel.app/",
  },
  {
    title: "Painel de Telessaúde MT",
    description:
      "Porta de entrada única para os serviços de telessaúde da SES-MT, que antes tinham cada um o seu acesso: profissional, paciente, indicadores e os próximos módulos. Segue o manual de marca do Saúde Digital MT, tem barra de acessibilidade com fonte e alto contraste salvos entre visitas e banner de cookies com categorias.",
    image: "/images/projects/painel-telessaude.png",
    tags: ["JavaScript", "HTML/CSS", "Acessibilidade", "LGPD"],
    codeUrl: "https://github.com/somentebruno/paineltelessaudemt",
    demoUrl: "https://paineltelessaudemt.vercel.app/",
  },
  {
    title: "To-Do App",
    description:
      "Gerenciador de tarefas em React e TypeScript, feito como estudo de frontend. Edição direto na lista, reordenação por arrastar e soltar, confirmação de cada ação por toast, confete quando tudo é concluído e dados salvos no navegador.",
    image: "/images/projects/todo-app.png",
    tags: ["React", "TypeScript", "Vite", "CSS Modules"],
    codeUrl: "https://github.com/somentebruno/to-do-list-app",
    demoUrl: "https://to-do-list-app-ashen-five.vercel.app/",
  },
];

// ---------------------------------------------------------------------------
// Faixa de dados do Hero
// ---------------------------------------------------------------------------
export const heroStats: { value: string; label: string }[] = [
  { value: "2018", label: "atuando com TI" },
  { value: "3", label: "instituições públicas e sociais" },
  { value: "UFMT", label: "Engenharia de Computação" },
  { value: "SUS", label: "foco em saúde digital" },
];

// ---------------------------------------------------------------------------
// Constelação 3D do Hero (12 nós = 12 vértices do icosaedro)
// ---------------------------------------------------------------------------
export const constellationTechs: Tech[] = [
  techs.next,
  techs.react,
  techs.typescript,
  techs.tailwind,
  techs.laravel,
  techs.php,
  techs.filament,
  techs.node,
  techs.supabase,
  techs.postgres,
  techs.mysql,
  techs.docker,
];

/** Compara uma tag curta ("Tailwind") com o nome da tecnologia ("Tailwind CSS"). */
function matchesTech(tag: string, techName: string) {
  const t = tag.toLowerCase();
  const n = techName.toLowerCase();
  return n === t || n.startsWith(`${t} `);
}

/** Tag de projeto correspondente à tecnologia (ou null se nenhum projeto a usa). */
export function projectTagFor(techName: string): string | null {
  for (const p of projects) {
    const tag = p.tags.find((t) => matchesTech(t, techName));
    if (tag) return tag;
  }
  return null;
}

/** Onde a tecnologia aparece: projetos e experiências. */
export function usageOf(techName: string) {
  return {
    projects: projects
      .filter((p) => p.tags.some((t) => matchesTech(t, techName)))
      .map((p) => p.title),
    experiences: experiences
      .filter((e) => e.stack.some((s) => matchesTech(s, techName)))
      .map((e) => e.company),
  };
}
