#!/bin/bash

# Script para atualizar, testar, fazer build e publicar o pacote no npm
# Uso: ./publish.sh [patch|minor|major]

set -e  # Para a execução em caso de erro

# Cores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Função para imprimir mensagens coloridas
print_step() {
    echo -e "${BLUE}==>${NC} ${1}"
}

print_success() {
    echo -e "${GREEN}✓${NC} ${1}"
}

print_error() {
    echo -e "${RED}✗${NC} ${1}"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} ${1}"
}

# Verifica se há alterações não commitadas
if [[ -n $(git status -s) ]]; then
    print_error "Existem alterações não commitadas. Commit ou descarte as alterações antes de publicar."
    exit 1
fi

# Verifica se está na branch main
CURRENT_BRANCH=$(git branch --show-current)
if [[ "$CURRENT_BRANCH" != "main" ]]; then
    print_warning "Você não está na branch main (branch atual: $CURRENT_BRANCH)"
    read -p "Deseja continuar? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Define o tipo de versão (patch, minor ou major)
VERSION_TYPE=${1:-patch}

print_step "Iniciando processo de publicação..."
echo

# Atualiza dependências
print_step "Atualizando dependências..."
pnpm update
print_success "Dependências atualizadas"
echo

# Executa testes
print_step "Executando testes..."
pnpm run test
print_success "Testes executados com sucesso"
echo

# Faz o build
print_step "Criando build..."
pnpm run build
print_success "Build criado com sucesso"
echo

# Incrementa a versão
print_step "Incrementando versão ($VERSION_TYPE)..."
pnpm version $VERSION_TYPE
NEW_VERSION=$(node -p "require('./package.json').version")
print_success "Nova versão: $NEW_VERSION"
echo

# Faz commit da nova versão
print_step "Commitando nova versão..."
git add .
git commit -m "chore: release v$NEW_VERSION" --allow-empty
print_success "Commit realizado"
echo

# Cria tag
print_step "Criando tag v$NEW_VERSION..."
git tag "v$NEW_VERSION"
print_success "Tag criada"
echo

# Publica no npm
print_step "Publicando no npm..."
echo -e "${YELLOW}Digite o código OTP (2FA) do npm:${NC}"
read -p "OTP: " OTP_CODE
pnpm publish --no-git-checks --otp=$OTP_CODE --access=public
print_success "Pacote publicado no npm"
echo

# Envia alterações para o repositório
print_step "Enviando alterações para o repositório..."
git push origin $CURRENT_BRANCH
git push origin --tags
print_success "Alterações enviadas"
echo

print_success "✨ Publicação concluída com sucesso! Versão $NEW_VERSION publicada."
