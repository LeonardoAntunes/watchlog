#🎨 Design System — Watchlog (Competitive Analytics VGC)

Neste projeto, desenvolvemos uma interface analítica voltada para competidores de alto nível de Pokémon Champions (VGC Doubles), combinando a estética de telemetria esports com o rigor analítico de dados em tempo real.

### 1. Framework Base & Arquitetura Visual

- **Framework Escolhido:** Bootstrap 5 (Customizado via Sass / Variáveis CSS nativas)
- **Motivação:** Proporciona um sistema de grid robusto de 12 colunas (container-fluid, row, col-*), componentes padronizados prontos para produção (Navbar, Cards, Badges, Modals, Progress bars) e flexibilidade completa para sobrescrever variáveis de tema via classes utilitárias e regras Sass, permitindo um visual Dark Esports profissional sem abrir mão da consistência e facilidade de manutenção do Bootstrap.

### 2. Paleta de Cores (Customização de Variáveis)

As variáveis de cor foram integradas ao tema customizado do Bootstrap ($theme-colors) para oferecer contraste cirúrgico em monitores e telas mobile sob iluminação de arena ou ambientes escuros:

- **Cor Primária ($primary / Ação & Telemetria Ativa):** #06B6D4 (Cyan / Electric Cyan)
  - _Uso:_ Botões principais (.btn-primary), indicadores de telemetria em tempo real (LIVE S3), barras de progresso (.progress-bar.bg-primary) e foco em inputs de busca. Simboliza precisão tecnológica e agilidade esportiva.
- **Hover / Foco:** #0891B2 (Cyan 600) para feedback tátil imediato.
- **Cor Secundária ($secondary / Tática & Estratégia):** #3B82F6 (Royal Tactical Blue)
  - _Uso:_ Badges táticos (.badge.bg-secondary), links secundários, filtros avançados e marcadores de chaveamento.
- **Cor de Fundo (Canvas Global / $body-bg):** #0F131D (Dark Esports Slate)
  - _Uso:_ Fundo padrão de todas as páginas da aplicação para reduzir a fadiga visual durante longas sessões de análise competitiva.
- **Superfícies & Containers ($card-bg / Painéis Elevados):** #131824 e #171B26
  - _Uso:_ Superfícies elevadas para cards de Pokémon (.card), esquadrões de torneio e painéis laterais de sinergia, delimitados por bordas translúcidas sutis (border: 1px solid rgba(255, 255, 255, 0.08)).


**Cores Semânticas de Performance & Status:**
- **Sucesso / Winrate Positiva ($success):** #10B981 (Emerald 500) — Taxas de vitória superiores a 50%, partidas vitoriosas e status de conexão online.
- **Aviso / Meta Leader #1 ($warning):** #F59E0B (Amber 500) — Badges de campeão invicto, Rank #1 e avisos táticos de meta.
- **Perigo / Fraqueza Crítica ($danger):** #EF4444 (Red 500) — Matriz de counters, fraquezas 4x a gelo/fada e alertas de ameaça em campo.
- **Informativo / Tags de Torneio ($info): #38BDF8 (Sky Blue)** — Marcadores de rodadas, tags M-B e metadados informativos.
Tipagens Oficiais de Batalha (18 Tipos VGC):
- **Cores utilitárias de alto contraste para badges de tipos:** (Dragão #4F46E5, Terrestre #B45309, Grama #15803D, Fantasma #6B21A8, Água #0284C7, Fogo #EA580C, Aço #475569, Fada #DB2777).


### 3. Tipografia

Importada via Google Fonts para criar uma divisão funcional rigorosa entre leitura geral e telemetria numérica:
- Títulos, Navegação e Textos Gerais: Plus Jakarta Sans, system-ui, sans-serif. Pesos utilizados: 400, 500, 600, 700 e 800.
  - _Motivação:_ Proporcionar boa legibilidade e uma aparência moderna aos elementos da interface.

- Métricas Numéricas, Rental Codes & Spreads: JetBrains Mono, ui-monospace, monospace. Pesos utilizados: 500, 600 e 700.
  - _Motivação:_ facilitar a leitura de porcentagens, rankings, estatísticas e identificadores de equipes, mantendo o alinhamento dos caracteres numéricos.

### 4. Diretrizes de Uso de Componentes

Regras de aplicação dos componentes do Bootstrap dentro da lógica analítica e competitiva do Watchlog:

- *Botões de Ação (.btn):** Utilizados para ações importantes, como autenticação, exportação de equipes e gerenciamento de favoritos. Os estilos personalizados incluem .wl-btn-cyan, .wl-btn-dark e .wl-btn-ghost.
- **Cards Analíticos (wl.card):** Utilizados para agrupar informações de Pokémon, equipes e outros conteúdos. Possuem fundo elevado, bordas discretas e cantos arredondados.
- **Cards de Destaque (.wl-hero-card):** Utilizados para destacar informações importantes, combinando gradientes, bordas em ciano e organização interna dos elementos.
- **Tabelas de Metagame (wl.table):**  Utilizadas para apresentar informações competitivas em linhas e colunas, com destaque para cabeçalhos, divisores e estados de interação.
- **Badges & Tags de Identificação (.badge):** Utilizados para identificar tipagens, classificações, posições no ranking e informações complementares.
- **Spreads de EVs e Regras do Regulamento:** Toda ficha técnica de Pokémon deve respeitar a soma limite de 66 EVs (padrão oficial Champions Reg M-B), destacando o arquétipo de velocidade (+Spe) e dano em fontes monoespaçadas.
- **Campos de Formulário (.wl-form-control):** Utilizados em campos de busca e formulários, mantendo o fundo escuro e o destaque ciano durante a interação e o foco.
- **Avatares (.wl-avatar):** Utilizados para exibir imagens de Pokémon e elementos de identificação visual. Os modificadores .wl-avatar-xs, .wl-avatar-sm e .wl-avatar-lg definem diferentes dimensões.
- **Notificações (.wl-toast):** Utilizadas para apresentar mensagens temporárias de feedback ao usuário, como ações de salvamento.
- **Botões de Favoritos:** os estados .is-saved indicam visualmente quando um time ou Pokémon está salvo pelo usuário.
