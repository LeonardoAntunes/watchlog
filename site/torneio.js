const TOURNAMENTS = [
    {
        id: "regional-baltimore-2027",
        name: "Baltimore Regional Championships 2027",
        location: "Estados Unidos",
        date: "18–20 Set 2026",
        regulation: "M-C",
        division: "Masters",
        standings: "./data/baltimore-standings.json",
        sheets: "./data/baltimore-sheets.json"
    },
    {
        id: "regional-brisbane-2027",
        name: "Brisbane Regional 2027",
        location: "Austrália",
        date: "26–27 Set 2026",
        regulation: "M-C",
        division: "Masters",
        standings: "./data/brisbane-standings.json",
        sheets: "./data/brisbane-sheets.json"
    },
    {
        id: "regional-louisville-2027",
        name: "Louisville Regional 2027",
        location: "Estados Unidos",
        date: "10–11 Out 2026",
        regulation: "M-C",
        division: "Masters",
        standings: "./data/louisville-standings.json",
        sheets: "./data/louisville-sheets.json"
    },
    {
        id: "regional-stuttgart-2027",
        name: "Stuttgart Regional 2027",
        location: "Alemanha",
        date: "28–29 Nov 2026",
        regulation: "M-C",
        division: "Masters",
        standings: "./data/stutgart-standings.json",
        sheets: "./data/stutgart-sheets.json"
    }
];

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Gera os cards dos eventos cadastrados.
function renderTournamentCards() {
    const container = document.getElementById("wl-tournament-list");

    if (!container) return;

    container.innerHTML = TOURNAMENTS.map(tournament => `
        <div class="col d-flex flex-column gap-3">

            <article class="wl-card p-3 p-md-4">

                <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
                    <span class="badge bg-cyan-subtle-wl fs-xxs">
                        Regional
                    </span>

                    <span class="font-mono-num fs-2xs text-cyan">
                        ${escapeHTML(tournament.regulation)}
                    </span>
                </div>

                <h3 class="h6 fw-bold text-white mb-2">
                    ${escapeHTML(tournament.name)}
                </h3>

                <div class="d-flex flex-column gap-1 mb-3">
                    <span class="fs-xs text-slate-muted">
                        ${escapeHTML(tournament.location)}
                    </span>

                    <span class="fs-xs text-slate-muted">
                        ${escapeHTML(tournament.date)}
                    </span>

                    <span class="fs-xs text-slate-muted">
                        ${escapeHTML(tournament.division)} Division
                    </span>
                </div>

                <button
                    type="button"
                    class="btn btn-sm wl-btn-cyan w-100 py-2 fs-xs fw-bold wl-view-tournament"
                    data-tournament-id="${escapeHTML(tournament.id)}"
                    aria-expanded="false">
                    Ver classificação →
                </button>

            </article>

            <!-- Classificação individual do torneio -->
            <section
                id="wl-results-${escapeHTML(tournament.id)}"
                class="wl-card p-3 p-md-4 d-none">

                <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">

                    <div>
                        <span class="badge bg-cyan-subtle-wl fs-xxs mb-1">
                            Regulation ${escapeHTML(tournament.regulation)}
                        </span>

                        <h4 class="h6 fw-bold text-white mb-1">
                            Classificação
                        </h4>

                        <p class="fs-xs text-slate-muted mb-0">
                            ${escapeHTML(tournament.location)} ·
                            ${escapeHTML(tournament.date)}
                        </p>
                    </div>

                    <button
                        type="button"
                        class="btn btn-sm wl-btn-dark px-3 py-2 fs-xs wl-close-tournament"
                        data-tournament-id="${escapeHTML(tournament.id)}">
                        Fechar ×
                    </button>

                </div>

                <div
                    id="wl-standings-${escapeHTML(tournament.id)}"
                    class="d-flex flex-column gap-2">

                </div>

            </section>

        </div>
    `).join("");

    // Eventos dos botões de classificação.
    container.querySelectorAll(".wl-view-tournament").forEach(button => {
        button.addEventListener("click", () => {
            const tournament = TOURNAMENTS.find(
                item => item.id === button.dataset.tournamentId
            );

            if (tournament) toggleTournamentStandings(tournament, button);
        });
    });

    // Eventos dos botões de fechar.
    container.querySelectorAll(".wl-close-tournament").forEach(button => {
        button.addEventListener("click", () => {
            const tournament = TOURNAMENTS.find(
                item => item.id === button.dataset.tournamentId
            );

            if (!tournament) return;

            const resultsSection = document.getElementById(
                `wl-results-${tournament.id}`
            );

            const viewButton = container.querySelector(
                `.wl-view-tournament[data-tournament-id="${tournament.id}"]`
            );

            resultsSection.classList.add("d-none");

            viewButton.textContent = "Ver classificação →";
            viewButton.setAttribute("aria-expanded", "false");
        });
    });
}

// Abre ou fecha a classificação do torneio selecionado.
function toggleTournamentStandings(tournament, button) {
    const resultsSection = document.getElementById(
        `wl-results-${tournament.id}`
    );

    const isOpen = !resultsSection.classList.contains("d-none");

    if (isOpen) {
        resultsSection.classList.add("d-none");
        button.textContent = "Ver classificação →";
        button.setAttribute("aria-expanded", "false");
        return;
    }

    resultsSection.classList.remove("d-none");

    button.textContent = "Ocultar classificação ↑";
    button.setAttribute("aria-expanded", "true");

    // Evita carregar novamente um JSON já carregado.
    if (resultsSection.dataset.loaded === "true") {
        resultsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
        return;
    }

    loadTournamentStandings(tournament);

    resultsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Carrega a classificação do evento selecionado.
async function loadTournamentStandings(tournament) {
    const container = document.getElementById(
        `wl-standings-${tournament.id}`
    );

    container.innerHTML = `
        <p class="fs-xs text-slate-muted mb-0">
            Carregando classificação...
        </p>
    `;

    try {
        const response = await fetch(tournament.standings);

        if (!response.ok)
            throw new Error(`Erro HTTP: ${response.status}`);

        const data = await response.json();
        const rows = Array.isArray(data) ? data : data.rows || [];

        const top16 = rows
            .filter(row => Number(row[0]) >= 1 && Number(row[0]) <= 16)
            .sort((a, b) => Number(a[0]) - Number(b[0]));

        if (top16.length === 0) {
            container.innerHTML = `
                <p class="text-slate-muted fs-xs mb-0">
                    Nenhuma classificação encontrada.
                </p>
            `;
            return;
        }

        container.innerHTML = top16.map(row => {
            const place = Number(row[0]);
            const playerName = escapeHTML(row[2]);
            const country = escapeHTML(row[3]);
            const record = escapeHTML(row[4]);
            const hasSheet = Number(row[6]) === 1;

            const playerContent = hasSheet
                ? `<a href="times.html?tournament=${encodeURIComponent(tournament.id)}&place=${place}"
                    class="text-white text-decoration-none fw-bold fs-xs">
                    ${playerName}
                   </a>`
                : `<strong class="text-white fs-xs">${playerName}</strong>`;

            return `
                <div class="wl-card-dark p-2 px-3
                    d-flex flex-wrap justify-content-between
                    align-items-center gap-2">

                    <div class="d-flex align-items-center gap-2">
                        <span class="badge bg-cyan-subtle-wl font-mono-num">
                            ${place}º
                        </span>

                        <div>
                            ${playerContent}

                            <div class="text-slate-muted fs-2xs">
                                ${country} · ${record}
                            </div>
                        </div>
                    </div>

                    <span class="badge ${
                        hasSheet ? "bg-emerald-subtle-wl" : "bg-secondary"
                    } fs-2xs">
                        ${hasSheet ? "Equipe publicada" : "Sem ficha"}
                    </span>
                </div>
            `;
        }).join("");

        // Marca que a classificação já foi carregada.
        document.getElementById(
            `wl-results-${tournament.id}`
        ).dataset.loaded = "true";

    } catch (error) {
        console.error("Erro ao carregar classificação:", error);

        container.innerHTML = `
            <p class="text-danger fs-xs mb-0">
                Não foi possível carregar os resultados do torneio.
            </p>
        `;
    }
}

// Inicializa a página.
renderTournamentCards();