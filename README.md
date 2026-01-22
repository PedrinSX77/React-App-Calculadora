# 📟 Calculadora React Simples

Uma calculadora simples feita com **React**, com suporte a operações básicas e exibição da expressão completa na tela.

## ✅ Funcionalidades
- Digitação de números
- Operações:
  - Soma (`+`)
  - Subtração (`-`)
  - Multiplicação (`x`)
  - Divisão (`/`)
- Exibe a expressão completa (ex: `12 + 3`)
- Botão **AC** para limpar
- Resultado com `=`

## 🧠 O que aprendi nesse projeto
- Componentes React e passagem de props (`Button`, `Input`)
- Estado com `useState` (número atual, primeiro número e operação)
- Fluxo de calculadora:
  - armazenar primeiro número → escolher operação → digitar segundo número → calcular
- Renderização derivada: a expressão exibida é montada a partir do estado

## 🛠️ Tecnologias
- React
- JavaScript
- styled-components

## ▶️ Como rodar o projeto

### Pré-requisitos
- Node.js 18+ (recomendado)
- npm **ou** pnpm

### Instalação e execução
```bash
# clonar
git clone https://github.com/PedrinSX777/React-App-Calculadora.git

# entrar na pasta
cd React-App-Calculadora

# instalar dependências
npm install

# rodar
npm run dev
```

Abra no navegador o link que aparecer (geralmente http://localhost:5173).

## 📁 Estrutura do projeto (resumo)
```
src/
  Components/
    Button/
      index.js
      style.js
    Input/
      index.js
      style.js
  App.js
  global.js
  index.js
  styles.js
  ```
