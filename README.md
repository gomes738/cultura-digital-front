Educador Digital — Front-end
🧠 Sobre o projeto

O Educador Digital é uma aplicação web desenvolvida para auxiliar professores na criação, organização e visualização de materiais pedagógicos, com foco em Cultura Digital e alinhamento à BNCC.

Este repositório contém exclusivamente o front-end da aplicação, desenvolvido para o Hackathon, com uma interface moderna, intuitiva e preparada para futura integração com um backend e serviços de Inteligência Artificial.

🎯 Objetivo do Front-end

O front-end tem como objetivo:

Oferecer uma experiência simples e intuitiva para professores

Permitir a criação de disciplinas com nome livre e etapa/ano

Organizar unidades de ensino (aulas) dentro das disciplinas

Simular a geração de materiais educacionais (plano de aula, atividades e slides)

Servir como base sólida para integração futura com IA e backend

🧩 Funcionalidades atuais

📊 Dashboard

Visão geral das disciplinas

Ação rápida para criação de aulas

Histórico recente de materiais

📘 Disciplinas

Criar disciplina com nome personalizado

Definir etapa (Fundamental) e ano/série

Listar disciplinas criadas

📄 Unidades (Aulas)

Criar unidades dentro de uma disciplina

Selecionar quais materiais serão gerados

Visualizar os materiais gerados (simulação)

🔀 Navegação SPA

Navegação fluida entre páginas sem recarregar a aplicação

🛠️ Tecnologias utilizadas

Este front-end foi desenvolvido utilizando:

React

TypeScript

Vite (ambiente de desenvolvimento)

React Router DOM (roteamento)

Tailwind CSS (estilização)

Context API (preparado para estado global)

localStorage (persistência temporária de dados)

🏗️ Estrutura do projeto
src/
├── componentes/     # Componentes reutilizáveis (cards, header, etc)
├── paginas/         # Páginas da aplicação
├── rotas/           # Configuração de rotas (React Router)
├── contextos/       # Contextos globais (estado)
├── App.tsx          # Componente principal
├── main.tsx         # Ponto de entrada


A arquitetura foi pensada para facilitar:

Manutenção

Escalabilidade

Integração futura com backend e IA

💻 Como rodar o projeto localmente
Pré-requisitos

Node.js (versão 18 ou superior)

npm ou yarn

Passo a passo
# Instalar dependências
npm install

# Rodar o projeto em ambiente de desenvolvimento
npm run dev


Após isso, acesse no navegador o endereço exibido no terminal, normalmente:

http://localhost:5173

🚀 Próximos passos planejados

Integração com backend

Persistência real de dados (API + banco)

Integração com Inteligência Artificial

Geração real de planos de aula, atividades e slides

Autenticação de usuários

Novas funcionalidades pedagógicas

🏁 Considerações finais

Este front-end foi desenvolvido como parte de um projeto de hackathon, priorizando clareza, usabilidade e alinhamento com os requisitos do desafio.

Ele está pronto para:

Demonstração

Evolução técnica

Integração com serviços externos
