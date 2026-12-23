# Sérgio Pedra - Site Institucional

Landing page institucional de Sérgio Pedra: escritor e mentor de candidatos a concursos públicos, com destaque para o projeto de podcast "Café com Pão de Queijo".

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, export estático)
- TypeScript
- Tailwind CSS
- GSAP (animações de scroll)
- next-themes (tema claro/escuro)
- Zustand (estado de UI)
- Zod (validação de formulário)
- react-toastify (feedback de UI)
- lucide-react (ícones)

O site é gerado como **export estático puro** (`output: 'export'`) - sem servidor Node em produção, hospedável em qualquer CDN/host estático (Vercel, VPS com nginx, etc).

## Pré-requisitos

- Node.js 20+
- npm

## Configuração

Copie o arquivo de exemplo e preencha com os valores reais:

```bash
cp .env.example .env.local
```

| Variável | Descrição |
|---|---|
| `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | Endpoint do serviço externo de formulário (Web3Forms) |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Access key do Web3Forms (pública por design, vai no body do POST) |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | ID do Google Analytics 4 - deixe vazio para não carregar analytics |

`.env.local` nunca é versionado (`.gitignore`). Em produção (Vercel ou outro host), configure as mesmas variáveis no painel do serviço de deploy.

## Desenvolvimento

```bash
npm install
npm run dev
```

Abre em `http://localhost:3000`.

## Build de produção

```bash
npm run build
```

Gera o site estático em `out/`. Para pré-visualizar localmente o resultado do build (não use `npm run start`, que espera um servidor Node - este projeto não tem um):

```bash
npx serve out
```

## Deploy

Compatível com qualquer host estático:

- **Vercel**: importe o repositório, configure as env vars no painel - a Vercel detecta o `output: 'export'` automaticamente.
- **VPS/nginx**: sirva o conteúdo de `out/` como arquivos estáticos.

## Estrutura do projeto

```
src/
  app/         - rotas (App Router): página inicial, política de privacidade, metadata
  components/
    sections/  - seções da landing page (Hero, About, Mentorias, etc.)
    ui/        - primitivos reutilizáveis (Button, ThemeToggle, etc.)
    dev/       - ferramentas de desenvolvimento (nunca entram no build de produção)
  lib/
    content/   - todo o texto e links do site, centralizados
    validations/ - schemas Zod
    store/     - estado global (Zustand)
    animations/  - hooks de animação (GSAP)
  types/       - tipos TypeScript compartilhados
public/
  images/      - fotos e capas de livros
```
