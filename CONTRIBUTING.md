# Contribuindo para brazilian-values-v2

## Desenvolvimento

Este projeto utiliza ferramentas modernas para desenvolvimento:

- **pnpm** - Gerenciador de pacotes rápido e eficiente
- **tsup** - Build system TypeScript ultra-rápido
- **vitest** - Framework de testes moderno e rápido
- **tsx** - Executor TypeScript para desenvolvimento

### Pré-requisitos

- Node.js >= 18.0.0
- pnpm >= 9.0.0

Instale o pnpm globalmente se ainda não tiver:

```bash
npm install -g pnpm
```

### Instalação

```bash
pnpm install
```

### Scripts Disponíveis

```bash
# Executar testes
pnpm test

# Executar testes em modo watch
pnpm test:watch

# Executar testes unitários apenas
pnpm test:unit

# Verificação de tipos TypeScript
pnpm test:types

# Build do projeto
pnpm build

# Build em modo watch (desenvolvimento)
pnpm dev
```

### Estrutura do Projeto

```
src/
├── brazilian-values.ts    # Entry point principal
├── formatters/           # Funções de formatação
├── validators/          # Funções de validação
├── parsers/            # Funções de parsing
└── helpers/           # Utilitários internos

test/
├── formatters.test.ts  # Testes de formatadores
├── validators.test.ts  # Testes de validadores
└── parsers.test.ts    # Testes de parsers
```

### Workflow de Desenvolvimento

1. Faça suas alterações no código
2. Execute `pnpm dev` para build contínuo
3. Execute `pnpm test:watch` em outro terminal para testes contínuos
4. Commit suas alterações seguindo Conventional Commits

### Build

O projeto utiliza `tsup` que gera:

- CommonJS (`.js`)
- ES Modules (`.mjs`)
- TypeScript Declarations (`.d.ts`)

### Testes

Usamos Vitest para testes. Para adicionar novos testes:

```typescript
import { describe, test, expect } from "vitest";

describe("MinhaNovaSuite", () => {
  test("deve fazer algo", () => {
    expect(true).toBe(true);
  });
});
```

### Publicação

```bash
# Certifique-se que todos os testes passam
pnpm test

# Build do projeto
pnpm build

# Publicar no NPM
npm publish
```
