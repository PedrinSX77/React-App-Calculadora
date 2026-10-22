# 📟 Calculadora Moderna em React & TypeScript

Uma calculadora moderna desenvolvida com **React**, **TypeScript** e **styled-components**, focada em boas práticas de tipagem estática, design moderno (Dark Neumorphic/Glassmorphism) e previsibilidade de fluxo.

---

## 🎨 Demonstração & Design
* Interface moderna com tema escuro e cantos arredondados;
* Botões com microinterações de clique e variantes visuais (operadores em destaque, botão de reset e números);
* Visor digital embutido com tipografia limpa e responsiva.

---

## ✅ Funcionalidades
- **Entrada Numérica:** Digitação contínua e concatenação segura de valores.
- **Operações Suportadas:**
  - Soma (`+`)
  - Subtração (`-`)
  - Multiplicação (`x`)
  - Divisão (`/`)
- **Expressão Dinâmica:** Visualização em tempo real da conta sendo montada (ex: `12 + 3`).
- **Limpeza Rápida:** Botão `AC` (*All Clear*) para resetar o estado.
- **Resultado Preciso:** Cálculo instantâneo ao acionar `=`.

---

## 🧠 Aprendizados & TypeScript Aplicado
- **Contratos com Interfaces:** Tipagem estrita de props dos componentes ([`ButtonProps`](file:///C:/Users/pedro/IdeaProjects/React-App-Calculadora/src/Components/Button/index.tsx) e [`InputProps`](file:///C:/Users/pedro/IdeaProjects/React-App-Calculadora/src/Components/Input/index.tsx)) com propriedades opcionais (`?`).
- **Union Types Literais:** Restrição de operadores via tipo (`type OperationType = '+' | '-' | 'x' | '/' | null;`), eliminando erros de digitação em tempo de compilação.
- **Tipagem de Hooks Genéricos:** Gerenciamento seguro de estado com `useState<OperationType>(null)`.
- **Tipagem no Styled Components:** Criação de variantes de botões usando props transitórias tipadas (`$variant`).
- **Tratamento de Nulos no DOM:** Asserção de tipo `as HTMLElement` na montagem do React 18+.

---

## 🛠️ Tecnologias
- **React 19**
- **TypeScript 5**
- **styled-components**
- **Create React App**

---

## ▶️ Como Rodar o Projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- `npm` ou `yarn`

### Instalação e Execução
```bash
# 1. Clonar o repositório
git clone https://github.com/PedrinSX77/React-App-Calculadora.git

# 2. Entrar na pasta do projeto
cd React-App-Calculadora

# 3. Instalar as dependências
npm install

# 4. Executar em modo de desenvolvimento
npm start
```

Abra no navegador em [http://localhost:3000](http://localhost:3000).

---

## 📁 Estrutura do Projeto
```
src/
├── Components/
│   ├── Button/
│   │   ├── index.tsx      # Componente de botão tipado
│   │   └── style.ts       # Estilos e variantes de botões
│   └── Input/
│       ├── index.tsx      # Visor da calculadora tipado
│       └── style.js       # Estilos do visor
├── App.tsx                # Lógica principal, estados e layout
├── global.js              # Reset e fontes globais
├── index.tsx              # Ponto de entrada React + TypeScript
└── styles.js              # Layout do gabinete e grid
```
