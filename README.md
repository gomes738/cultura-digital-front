# 📚 Educador Digital — Front-end

## 🧠 Visão Geral

O **Educador Digital** é uma aplicação web desenvolvida para auxiliar **professores do Ensino Fundamental** na **criação, organização e visualização de materiais pedagógicos**, com foco em **Cultura Digital**, alinhado à **BNCC**.

Este repositório contém o **front-end da aplicação**, desenvolvido durante um **Hackathon**, com uma interface moderna, intuitiva e preparada para integração futura com **backend** e **Inteligência Artificial**.

---

## 🎯 Objetivo do Projeto

O Educador Digital tem como objetivo:

- Facilitar a **organização pedagógica** do professor  
- Permitir a **criação de disciplinas e unidades de ensino**
- Apoiar o planejamento de aulas alinhadas à **BNCC**
- Simular a **geração de materiais educacionais com IA**
- Servir como base para evolução com backend e serviços inteligentes  

---

## 🧩 Funcionalidades Implementadas (Front-end)

### 📊 Dashboard
- Visão geral das disciplinas cadastradas
- Card de **Ação Rápida** para criação de aulas
- Histórico recente de materiais gerados (simulado)

### 📘 Disciplinas
- Criação de disciplina com **nome livre**
- Definição de **etapa de ensino** (ex: Fundamental I ou II)
- Seleção de **ano/série** (ex: 5º Ano)
- Listagem de disciplinas no dashboard

### 📄 Unidades (Aulas)
- Criação de unidades dentro das disciplinas
- Seleção de materiais a serem gerados:
  - Plano de aula
  - Atividade avaliativa
  - Slides de apoio
- Visualização da unidade criada (simulação)

### 🔀 Navegação
- Navegação fluida no padrão **SPA (Single Page Application)**
- Rotas bem definidas para disciplinas e unidades

---

## 🛠️ Tecnologias Utilizadas

- **React**
- **TypeScript**
- **Vite**
- **React Router DOM**
- **Tailwind CSS**
- **Context API** (estrutura preparada)
- **localStorage** (persistência temporária de dados)

---

## 🏗️ Arquitetura do Front-end

A aplicação segue uma arquitetura simples, clara e escalável:

```txt
src/
├── componentes/     # Componentes reutilizáveis
├── paginas/         # Páginas da aplicação
├── rotas/           # Configuração de rotas
├── contextos/       # Contextos globais
├── App.tsx          # Componente principal
├── main.tsx         # Ponto de entrada
Essa organização facilita:

Manutenção

Evolução do projeto

Integração com backend futuramente

💻 Como Executar o Projeto Localmente
Pré-requisitos
Node.js (versão 18 ou superior)

npm ou yarn

Passos para execução:

npm install

npm run dev

Após isso, o projeto estará disponível em:

http://localhost:5173
