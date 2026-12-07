# 🛠️ Especificação Técnica (Tech Spec) - Watchlog

Este documento detalha a arquitetura técnica, o modelo de dados e os contratos de API necessários para o funcionamento do sistema Watchlog.

## 1. Modelo de Dados (Diagrama ER)

Abaixo está o Diagrama Entidade-Relacionamento (DER) que representa as entidades armazenadas no banco de dados (`db.json`).

```mermaid
erDiagram
    USUARIO {
        string id PK
        string nickname
        string email UK
        string password
    }

    TORNEIO {
        string id PK
        string name
        string shortName
        string standings
        string sheets
    }
```

- **USUARIO:** armazena os dados dos usuários cadastrados no sistema.
- **TORNEIO:** armazena as informações dos torneios disponíveis.
- **POKEMON:** os dados competitivos são obtidos pela Pokémon Champions Battle Data API.
- **TIME:** as equipes favoritas são armazenadas no `localStorage` do navegador.
- **RESULTADOS:** as classificações e informações das equipes dos torneios são armazenadas em arquivos JSON separados.

## 2. Dicionário de Dados

Abaixo estão descritos os principais campos utilizados pelo sistema.

- **Coleção `users`:**
  - `id` - Identificador do usuário.
  - `nickname` - Nome de exibição do usuário.
  - `email` - E-mail utilizado no cadastro.
  - `password` - Senha cadastrada.

- **Coleção `tournaments`:**
  - `id` - Identificador do torneio.
  - `name` - Nome completo do torneio.
  - `shortName` - Nome abreviado.
  - `standings` - Caminho do arquivo JSON com a classificação.
  - `sheets` - Caminho do arquivo JSON com as equipes dos jogadores.

- **Arquivos de dados dos torneios:**
  - `standings` - Contém informações de classificação, jogadores, países, resultados e Pokémon utilizados.
  - `sheets` - Contém os detalhes dos Pokémon das equipes, incluindo espécie, item, habilidade, tipo Tera, natureza e movimentos.

## 3. Rotas e Contratos de API

O sistema utiliza o JSON Server para disponibilizar os dados locais e APIs externas para obter informações competitivas e detalhes dos Pokémon.

- **JSON Server**
  - Endereço base: `http://localhost:3000`
  - `GET /users` - Consulta os usuários cadastrados.
  - `POST /users` - Cadastra um novo usuário.
  - `GET /tournaments` - Consulta os torneios disponíveis.

- **Pokémon Champions Battle Data API**
  - Endereço base: `https://championsbattledata.com/api`
  - `GET /index` - Consulta o índice de Pokémon disponíveis.
  - `GET /rankings?format=Doubles&limit={limit}&offset={offset}` - Consulta o ranking competitivo.
  - `GET /battle/Doubles/{showdownId}` - Consulta dados competitivos de um Pokémon.
  - `GET /pokemon/{pokemonId}?format=Doubles` - Consulta informações detalhadas de um Pokémon.

- **PokéAPI**
  - Endereço base: `https://pokeapi.co/api/v2`
  - `GET /pokemon/{name}` - Consulta informações e dados básicos de um Pokémon.

## 4. Estrutura do Banco de Dados (`db.json`)

O arquivo `db.json` contém as coleções utilizadas pelo JSON Server.

```json
{
  "users": [
    {
      "id": "usuario-exemplo",
      "nickname": "Treinador",
      "email": "treinador@example.com",
      "password": "senha_exemplo"
    }
  ],
  "tournaments": [
    {
      "id": "identificador-torneio",
      "name": "Nome do torneio",
      "shortName": "Nome abreviado",
      "standings": "./data/arquivo-standings.json",
      "sheets": "./data/arquivo-sheets.json"
    }
  ],
  "$schema": "./node_modules/json-server/schema.json"
}
```

- **localStorage:** utilizado para armazenar informações da experiência do usuário, como estado de autenticação, usuário atual, equipes favoritas, Pokémon favoritos e preferências da interface.

## 5. Tecnologias Utilizadas

Abaixo estão as principais tecnologias e ferramentas utilizadas no desenvolvimento do projeto.

- **HTML5** - Estruturação das páginas.
- **CSS3** - Estilização e responsividade.
- **Bootstrap** - v5.3.9.
- **JavaScript** - Lógica e interatividade do sistema.
- **jQuery** - Manipulação de elementos e recursos da interface.
- **Fuse.js** - Pesquisa e filtragem de informações.
- **JSON Server** - v1.0.0.
- **Pokémon Champions Battle Data API** - Consulta de dados competitivos.
- **PokéAPI** - Consulta de informações dos Pokémon.
- **Node.js e NPM** - Gerenciamento do ambiente e das dependências.
- **ESLint e Prettier** - Padronização e qualidade do código.

## 6. Observações sobre a Arquitetura

- O frontend é desenvolvido com HTML, CSS, JavaScript e Bootstrap.
- O JSON Server disponibiliza os dados locais de usuários e torneios.
- As informações competitivas dos Pokémon são consultadas por meio de APIs externas.
- Os dados de classificação e equipes dos torneios são mantidos em arquivos JSON separados.
- O `localStorage` é utilizado para persistir determinadas informações no navegador.
- A autenticação e o armazenamento de senhas possuem finalidade acadêmica e não representam uma implementação segura para produção.