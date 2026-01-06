# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Suporte para CNPJs alfanuméricos (válidos a partir de 2026)
- Nova função `isCNPJAlphanumeric()` para validar CNPJs alfanuméricos
- Nova função `formatToCNPJAlphanumeric()` para formatar CNPJs alfanuméricos
- Novo helper `mapToAlphanumeric()` para processar strings alfanuméricas

### Changed

- `isCNPJ()` agora aceita tanto CNPJs numéricos quanto alfanuméricos
- `isCPFOrCNPJ()` agora aceita CNPJs alfanuméricos
- `formatToCPFOrCNPJ()` agora detecta e formata automaticamente CNPJs alfanuméricos
- Documentação atualizada (README.md e README.en.md) com exemplos de CNPJs alfanuméricos
- Arquivo de exemplos (example.ts) atualizado com demonstrações de CNPJs alfanuméricos

## [1.0.0] - 2026-01-06

### Added

- Fork do projeto original `brazilian-values` que aparentemente foi descontinuado
- Modernização completa da stack de desenvolvimento
- Suporte para Node.js >= 18.0.0
- Build system moderno usando `tsup`
- Testes com `vitest` ao invés de `ava`
- TypeScript com configurações estritas (strict mode completo)
- Executor TypeScript moderno (`tsx`)
- Gerenciador de pacotes `pnpm`
- Exports modernos ESM e CJS
- Source maps para melhor debugging
- Arquivo CONTRIBUTING.md com guia de desenvolvimento

### Changed

- Atualizado TypeScript de 4.0.3 para 5.9.3
- Substituído `bili` por `tsup` para builds mais rápidos
- Substituído `ava` por `vitest` para testes mais rápidos
- Substituído `ts-node` por `tsx` para execução TypeScript
- Estrutura de exports modernizada seguindo padrões Node.js atuais
- Todos os testes convertidos para sintaxe Vitest
- Configuração TypeScript atualizada para padrões 2026
- Correções de tipos para compatibilidade com modo strict do TypeScript

### Removed

- Dependências antigas e deprecadas
- Suporte para targets antigos (agora ES2020+)
- Configuração do AVA
- Build tools obsoletos

### Migration Guide

Se você está vindo do pacote original `brazilian-values`:

```bash
# Antes
npm install brazilian-values

# Agora
npm install brazilian-values-v2
```

O código de uso permanece 100% compatível:

```javascript
// Antes
import { formatToCPF, isCPF } from "brazilian-values";

// Agora (mesma API)
import { formatToCPF, isCPF } from "brazilian-values-v2";
```
