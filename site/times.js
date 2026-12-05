const tournamentParams = new URLSearchParams(window.location.search);

const initialTournament = tournamentParams.get("tournament");
const initialPlace = tournamentParams.get("place");

const tournamentSelection = document.getElementById("wl-tournament-selection");
const tournamentSelectionList = document.getElementById("wl-tournament-selection-list");

const tournamentTeams = document.getElementById("wl-tournament-teams");
const tournamentTeamList = document.getElementById("wl-tournament-team-list");
const selectedTournamentName = document.getElementById("wl-selected-tournament-name");

const tournamentSection = document.getElementById("wl-tournament-team");
const teamContainer = document.getElementById("wl-tournament-team-content");

const backToTournaments = document.getElementById("wl-back-to-tournaments");

// Arquivos e informações de cada torneio.
let TOURNAMENT_DATA = {};

// Evita inserir conteúdo dos JSON diretamente como HTML sem tratamento.
function escapeTournamentHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Guarda os dados carregados dos torneios.
const tournamentCache = {};

// Carrega os dados de um torneio.
async function loadTournamentData(tournamentId) {
    if (tournamentCache[tournamentId]) {
        return tournamentCache[tournamentId];
    }

    const selectedTournament = TOURNAMENT_DATA[tournamentId];

    if (!selectedTournament) {
        throw new Error("Torneio não encontrado.");
    }

    const [standingsResponse, sheetsResponse] = await Promise.all([
        fetch(selectedTournament.standings),
        fetch(selectedTournament.sheets)
    ]);

    if (!standingsResponse.ok || !sheetsResponse.ok) {
        throw new Error("Não foi possível carregar os dados do torneio.");
    }

    const standingsData = await standingsResponse.json();
    const sheets = await sheetsResponse.json();

    const rows = Array.isArray(standingsData)
        ? standingsData
        : standingsData.rows || [];

    tournamentCache[tournamentId] = {
        tournament: selectedTournament,
        rows,
        sheets
    };

    return tournamentCache[tournamentId];
}

async function loadTournamentList() {
    try {
        const response = await fetch("http://localhost:3000/tournaments");

        if (!response.ok)
            throw new Error("Não foi possível carregar os torneios.");

        const tournaments = await response.json();

        TOURNAMENT_DATA = Object.fromEntries(
            tournaments.map(tournament => [tournament.id, tournament])
        );

        renderTournamentSelection();

    } catch (error) {
        console.error("Erro ao carregar torneios:", error);

        tournamentSelectionList.innerHTML = `
            <p class="text-danger">
                Não foi possível carregar os torneios. Verifique se o servidor está ativo.
            </p>
        `;
    }
}

// Monta os cards de seleção dos torneios.
function renderTournamentSelection() {
    tournamentSelectionList.innerHTML = Object.entries(TOURNAMENT_DATA)
        .map(([id, tournament]) => `
            <div class="col-12 col-md-6">
                <button
                    type="button"
                    class="wl-card p-3 w-100 text-start border-0"
                    data-select-tournament="${id}">

                    <div class="d-flex align-items-center justify-content-between gap-2">
                        <div>
                            <h3 class="h6 fw-bold text-white mb-1">
                                ${escapeTournamentHTML(tournament.shortName)}
                            </h3>

                            <p class="fs-xs text-slate-muted mb-0">
                                ${escapeTournamentHTML(tournament.name)}
                            </p>
                        </div>

                        <span class="text-cyan fs-4">→</span>
                    </div>

                </button>
            </div>
        `).join("");
}

// Abre a listagem de equipes de um torneio.
async function selectTournament(tournamentId) {
    const selectedTournament = TOURNAMENT_DATA[tournamentId];

    if (!selectedTournament) return;

    tournamentSelection.classList.add("d-none");
    tournamentTeams.classList.remove("d-none");
    tournamentSection.classList.add("d-none");

    selectedTournamentName.textContent = selectedTournament.name;

    tournamentTeamList.innerHTML = `
        <div class="wl-card p-3">
            <p class="fs-xs text-slate-muted mb-0">
                Carregando equipes...
            </p>
        </div>
    `;

    try {
        const data = await loadTournamentData(tournamentId);

        // Filtra somente jogadores com equipe publicada.
        const availableTeams = data.rows.filter(row => {
            const position = Number(row[0]);
            const team = data.sheets[String(position)];

            return Number(row[6]) === 1 &&
                Array.isArray(team) &&
                team.length > 0;
        });

        if (availableTeams.length === 0) {
            tournamentTeamList.textContent =
                "Nenhuma equipe publicada neste torneio.";

            return;
        }

        tournamentTeamList.innerHTML = availableTeams.map(player => {
            const position = Number(player[0]);
            const team = data.sheets[String(position)];

            return `
                <article
                    class="wl-card p-3"
                    data-open-team="${position}"
                    style="cursor:pointer;">

                    <div class="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">

                        <div class="min-w-0">
                            <div class="d-flex align-items-center gap-2 flex-wrap">
                                <h3 class="h6 fw-bold text-white mb-0">
                                    ${position}º — ${escapeTournamentHTML(player[2])}
                                </h3>

                                <span class="badge bg-emerald-subtle-wl fs-xxs">
                                    Equipe disponível
                                </span>
                            </div>

                            <p class="fs-xs text-slate-muted mb-1 mt-2">
                                ${escapeTournamentHTML(player[4])}
                                · ${escapeTournamentHTML(selectedTournament.shortName)}
                            </p>

                            <p class="fs-xs text-slate-muted mb-0">
                                ${team.length} Pokémon
                            </p>
                        </div>

                        <div class="d-flex align-items-center gap-2 flex-shrink-0">

                        <button
                            type="button"
                            class="btn btn-sm wl-btn-dark px-3 py-2 fs-xs wl-save-team-btn"
                            data-team-id="${tournamentId}-${position}">
                            <span class="wl-save-icon">☆</span>
                            <span class="wl-save-label">Salvar Time</span>
                        </button>

                            <span class="text-cyan fs-5">→</span>

                        </div>

                    </div>
                </article>
            `;
        }).join("");

        window.watchlogFavorites.updateSaveTeamButtons();

    } catch (error) {
        console.error("Erro ao carregar torneio:", error);

        tournamentTeamList.textContent =
            "Não foi possível carregar as equipes deste torneio.";
    }
}

// Abre os detalhes de uma equipe.
async function openTournamentTeam(tournamentId, position) {
    const selectedTournament = TOURNAMENT_DATA[tournamentId];

    if (!selectedTournament) return;

    try {
        const data = await loadTournamentData(tournamentId);

        const player = data.rows.find(
            row => Number(row[0]) === Number(position)
        );

        if (!player || Number(player[6]) !== 1) {
            throw new Error("Equipe não disponível.");
        }

        const team = data.sheets[String(position)];

        if (!Array.isArray(team) || team.length === 0) {
            throw new Error("Equipe não disponível.");
        }

        tournamentTeams.classList.add("d-none");
        tournamentSection.classList.remove("d-none");

        teamContainer.innerHTML = `
            <p class="fs-xs text-slate-muted">
                Carregando detalhes da equipe...
            </p>
        `;

        const tournamentPaste = buildTournamentPaste(team);

        // Gera os cards dos Pokémon.
        const pokemonCards = await Promise.all(
            team.map(async pokemon => {
                const imageUrl = await getOfficialArtwork(pokemon.s);
                const pokemonName = formatPokemonName(pokemon.s);

                return `
                    <div class="col-12 col-sm-6 col-xl-4">
                        <article class="wl-card-dark p-3 h-100">

                            <div class="d-flex justify-content-center mb-2">
                                ${imageUrl ? `
                                    <img
                                        src="${escapeTournamentHTML(imageUrl)}"
                                        alt="${escapeTournamentHTML(pokemonName)}"
                                        class="img-fluid"
                                        style="height:140px; object-fit:contain;"
                                    >
                                ` : `
                                    <span class="text-slate-muted fs-xs">
                                        Imagem indisponível no momento.
                                    </span>
                                `}
                            </div>

                            <h3 class="h6 fw-bold text-white mb-3">
                                ${escapeTournamentHTML(pokemonName)}
                            </h3>

                            <p class="fs-xs text-slate-muted mb-1">
                                Item:
                                <span class="text-white">
                                    ${escapeTournamentHTML(pokemon.item)}
                                </span>
                            </p>

                            <p class="fs-xs text-slate-muted mb-1">
                                Habilidade:
                                <span class="text-white">
                                    ${escapeTournamentHTML(pokemon.ab)}
                                </span>
                            </p>

                            <p class="fs-xs text-slate-muted mb-3">
                                Natureza:
                                <span class="text-white">
                                    ${escapeTournamentHTML(pokemon.nature)}
                                </span>
                            </p>

                            <p class="fs-xs fw-bold text-white mb-2">
                                Golpes
                            </p>

                            <ul class="fs-xs text-slate-muted mb-0 ps-3">
                                ${pokemon.moves.map(move => `
                                    <li>${escapeTournamentHTML(move)}</li>
                                `).join("")}
                            </ul>

                        </article>
                    </div>
                `;
            })
        );

        teamContainer.innerHTML = `
            <div class="d-flex flex-column gap-3">

                <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">

                    <div>
                        <h2 class="h5 fw-bold text-white mb-1">
                            ${escapeTournamentHTML(player[2])}
                        </h2>

                        <p class="fs-xs text-slate-muted mb-1">
                            ${escapeTournamentHTML(selectedTournament.shortName)}
                            · ${position}º colocado
                        </p>

                        <p class="fs-xs text-slate-muted mb-0">
                            ${escapeTournamentHTML(player[3])}
                            · ${escapeTournamentHTML(player[4])}
                        </p>
                    </div>

                    <button
                        type="button"
                        id="wl-tournament-export"
                        class="btn btn-sm wl-btn-cyan px-3 py-2 fs-xs fw-bold">
                        📋 Exportar equipe
                    </button>

                </div>

                <div class="row g-3">
                    ${pokemonCards.join("")}
                </div>

                <div>
                    <button
                        type="button"
                        id="wl-back-to-team-list"
                        class="btn btn-sm wl-btn-dark px-3 py-2 fs-xs">
                        ← Voltar às equipes
                    </button>
                </div>

            </div>
        `;

        // Abre o modal de exportação existente.
        document.getElementById("wl-tournament-export")
            .addEventListener("click", () => {
                window.openPasteModalData({
                    name: `Equipe — ${player[2]}`,
                    format: "Pokémon Champions VGC",
                    author: selectedTournament.name,
                    replicaId: "Não disponível",
                    paste: tournamentPaste
                });
            });

        document.getElementById("wl-back-to-team-list")
            .addEventListener("click", () => {
                tournamentSection.classList.add("d-none");
                tournamentTeams.classList.remove("d-none");
            });

    } catch (error) {
        console.error("Erro ao abrir equipe:", error);

        teamContainer.textContent =
            "Não foi possível carregar os detalhes da equipe.";
    }
}

// Busca a artwork oficial do Pokémon.
async function getOfficialArtwork(slug) {
    async function fetchArtwork(name) {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${name}`
        );

        if (!response.ok)
            throw new Error(`Erro HTTP: ${response.status}`);

        const data = await response.json();

        return data.sprites?.other?.["official-artwork"]?.front_default ?? null;
    }

    try {
        let image = null;

        try {
            image = await fetchArtwork(slug);
        } catch (error) {
            console.warn(`Falha ao buscar artwork de ${slug}:`, error);
        }

        const artworkFallbacks = {
            basculegion:
                "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/902.png",

            indeedee:
                "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/876.png"
        };

        if (!image && artworkFallbacks[slug]) {
            image = artworkFallbacks[slug];
        }

        return image ?? "";

    } catch (error) {
        console.warn(`Não foi possível carregar a artwork de ${slug}:`, error);
        return "";
    }
}

// Converte a equipe para o formato de texto de exportação.
function buildTournamentPaste(team) {
    return team.map(pokemon => {
        const species = pokemon.s
            .split("-")
            .map(part => part.charAt(0).toUpperCase() + part.slice(1))
            .join("-");

        return [
            `${species} @ ${pokemon.item}`,
            `Ability: ${pokemon.ab}`,
            `${pokemon.nature} Nature`,
            pokemon.tera ? `Tera Type: ${pokemon.tera}` : "",
            ...pokemon.moves.map(move => `- ${move}`)
        ].filter(Boolean).join("\n");

    }).join("\n\n");
}

// Formata o nome da espécie para exibição.
function formatPokemonName(slug) {
    return slug
        .split("-")
        .map(part => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

// Eventos da seleção dos torneios.
tournamentSelectionList.addEventListener("click", event => {
    const button = event.target.closest("[data-select-tournament]");

    if (!button) return;

    selectTournament(button.dataset.selectTournament);
});

// Eventos da listagem de equipes.
tournamentTeamList.addEventListener("click", event => {
    const saveButton = event.target.closest(".wl-save-team-btn");

    if (saveButton) {
        event.stopPropagation();

        window.watchlogFavorites.toggleSaveTeam(
            saveButton.dataset.teamId
        );

        return;
    }

    const teamCard = event.target.closest("[data-open-team]");

    if (!teamCard) return;

    openTournamentTeam(
        Object.keys(TOURNAMENT_DATA).find(id =>
            !tournamentTeams.classList.contains("d-none") &&
            id === selectedTournamentId
        ),
        teamCard.dataset.openTeam
    );
});

// Guarda o torneio atualmente selecionado.
let selectedTournamentId = null;

// Seleciona o torneio e atualiza o estado atual.
const originalSelectTournament = selectTournament;

selectTournament = async function(tournamentId) {
    selectedTournamentId = tournamentId;
    await originalSelectTournament(tournamentId);
};

// Botão para voltar à seleção de torneios.
backToTournaments.addEventListener("click", () => {
    tournamentTeams.classList.add("d-none");
    tournamentSection.classList.add("d-none");
    tournamentSelection.classList.remove("d-none");

    selectedTournamentId = null;
});

// Inicialização.
async function initTournamentPage() {
    await loadTournamentList();

    // Compatibilidade com links antigos que já abrem um torneio.
    if (initialTournament && TOURNAMENT_DATA[initialTournament]) {
        await selectTournament(initialTournament);
        if (initialPlace) {
            openTournamentTeam(initialTournament, initialPlace);
        }
    }
}

initTournamentPage();