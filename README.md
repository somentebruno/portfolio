# Portfólio — Bruno Lucas

Portfólio pessoal de Bruno Lucas, Engenheiro de Computação (UFMT) e desenvolvedor full-stack com foco em saúde digital, SaaS multi-tenant e aplicações web escaláveis.

Página única em português, com seções de apresentação, sobre, serviços, habilidades, experiência, projetos e contato.

## Destaques

- Hero com constelação 3D das tecnologias (React Three Fiber) e papéis que se alternam.
- Seção "Sobre" com cena 3D própria.
- Projetos em carrossel, com filtro por tecnologia.
- Animações de entrada com Framer Motion.
- Conteúdo centralizado em um único arquivo de dados.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) e React 19
- TypeScript
- Tailwind CSS 4
- Three.js com `@react-three/fiber` e `@react-three/drei`
- Framer Motion
- Embla Carousel
- Radix UI e Lucide Icons

## Como rodar

Requer Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

| Comando         | O que faz                       |
| --------------- | ------------------------------- |
| `npm run dev`   | Servidor de desenvolvimento     |
| `npm run build` | Build de produção               |
| `npm run start` | Serve o build de produção       |
| `npm run lint`  | Verificação com ESLint          |

## Como editar o conteúdo

Textos, links, projetos, experiências e tecnologias ficam em `src/data/portfolio.ts`. Não é preciso mexer nos componentes para atualizar o portfólio.

Arquivos que o site espera em `public/`:

- `images/perfil.jpg`: foto de perfil.
- `cv.pdf`: currículo para download.
- `images/projects/`: capturas de tela dos projetos, referenciadas no campo `image` de cada projeto.

## Estrutura

```
src/
  app/          layout, página inicial, ícones e estilos globais
  components/
    sections/   seções da página (hero, sobre, projetos, contato...)
    three/      cenas 3D
    ui/         componentes de interface reutilizáveis
    motion/     utilitários de animação
  data/         conteúdo do portfólio
  lib/          utilitários
public/         imagens e arquivos estáticos
```

## Deploy

Feito para a [Vercel](https://vercel.com): importe o repositório e o build roda sem configuração extra.

## Contato

- GitHub: [@somentebruno](https://github.com/somentebruno)
- LinkedIn: [linkedin.com/in/blsf](https://www.linkedin.com/in/blsf/)
