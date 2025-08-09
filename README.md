## NLW Agents (Frontend)

Aplicação web desenvolvida durante o evento da Rocketseat (NLW). Este repositório contém o frontend do projeto NLW Agents, construído com React, Vite, TypeScript e Tailwind CSS.

### Tecnologias principais

- **React 19** e **TypeScript 5**
- **Vite 7** (bundler/dev server)
- **Tailwind CSS 4** (+ plugin `@tailwindcss/vite` e `tw-animate-css`)
- **React Router 7** (roteamento)
- **TanStack Query 5** (estado/requests de dados)
- **React Hook Form** + **Zod** (formulários e validação)
- **Day.js** (datas/relativos)
- **Radix UI** (Slot/Label), **lucide-react** (ícones)
- **class-variance-authority**, **clsx**, **tailwind-merge** (gestão de classes)
- Dev tooling: **Biome** (lint/format), **@vitejs/plugin-react**

### Padrões e organização

- **Estrutura**
  - `src/pages`: páginas e rotas da aplicação
  - `src/components` e `src/components/ui`: componentes reutilizáveis (UI)
  - `src/lib`: utilitários (ex.: `utils.ts`, `dayjs.ts`)
- **Alias de import**: `@` aponta para `./src` (configurado em `vite.config.ts`)
- **Estilos**: Tailwind CSS com tokens (CSS variables) e modo escuro via classe `.dark` no `body`
- **Componentes UI**: uso de `cn()` (clsx + tailwind-merge) e `class-variance-authority` para variantes
- **Roteamento**: React Router (`/`, `/room/:roomId`, `/room/:roomId/audio`)
- **Data fetching/cache**: TanStack Query (`QueryClientProvider` no `App`)
- **Formulários**: React Hook Form + Zod
- **Qualidade**: Biome configurado em `biome.jsonc`

### Requisitos

- Node.js 20+ e npm (ou pnpm/yarn, se preferir)

### Como rodar o projeto

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Ambiente de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Build de produção:
   ```bash
   npm run build
   ```
4. Preview do build:
   ```bash
   npm run preview
   ```

### Configurações úteis

- Tailwind habilitado via plugin do Vite (`@tailwindcss/vite`) e importado em `src/index.css`
- Alias `@` definido em `vite.config.ts`
- Lint/format por **Biome** (config em `biome.jsonc`)

---

Projeto: NLW Agents — desenvolvido durante o evento da Rocketseat.

# NLW Agents (Frontend)

> Projeto desenvolvido durante o evento NLW Agents da Rocketseat.

## Tecnologias
- React 19 + TypeScript
- Vite 7 com `@vitejs/plugin-react`
- React Router 7
- TanStack Query 5
- Tailwind CSS 4 (`@tailwindcss/vite`) + `tw-animate-css`
- shadcn/ui (estilo "new-york") + `lucide-react`
- Utilitários: `class-variance-authority`, `tailwind-merge`, `clsx`
- Qualidade de código: Biome 2 (preset `ultracite`)

## Padrões
- Rotas em `src/App.tsx` com páginas em `src/pages/*`.
- Componentes reutilizáveis em `src/components/ui/*` seguindo práticas do shadcn/ui.
- Estilos e tokens em `src/index.css` (CSS variables + Tailwind).
- Alias `@` aponta para `src` (ver `vite.config.ts`).

## Setup e execução
Pré‑requisitos: Node.js LTS e npm.

```bash
# instalar dependências
npm install

# ambiente de desenvolvimento (HMR)
npm run dev

# build de produção
npm run build

# servir build localmente
npm run preview
```

## Configuração
- Tailwind: importado em `src/index.css` e plugin ativado em `vite.config.ts`.
- Biome: `biome.jsonc` com `extends: ["ultracite"]` e `semicolons: asNeeded`.
  - Aplicar correções automaticamente (opcional):
    ```bash
    npx biome check --write .
    ```
- VS Code: `.vscode/settings.json` habilita formatOnSave com Biome e organize imports.

## Estrutura (resumo)
- `src/App.tsx`: definição de rotas
- `src/pages/*`: páginas (`create-room.tsx`, `room.tsx`)
- `src/components/ui/*`: componentes de UI
- `src/lib/*`: utilitários
- `src/index.css`: estilos globais e tokens

---
Uso educacional/demonstração. Adapte conforme sua necessidade.
