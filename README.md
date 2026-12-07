# Watchlog

### **Autor:** Leonardo Antunes Domingues da Silva

Este projeto tem como objetivo ajudar pessoas que querem entender mais sobre o universo competitivo de pokémon.

O frontend da aplicação foi desenvolvido com HTML, CSS e JavaScript e o backend foi simulado pela implementação de uma API Fake, usando o JSON Server.

## 📚 Documentação do Projeto

Para entender as regras de negócio, o escopo e a arquitetura técnica da aplicação, consulte os documentos abaixo:

- [📄 Product Requirements Document (PRD)](./docs/design-system.md) - Visão geral, atores e histórias de usuário.
- [🛠️ Especificação Técnica (Tech Spec)](./docs/architecture.md) - Diagrama de banco de dados (DER), dicionário de dados e rotas da API (JSON Server).

## 🎨 Design

- [🎨 Design System](./docs/design-system.md) - Identidade visual
- [🖼️ Protótipo no Stitch](https://stitch.google.com/projects/379207594918958856) - Telas interativas da aplicação.

## 🌐 Site em Produção - GitHub Pages

[ Acessar Watchlog VGC ](https://leonardoantunes.github.io/watchlog/)

## 💻 Tecnologias e Dependências(Analisar Futuramente)

- **HTML5 e CSS3:** Estruturação e estilização das páginas.
- **Bootstrap 5.3.9:** Framework CSS para layouts responsivos e componentes.
- **JavaScript:** Lógica e interatividade da aplicação.
- **jQuery:** Manipulação do DOM e eventos.
- **Fuse.js:** Busca textual nos dados.
- **JSON Server:** Simulação de uma API REST para persistência e consulta de dados.
- **Pokémon Champions Battle Data API:** Consulta de dados competitivos dos Pokémon.
- **Node.js e NPM:** Gerenciamento das dependências.
- **ESLint e Prettier:** Análise e padronização do código.

## ✅ Checklist | Indicadores de Desempenho (ID) dos Resultados de Aprendizagem (RA)

#### RA1 - Utilizar Frameworks CSS para estilização de elementos HTML e criação de layouts responsivos.

- [X] ID 01 - Prototipa interfaces adaptáveis para no mínimo os tamanhos de tela mobile e desktop, usando ferramentas de design tradicionais (Figma, Quant UX ou Sketch) ou IA (Stitch).
- [X] ID 02 - Implementa layout responsivo com Framework CSS (Bootstrap, Materialize, Tailwind + DaisyUI) usando Flexbox ou Grid do próprio framework.
- [X] ID 03 - Implementa layout responsivo com CSS puro, usando Flexbox ou Grid Layout.
- [X] ID 04 - Utiliza componentes prontos de um Framework CSS (ex.: card, button) e componentes JavaScript do framework (ex.: modal, carousel).
- [X] ID 05 - Cria layout fluido usando unidades relativas (vw, vh, %, em, rem) no lugar de unidades fixas (px).
- [X] ID 06 - Aplica um Design System consistente (cores, tipografia, padrões de componentes) em toda a aplicação.
- [ ] ID 07 - Utiliza Sass (SCSS) com ou sem framework, aplicando variáveis, mixins e funções para modularizar o código.
- [X] ID 08 - Aplica tipografia responsiva (media queries mobile first) ou tipografia fluida (função clamp() + unidades relativas).
- [X] ID 09 - Aplica técnicas de responsividade de imagens usando CSS (object-fit, containers com unidades relativas).
- [X] ID 10 - Otimiza imagens usando formatos modernos (WebP) e carregamento adaptativo (srcset, picture, ou parâmetros do Cloudinary).

#### RA2 - Realizar tratamento de formulários e aplicar validações customizadas no lado cliente.

- [X] ID 11 - Implementa validação HTML nativa (campos obrigatórios, tipos, limites de caracteres) com mensagens de erro/sucesso no lado cliente.
- [X] ID 12 - Aplica expressões regulares (REGEX) para validações customizadas (e-mail, telefone, datas, etc.)
- [X] ID 13 - Utiliza elementos de seleção em formulários (checkbox, radio, select) para coleta de dados.
- [X] ID 14 - Implementa leitura e escrita no Web Storage (localStorage/sessionStorage) para persistir dados localmente.

#### RA3 - Aplicar ferramentas para otimização do processo de desenvolvimento web.

- [X] ID 15 - Configura ambiente com Node.js e NPM para gerenciamento de pacotes e dependências.
- [X] ID 16 - Utiliza boas práticas de versionamento no Git/GitHub (branch main ou branches específicos, uso de .gitignore).
- [X] ID 17 - Mantém um README.md padronizado, conforme template da disciplina, com checklist preenchido.
- [X] ID 18 - Organiza arquivos do projeto de forma modular, seguindo padrão de exemplo fornecido.
- [X] ID 19 - Configura linters e formatadores (ESLint, Prettier) para manter qualidade e padronização do código.

#### RA4 - Aplicar bibliotecas de funções e componentes em JavaScript para aprimorar a interatividade de páginas web.

- [X] ID 20 - Utiliza jQuery para manipulação do DOM e interatividade (eventos, animações, manipulação de elementos)
- [X] ID 21 - Integra e configura um plugin jQuery relevante (ex.: jQuery Mask Plugin).

#### RA5 - Efetuar requisições assíncronas para uma API fake e APIs públicas, permitindo a obtenção e manipulação de dados dinamicamente.

- [X] ID 22 - Realiza requisições assíncronas para uma API fake (ex.: JSON Server) para persistir dados de um formulário.
- [X] ID 23 - Realiza requisições assíncronas para uma API fake para exibir dados na página.
- [X] ID 24 - Realiza requisições assíncronas para APIs públicas reais (OpenWeather, ViaCEP etc.), exibindo os dados e tratando erros.

## 🚀 Manual de execução

- Clonar o repositório com `git clone https://github.com/LeonardoAntunes/watchlog.git`
- Abrir o projeto no editor Visual Studio Code (VS Code).
- Abrir um terminal pelo VS Code ou qualquer terminal do seu Sistema Operacional apontando para o diretório raiz do projeto.
- Instalar as dependências contidas no `package.json`.
  - Comando: `npm install`
- Executar a API Fake (JSON Server).
  - Comando: `npx json-server db.json --port 3000`
  - O comando deve ser executado no diretório raiz do projeto, onde está localizado o arquivo `db.json`.
  - Por padrão, a aplicação JSON Server executa no endereço `localhost:3000`.
  - Mantenha o terminal aberto enquanto utilizar as funcionalidades que dependem da API.
- Executar o projeto frontend.
  - Abrir a pasta `site` no VS Code.
  - Abrir o arquivo `index.html` com a extensão Live Server.
  - Mantenha o JSON Server e o Live Server em execução simultaneamente.
- Acessar a versão publicada pelo GitHub Pages: `https://leonardoantunes.github.io/watchlog/`.
  - Observação: a versão publicada hospeda os arquivos estáticos do frontend. As funcionalidades que dependem do JSON Server exigem uma API hospedada separadamente.

## Telas do projeto

### Página inicial
![Página inicial](docs/imagens/TelaPrincipal.png)

### Times
![Página de times](docs/imagens/Times.png)

### Torneios
![Página de torneios](docs/imagens/Torneios.png)

### Detalhes do Pokémon
![Detalhes do Pokémon](docs/imagens/Detalhes.png)

### Login e cadastro
![Login e cadastro](docs/imagens/PerfildoUsuario.png)