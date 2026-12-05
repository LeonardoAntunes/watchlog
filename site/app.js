/**
 * WATCHLOG VGC - Core Application JavaScript (Arquivo Único)
 * 
 * Funcionalidades centralizadas:
 * 1. Menu Lateral Mobile/Tablet (Drawer Interativo via JavaScript)
 * 2. Gerenciador de Sessão e Autenticação (Login / Logout / Estado na Navbar)
 * 3. Sistema de Favoritar / Salvar Times do Meta (com redirecionamento para login)
 * 4. Sistema de Favoritar / Salvar Pokémon do Meta (com sincronização no Perfil)
 * 5. Modal Interativo de Exportação de Times (Pokémon Showdown / Replica ID)
 * 6. Busca Rápida e Filtro em Tempo Real de Pokémon
 */

(function () {
  'use strict';

  /* ==========================================================================
     METADADOS COMPETITIVOS (Times e Pokémon para Sincronização)
     ========================================================================== */
  const POKE_IMAGES = {"Garchomp": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737212/DPArt_445_xjvrgs.webp", "Sinistcha": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737246/pokemon-sinistcha_huyyrg.png", "Basculegion (M)": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737314/902_dcctlg.png", "Basculegion": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737314/902_dcctlg.png", "Whimsicott": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737334/547_h8g0ua.png", "Kingambit": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737372/983_udn3px.png", "Staraptor": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737387/398_wunupr.png", "Incineroar": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737410/727_veehay.png", "Charizard": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737437/006_silyt3.png", "Gholdengo": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737455/1000_a7b87v.png", "Annihilape": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737478/979_d4e1zc.png", "Rillaboom": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737493/812_slmb8k.png", "Farigiraf": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737509/981_bizl2n.png", "Swampert": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737522/260_j7griq.png", "Pelipper": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737540/279_xp7dam.png", "Archaludon": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737540/279_xp7dam.png", "Torkoal": "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737563/324_li6qjk.png"};
  const TEAMS_DATA = {
    1: {
      id: "1",
      name: "Solar Quake Hyper Offense",
      replicaId: "S9H3AEGYV9",
      format: "Pokémon Champions Reg M-B (Season 3)",
      author: "Lucas 'ChompVGC' Mendes",
      winRate: "68.4% (38V - 18D)",
      desc: "Sinergia agressiva com Garchomp e Charizard sob Sol com suporte de Prankster Tailwind.",
      pokemon: [
        { abbr: "GCH", name: "Garchomp", img: POKE_IMAGES["Garchomp"] || "", item: "Clear Amulet", role: "Rough Skin · Jolly", bg: "linear-gradient(135deg,#1e1b4b,#0f172a)", color: "#22d3ee" },
        { abbr: "CHZ", name: "Charizard", img: POKE_IMAGES["Charizard"] || "", item: "Charizardite Y", role: "Drought · Timid", bg: "linear-gradient(135deg,#451a03,#0f172a)", color: "#fbbf24" },
        { abbr: "WHI", name: "Whimsicott", img: POKE_IMAGES["Whimsicott"] || "", item: "Focus Sash", role: "Prankster · Timid", bg: "linear-gradient(135deg,#022c22,#0f172a)", color: "#34d399" },
        { abbr: "KNG", name: "Kingambit", img: POKE_IMAGES["Kingambit"] || "", item: "Black Glasses", role: "Defiant · Adamant", bg: "linear-gradient(135deg,#172554,#0f172a)", color: "#38bdf8" },
        { abbr: "SIN", name: "Sinistcha", img: POKE_IMAGES["Sinistcha"] || "", item: "Sitrus Berry", role: "Hospitality · Relaxed", bg: "linear-gradient(135deg,#022c22,#0f172a)", color: "#34d399" },
        { abbr: "BAS", name: "Basculegion", img: POKE_IMAGES["Basculegion"] || "", item: "Mystic Water", role: "Adaptability · Adamant", bg: "linear-gradient(135deg,#1e1b4b,#0f172a)", color: "#38bdf8" }
      ],
      paste: `=== Solar Quake Hyper Offense (Pokémon Champions Reg M-B) ===\nReplica Team ID: S9H3AEGYV9\n\n1. Garchomp @ Clear Amulet\n   Hab: Rough Skin | Nature: Jolly\n   SPs: 2 HP / 32 Atk / 32 Spe (66/66 SP · 330 VP)\n   Golpes: Earthquake / Dragon Claw / Stomping Tantrum / Protect\n\n2. Charizard @ Charizardite Y\n   Hab: Drought | Nature: Timid\n   SPs: 2 HP / 32 SpA / 32 Spe (66/66 SP · 330 VP)\n   Golpes: Heat Wave / Solar Beam / Air Slash / Protect\n\n3. Whimsicott @ Focus Sash\n   Hab: Prankster | Nature: Timid\n   SPs: 2 HP / 32 SpA / 32 Spe (66/66 SP · 330 VP)\n   Golpes: Tailwind / Moonblast / Encore / Protect\n\n4. Kingambit @ Black Glasses\n   Hab: Defiant | Nature: Adamant\n   SPs: 32 HP / 32 Atk / 2 SpD (66/66 SP · 330 VP)\n   Golpes: Kowtow Cleave / Sucker Punch / Iron Head / Protect\n\n5. Sinistcha @ Sitrus Berry\n   Hab: Hospitality | Nature: Relaxed\n   SPs: 32 HP / 24 Def / 10 SpD (66/66 SP · 330 VP)\n   Golpes: Matcha Gotcha / Rage Powder / Trick Room / Life Dew\n\n6. Basculegion (M) @ Mystic Water\n   Hab: Adaptability | Nature: Adamant\n   SPs: 2 HP / 32 Atk / 32 Spe (66/66 SP · 330 VP)\n   Golpes: Wave Crash / Last Respects / Aqua Jet / Flip Turn`
    },
    2: {
      id: "2",
      name: "Scarf Gambit Balance",
      replicaId: "K7M2PQRX4L",
      format: "Pokémon Champions Reg M-B (Season 3)",
      author: "Gabriel 'GabeVGC' Torres",
      winRate: "62.5% (25V - 15D)",
      desc: "Ciclo de Intimidate com pivô rápido de Choice Scarf em Staraptor e finalização com Sucker Punch.",
      pokemon: [
        { abbr: "GCH", name: "Garchomp", img: POKE_IMAGES["Garchomp"] || "", item: "Life Orb", role: "Rough Skin · Jolly", bg: "linear-gradient(135deg,#1e1b4b,#0f172a)", color: "#22d3ee" },
        { abbr: "STR", name: "Staraptor", img: POKE_IMAGES["Staraptor"] || "", item: "Choice Scarf", role: "Intimidate · Jolly", bg: "linear-gradient(135deg,#1e293b,#0f172a)", color: "#818cf8" },
        { abbr: "INC", name: "Incineroar", img: POKE_IMAGES["Incineroar"] || "", item: "Sitrus Berry", role: "Intimidate · Careful", bg: "linear-gradient(135deg,#451a03,#0f172a)", color: "#fbbf24" },
        { abbr: "SIN", name: "Sinistcha", img: POKE_IMAGES["Sinistcha"] || "", item: "Rocky Helmet", role: "Hospitality · Bold", bg: "linear-gradient(135deg,#022c22,#0f172a)", color: "#34d399" },
        { abbr: "KNG", name: "Kingambit", img: POKE_IMAGES["Kingambit"] || "", item: "Leftovers", role: "Defiant · Adamant", bg: "linear-gradient(135deg,#172554,#0f172a)", color: "#38bdf8" },
        { abbr: "WHI", name: "Whimsicott", img: POKE_IMAGES["Whimsicott"] || "", item: "Focus Sash", role: "Prankster · Timid", bg: "linear-gradient(135deg,#022c22,#0f172a)", color: "#34d399" }
      ],
      paste: `=== Scarf Gambit Balance (Pokémon Champions Reg M-B) ===\nReplica Team ID: K7M2PQRX4L\n\n1. Garchomp @ Life Orb\n   Hab: Rough Skin | Nature: Jolly\n   SPs: 2 HP / 32 Atk / 32 Spe (66/66 SP · 330 VP)\n   Golpes: Earthquake / Dragon Claw / Rock Slide / Protect\n\n2. Staraptor @ Choice Scarf\n   Hab: Intimidate | Nature: Jolly\n   SPs: 32 HP / 2 Atk / 32 Spe (66/66 SP · 330 VP)\n   Golpes: Brave Bird / Close Combat / U-turn / Final Gambit\n\n3. Incineroar @ Sitrus Berry\n   Hab: Intimidate | Nature: Careful\n   SPs: 32 HP / 2 Atk / 14 Def / 18 SpD (66/66 SP · 330 VP)\n   Golpes: Fake Out / Parting Shot / Flare Blitz / Knock Off\n\n4. Sinistcha @ Rocky Helmet\n   Hab: Hospitality | Nature: Bold\n   SPs: 32 HP / 26 Def / 8 SpD (66/66 SP · 330 VP)\n   Golpes: Matcha Gotcha / Rage Powder / Trick Room / Shadow Ball\n\n5. Kingambit @ Leftovers\n   Hab: Defiant | Nature: Adamant\n   SPs: 32 HP / 32 Atk / 2 Def (66/66 SP · 330 VP)\n   Golpes: Kowtow Cleave / Sucker Punch / Iron Head / Protect\n\n6. Whimsicott @ Focus Sash\n   Hab: Prankster | Nature: Timid\n   SPs: 32 HP / 2 SpA / 32 Spe (66/66 SP · 330 VP)\n   Golpes: Tailwind / Moonblast / Encore / Helping Hand`
    },
    3: {
      id: "3",
      name: "Dual Mode Speed Control",
      replicaId: "V4N8TCBW2Y",
      format: "Pokémon Champions Reg M-B (Season 3)",
      author: "Thiago 'VGCPro' Lima",
      winRate: "58.0% (18V - 13D)",
      desc: "Alternância fluida entre Tailwind rápido e Trick Room com Mental Herb em Sinistcha.",
      pokemon: [
        { abbr: "BAS", name: "Basculegion", img: POKE_IMAGES["Basculegion"] || "", item: "Life Orb", role: "Adaptability · Adamant", bg: "linear-gradient(135deg,#1e1b4b,#0f172a)", color: "#22d3ee" },
        { abbr: "SIN", name: "Sinistcha", img: POKE_IMAGES["Sinistcha"] || "", item: "Mental Herb", role: "Hospitality · Sassy", bg: "linear-gradient(135deg,#022c22,#0f172a)", color: "#34d399" },
        { abbr: "CHZ", name: "Charizard", img: POKE_IMAGES["Charizard"] || "", item: "Charizardite Y", role: "Drought · Modest", bg: "linear-gradient(135deg,#451a03,#0f172a)", color: "#fbbf24" },
        { abbr: "GCH", name: "Garchomp", img: POKE_IMAGES["Garchomp"] || "", item: "Focus Sash", role: "Rough Skin · Jolly", bg: "linear-gradient(135deg,#1e1b4b,#0f172a)", color: "#22d3ee" },
        { abbr: "KNG", name: "Kingambit", img: POKE_IMAGES["Kingambit"] || "", item: "Black Glasses", role: "Defiant · Brave", bg: "linear-gradient(135deg,#172554,#0f172a)", color: "#38bdf8" },
        { abbr: "INC", name: "Incineroar", img: POKE_IMAGES["Incineroar"] || "", item: "Sitrus Berry", role: "Intimidate · Impish", bg: "linear-gradient(135deg,#451a03,#0f172a)", color: "#fbbf24" }
      ],
      paste: `=== Dual Mode Speed Control (Pokémon Champions Reg M-B) ===\nReplica Team ID: V4N8TCBW2Y\n\n1. Basculegion (M) @ Life Orb\n   Hab: Adaptability | Nature: Adamant\n   SPs: 16 HP / 32 Atk / 18 Spe (66/66 SP · 330 VP)\n   Golpes: Wave Crash / Last Respects / Aqua Jet / Flip Turn\n\n2. Sinistcha @ Mental Herb\n   Hab: Hospitality | Nature: Sassy\n   SPs: 32 HP / 18 Def / 16 SpD (66/66 SP · 330 VP)\n   Golpes: Matcha Gotcha / Trick Room / Rage Powder / Life Dew\n\n3. Charizard @ Charizardite Y\n   Hab: Drought | Nature: Modest\n   SPs: 14 HP / 32 SpA / 20 Spe (66/66 SP · 330 VP)\n   Golpes: Heat Wave / Solar Beam / Overheat / Protect\n\n4. Garchomp @ Focus Sash\n   Hab: Rough Skin | Nature: Jolly\n   SPs: 2 HP / 32 Atk / 32 Spe (66/66 SP · 330 VP)\n   Golpes: Earthquake / Stomping Tantrum / Dragon Claw / Protect\n\n5. Kingambit @ Black Glasses\n   Hab: Defiant | Nature: Brave\n   SPs: 32 HP / 32 Atk / 2 SpD (66/66 SP · 330 VP)\n   Golpes: Kowtow Cleave / Sucker Punch / Iron Head / Protect\n\n6. Incineroar @ Sitrus Berry\n   Hab: Intimidate | Nature: Impish\n   SPs: 32 HP / 20 Def / 14 SpD (66/66 SP · 330 VP)\n   Golpes: Fake Out / Parting Shot / Flare Blitz / Will-O-Wisp`
    }
  };

  const POKEMON_DATA = {
    "Garchomp": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737212/DPArt_445_xjvrgs.webp",  rank: "#1", use: "48.05%", item: "Clear Amulet", build: "Jolly (58.4%) · 2 HP / 32 Atk / 32 Spe", wr: "71.4%", abbr: "GCH", bg: "linear-gradient(135deg,#1e1b4b,#0f172a)", color: "#22d3ee" },
    "Sinistcha": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737246/pokemon-sinistcha_huyyrg.png",  rank: "#2", use: "48.58%", item: "Sitrus Berry", build: "Relaxed (54.2%) · 32 HP / 24 Def / 10 SpD", wr: "65.8%", abbr: "SIN", bg: "linear-gradient(135deg,#022c22,#0f172a)", color: "#34d399" },
    "Basculegion (M)": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737314/902_dcctlg.png",  rank: "#3", use: "46.20%", item: "Mystic Water", build: "Adamant (61.5%) · 16 HP / 32 Atk / 18 Spe", wr: "63.2%", abbr: "BAS", bg: "linear-gradient(135deg,#1e1b4b,#0f172a)", color: "#38bdf8" },
    "Whimsicott": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737334/547_h8g0ua.png",  rank: "#4", use: "45.80%", item: "Focus Sash", build: "Timid (64.8%) · 2 HP / 32 SpA / 32 Spe", wr: "64.0%", abbr: "WHI", bg: "linear-gradient(135deg,#022c22,#0f172a)", color: "#34d399" },
    "Kingambit": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737372/983_udn3px.png",  rank: "#5", use: "45.12%", item: "Black Glasses", build: "Adamant (66.4%) · 32 HP / 32 Atk / 2 SpD", wr: "63.1%", abbr: "KNG", bg: "linear-gradient(135deg,#172554,#0f172a)", color: "#38bdf8" },
    "Staraptor": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737387/398_wunupr.png",  rank: "#6", use: "44.30%", item: "Choice Scarf", build: "Jolly (57.1%) · 32 HP / 2 Atk / 32 Spe", wr: "58.4%", abbr: "STR", bg: "linear-gradient(135deg,#1e293b,#0f172a)", color: "#818cf8" },
    "Incineroar": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737410/727_veehay.png",  rank: "#7", use: "42.10%", item: "Safety Goggles", build: "Careful (59.3%) · 32 HP / 20 Def / 14 SpD", wr: "60.2%", abbr: "INC", bg: "linear-gradient(135deg,#451a03,#0f172a)", color: "#fbbf24" },
    "Charizard": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737437/006_silyt3.png",  rank: "#8", use: "39.80%", item: "Charizardite Y", build: "Timid (68.4%) · 2 HP / 32 SpA / 32 Spe", wr: "66.5%", abbr: "CHZ", bg: "linear-gradient(135deg,#451a03,#0f172a)", color: "#fbbf24" },
    "Gholdengo": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737455/1000_a7b87v.png",  rank: "#9", use: "38.50%", item: "Choice Specs", build: "Modest (52.6%) · 12 HP / 32 SpA / 22 Spe", wr: "59.1%", abbr: "GHD", bg: "linear-gradient(135deg,#78350f,#0f172a)", color: "#fbbf24" },
    "Annihilape": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737478/979_d4e1zc.png",  rank: "#10", use: "36.20%", item: "Leftovers", build: "Careful (55.4%) · 32 HP / 14 Def / 20 SpD", wr: "57.8%", abbr: "ANN", bg: "linear-gradient(135deg,#1e1b4b,#0f172a)", color: "#22d3ee" },
    "Rillaboom": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737493/812_slmb8k.png",  rank: "#11", use: "35.80%", item: "Miracle Seed", build: "Adamant (58.7%) · 32 HP / 32 Atk / 2 Spe", wr: "59.4%", abbr: "RIL", bg: "linear-gradient(135deg,#022c22,#0f172a)", color: "#34d399" },
    "Farigiraf": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737509/981_bizl2n.png",  rank: "#12", use: "33.40%", item: "Rocky Helmet", build: "Relaxed (56.8%) · 32 HP / 22 Def / 12 SpD", wr: "56.2%", abbr: "FAR", bg: "linear-gradient(135deg,#581c87,#0f172a)", color: "#c084fc" },
    "Swampert": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737522/260_j7griq.png",  rank: "#13", use: "31.20%", item: "Swampertite", build: "Adamant (64.2%) · 16 HP / 32 Atk / 18 Spe", wr: "57.1%", abbr: "SWA", bg: "linear-gradient(135deg,#0c4a6e,#0f172a)", color: "#38bdf8" },
    "Swampert-Mega": { img: "",  rank: "#13", use: "31.20%", item: "Swampertite", build: "Adamant (64.2%) · 16 HP / 32 Atk / 18 Spe", wr: "57.1%", abbr: "SWA", bg: "linear-gradient(135deg,#0c4a6e,#0f172a)", color: "#38bdf8" },
    "Pelipper": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737540/279_xp7dam.png",  rank: "#14", use: "30.80%", item: "Damp Rock", build: "Modest (58.9%) · 32 HP / 28 SpA / 6 Def", wr: "55.9%", abbr: "PEL", bg: "linear-gradient(135deg,#0c4a6e,#0f172a)", color: "#38bdf8" },
    "Archaludon": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737540/279_xp7dam.png",  rank: "#15", use: "29.50%", item: "Assault Vest", build: "Modest (57.8%) · 32 HP / 26 SpA / 8 SpD", wr: "58.0%", abbr: "ARC", bg: "linear-gradient(135deg,#1e293b,#0f172a)", color: "#818cf8" },
    "Torkoal": { img: "https://res.cloudinary.com/dxm27ognc/image/upload/f_webp,q_auto/v1795737563/324_li6qjk.png",  rank: "#16", use: "27.20%", item: "Charcoal", build: "Quiet (63.2%) · 32 HP / 32 SpA / 2 Def", wr: "54.8%", abbr: "TOR", bg: "linear-gradient(135deg,#451a03,#0f172a)", color: "#fbbf24" }
  };

  /* ==========================================================================
     TOAST NOTIFICATION (Feedback Visual)
     ========================================================================== */
  function showToast(message, isSuccess = true) {
    let toast = document.getElementById('wl-app-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'wl-app-toast';
      toast.className = 'wl-toast';
      document.body.appendChild(toast);
    }
    const icon = isSuccess ? '✓' : 'ℹ';
    toast.innerHTML = `<span style="color:#22d3ee;font-size:1.1rem;">${icon}</span> <span>${message}</span>`;
    toast.classList.add('show');

    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  function isUserLoggedIn() {
    return localStorage.getItem('watchlog_logged_in') === 'true';
  }

  /* ==========================================================================
     LOCALSTORAGE: TIMES E POKÉMON SALVOS
     ========================================================================== */
function getUserStorageKey(baseKey) {
    const currentEmail = localStorage.getItem('watchlog_current_user');

    if (!isUserLoggedIn() || !currentEmail) {
        return null;
    }

    return `${baseKey}_${encodeURIComponent(currentEmail.toLowerCase())}`;
}

function getSavedTeams() {
    const key = getUserStorageKey('watchlog_saved_teams');

    if (!key) return [];

    const raw = localStorage.getItem(key);

    if (!raw) {
        localStorage.setItem(key, JSON.stringify([]));
        return [];
    }

    try {
        return JSON.parse(raw);
    } catch (e) {
        return [];
    }
}

function setSavedTeams(teamsArr) {
    const key = getUserStorageKey('watchlog_saved_teams');

    if (key) {
        localStorage.setItem(key, JSON.stringify(teamsArr));
    }
}

function getSavedPokemon() {
    const key = getUserStorageKey('watchlog_saved_pokemon');

    if (!key) return [];

    const raw = localStorage.getItem(key);

    if (!raw) {
        localStorage.setItem(key, JSON.stringify([]));
        return [];
    }

    try {
        return JSON.parse(raw);
    } catch (e) {
        return [];
    }
}

function setSavedPokemon(pokeArr) {
    const key = getUserStorageKey('watchlog_saved_pokemon');

    if (key) {
        localStorage.setItem(key, JSON.stringify(pokeArr));
    }
}

async function renderProfilePokemon() {
    const container = document.getElementById('wl-profile-favs-container');

    if (!container) return;

    const saved = getSavedPokemon();
    const countBadge = document.getElementById('wl-profile-favs-count');

    if (countBadge) {
        countBadge.innerText = `Pokémon Monitorados (${saved.length})`;
    }

    if (saved.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="wl-card p-4 text-center">
                    <div class="fs-4 mb-2 text-slate-muted">☆</div>
                    <h3 class="fs-sm fw-bold text-white mb-1">
                        Nenhum Pokémon monitorado
                    </h3>
                    <p class="fs-xs text-slate-muted mb-3">
                        Explore o meta e adicione Pokémon aos seus favoritos.
                    </p>
                    <a href="index.html" class="btn btn-sm wl-btn-cyan px-3 py-2 fs-xs fw-semibold">
                        Explorar Pokémon →
                    </a>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = saved.map(name => `
        <div class="col-12 col-md-6">
            <div class="wl-card p-3 p-md-4 h-100 d-flex flex-column justify-content-between">
                <div class="d-flex align-items-center justify-content-between mb-3">
                    <h3 class="fs-sm fw-bold text-white mb-0">
                        ${name}
                    </h3>

                    <span class="badge bg-cyan-subtle-wl fs-2xs">
                        Monitorado
                    </span>
                </div>

                <div class="d-flex gap-2">
                    <a href="#" class="btn btn-sm wl-btn-dark flex-grow-1 py-1 fs-xs wl-btn-details-pokemon"
                       data-pokemon="${name}">
                        Ver detalhes →
                    </a>

                    <button
                        type="button"
                        class="btn btn-sm btn-outline-danger fs-xs wl-btn-remove-pokemon"
                        data-pokemon="${name}">
                        Remover
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    container.querySelectorAll('.wl-btn-details-pokemon').forEach(button => {
        button.addEventListener('click', async function (event) {
            event.preventDefault();

            const pokemonName = this.dataset.pokemon;

            try {
                const pokemonList = await getPokemonIndex();

                const pokemon = pokemonList.find(
                    item => item.name.toLowerCase() === pokemonName.toLowerCase()
                );

                if (!pokemon) {
                    showToast("Pokémon não encontrado.", false);
                    return;
                }

                window.location.href =
                    `detalhes.html?id=${encodeURIComponent(pokemon.showdownId)}`;

            } catch (erro) {
                console.error(erro);
                showToast("Não foi possível carregar os dados do Pokémon.", false);
            }
        });
    });

    container.querySelectorAll('.wl-btn-remove-pokemon').forEach(button => {
        button.addEventListener('click', function () {
            toggleSavePokemon(this.dataset.pokemon);
        });
    });
}

  /* ==========================================================================
     3. SISTEMA DE SALVAR TIMES DO META
     ========================================================================== */
  function toggleSaveTeam(teamId) {
    if (!isUserLoggedIn()) {
      showToast("Faça login para salvar times no seu perfil!", false);
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 900);
      return;
    }

    let saved = getSavedTeams();
    const team = TEAMS_DATA[teamId] || { name: `Time #${teamId}` };

    if (saved.includes(teamId)) {
      saved = saved.filter(id => id !== teamId);
      setSavedTeams(saved);
      showToast(`Time "${team.name}" removido do seu perfil.`);
    } else {
      saved.push(teamId);
      setSavedTeams(saved);
      showToast(`Time "${team.name}" salvo com sucesso no seu perfil!`);
    }

    updateSaveTeamButtons();
    renderProfileTeams();
  }

  function updateSaveTeamButtons() {
    const loggedIn = isUserLoggedIn();
    const saved = loggedIn ? getSavedTeams() : [];
    document.querySelectorAll('.wl-save-team-btn').forEach(btn => {
      const tid = btn.dataset.teamId;
      const isSaved = loggedIn && saved.includes(tid);
      const iconSpan = btn.querySelector('.wl-save-icon');
      const labelSpan = btn.querySelector('.wl-save-label');

      if (isSaved) {
        btn.classList.add('is-saved');
        if (iconSpan) {
          iconSpan.innerText = '★';
          iconSpan.style.color = '#22d3ee';
        }
        if (labelSpan) labelSpan.innerText = 'Salvo no Perfil';
      } else {
        btn.classList.remove('is-saved');
        if (iconSpan) {
          iconSpan.innerText = '☆';
          iconSpan.style.color = '';
        }
        if (labelSpan) labelSpan.innerText = 'Salvar Time';
      }
    });
  }

  function initSaveTeamTriggers() {
    document.querySelectorAll('.wl-save-team-btn').forEach(btn => {
      btn.onclick = function (e) {
        e.preventDefault();
        const tid = this.dataset.teamId;
        toggleSaveTeam(tid);
      };
    });
    updateSaveTeamButtons();
  }

  /* ==========================================================================
     4. SISTEMA DE SALVAR / FAVORITAR POKÉMON
     ========================================================================== */
  function toggleSavePokemon(pokeName) {
    if (!isUserLoggedIn()) {
      showToast("Faça login para monitorar Pokémon no seu perfil!", false);
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 900);
      return;
    }

    let saved = getSavedPokemon();
    const cleanName = pokeName.trim();

    if (saved.includes(cleanName)) {
      saved = saved.filter(name => name !== cleanName);
      setSavedPokemon(saved);
      showToast(`${cleanName} removido dos Pokémon monitorados.`);
    } else {
      saved.push(cleanName);
      setSavedPokemon(saved);
      showToast(`${cleanName} adicionado aos Pokémon monitorados!`);
    }

    updateSavePokemonButtons();
    renderProfilePokemon();
  }

  function updateSavePokemonButtons() {
    const loggedIn = isUserLoggedIn();
    const saved = loggedIn ? getSavedPokemon() : [];
    document.querySelectorAll('.wl-save-poke-btn').forEach(btn => {
      const pName = (btn.dataset.pokeName || '').trim();
      const isSaved = loggedIn && saved.includes(pName);
      const iconSpan = btn.querySelector('.wl-save-icon');
      const labelSpan = btn.querySelector('.wl-save-label');

      if (isSaved) {
        btn.classList.add('is-saved');
        if (iconSpan) {
          iconSpan.innerText = '★';
          iconSpan.style.color = '#22d3ee';
        }
        if (labelSpan) labelSpan.innerText = 'Monitorando';
      } else {
        btn.classList.remove('is-saved');
        if (iconSpan) {
          iconSpan.innerText = '☆';
          iconSpan.style.color = '';
        }
        if (labelSpan) labelSpan.innerText = 'Monitorar no Perfil';
      }
    });
  }

  function initSavePokemonTriggers() {
    document.querySelectorAll('.wl-save-poke-btn').forEach(btn => {
      btn.onclick = function (e) {
        e.preventDefault();
        const pName = this.dataset.pokeName;
        if (pName) toggleSavePokemon(pName);
      };
    });
    updateSavePokemonButtons();
  }

  async function loadProfileTournamentData(tournamentId) {
    const cache = window.WATCHLOG_TOURNAMENT_CACHE;

    if (cache[tournamentId]) {
        return cache[tournamentId];
    }

    const tournament = window.WATCHLOG_TOURNAMENT_DATA[tournamentId];

    if (!tournament) {
        throw new Error("Torneio não encontrado.");
    }

    const [standingsResponse, sheetsResponse] = await Promise.all([
        fetch(tournament.standings),
        fetch(tournament.sheets)
    ]);

    if (!standingsResponse.ok || !sheetsResponse.ok) {
        throw new Error("Não foi possível carregar os dados.");
    }

    const standingsData = await standingsResponse.json();
    const sheets = await sheetsResponse.json();

    const rows = Array.isArray(standingsData)
        ? standingsData
        : standingsData.rows || [];

    cache[tournamentId] = {
        tournament,
        rows,
        sheets
    };

    return cache[tournamentId];
}

  // Dados dos torneios utilizados no perfil e na página de equipes.
  window.WATCHLOG_TOURNAMENT_DATA = {
      "regional-baltimore-2027": {
          name: "Baltimore Regional Championships 2027",
          shortName: "Baltimore Regional",
          standings: "./data/baltimore-standings.json",
          sheets: "./data/baltimore-sheets.json"
      },

      "regional-brisbane-2027": {
          name: "Brisbane Regional 2027",
          shortName: "Brisbane Regional",
          standings: "./data/brisbane-standings.json",
          sheets: "./data/brisbane-sheets.json"
      },

      "regional-louisville-2027": {
          name: "Louisville Regional 2027",
          shortName: "Louisville Regional",
          standings: "./data/louisville-standings.json",
          sheets: "./data/louisville-sheets.json"
      },

      "regional-stuttgart-2027": {
          name: "Stuttgart Regional 2027",
          shortName: "Stuttgart Regional",
          standings: "./data/stutgart-standings.json",
          sheets: "./data/stutgart-sheets.json"
      }
  };

  window.WATCHLOG_TOURNAMENT_CACHE = {};

  /* ==========================================================================
     SINCRONIZAÇÃO DINÂMICA DA PÁGINA PERFIL.HTML
     ========================================================================== */
async function renderProfileTeams() {
    const container = document.getElementById('wl-profile-teams-container');
    if (!container) return;

    const saved = getSavedTeams();
    const countBadge = document.getElementById('wl-profile-teams-count');

    if (countBadge) {
        countBadge.innerText = `Meus Times Salvos (${saved.length})`;
    }

    if (saved.length === 0) {
        container.innerHTML = `
            <div class="wl-card p-4 text-center">
                <div class="fs-4 mb-2 text-slate-muted">☆</div>
                <h3 class="fs-sm fw-bold text-white mb-1">Nenhum time salvo ainda</h3>
                <p class="fs-xs text-slate-muted mb-3">
                    Você pode explorar os times populares e salvá-los no seu painel.
                </p>
                <a href="times.html" class="btn btn-sm wl-btn-cyan px-3 py-2 fs-xs fw-semibold">
                    Explorar Times →
                </a>
            </div>
        `;
        return;
    }

    let html = '';

    for (const tid of saved) {

        // 1. Verifica se é um time normal do meta.
        const team = TEAMS_DATA[tid];

        if (team) {
            let pokeCards = '';

            team.pokemon.forEach(p => {
                pokeCards += `
                    <div class="col-6 col-md-4 col-lg-2">
                        <div class="wl-card-dark p-2 text-center h-100 d-flex flex-column justify-content-between">
                            <div class="wl-avatar wl-avatar-xs mx-auto mb-1">
                                ${p.img
                                    ? `<img src="${p.img}" alt="${p.name}">`
                                    : `<span class="font-mono-num fw-bold fs-3xs" style="color:${p.color};">${p.abbr}</span>`
                                }
                            </div>
                            <div class="fw-bold text-white fs-2xs text-truncate">${p.name}</div>
                            <div class="fs-3xs text-cyan fw-semibold text-truncate">${p.item}</div>
                            <div class="fs-3xs text-slate-muted text-truncate">${p.role}</div>
                        </div>
                    </div>
                `;
            });

            html += `
                <div class="wl-card p-3 p-md-4 mb-3" id="profile-team-${tid}">
                    <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2 mb-3 pb-3 border-bottom border-secondary-subtle">
                        <div>
                            <div class="d-flex align-items-center gap-2 flex-wrap">
                                <h2 class="h6 fw-bold text-white mb-0">${team.name}</h2>
                                <span class="badge bg-cyan-subtle-wl font-mono-num fs-2xs">TIME #${tid}</span>
                                <span class="badge bg-emerald-subtle-wl font-mono-num fs-2xs">${team.winRate}</span>
                            </div>
                            <p class="fs-xs text-slate-muted mb-0 mt-1">${team.desc}</p>
                        </div>

                        <div class="d-flex align-items-center gap-2 flex-wrap">
                            <span class="font-mono-num fs-2xs text-cyan">ID: ${team.replicaId}</span>
                            <button type="button" class="btn btn-sm wl-btn-cyan px-2 py-1 fs-2xs fw-bold wl-open-paste-modal" data-team-id="${tid}">
                                📋 Paste
                            </button>
                            <button type="button" class="btn btn-sm btn-outline-danger px-2 py-1 fs-2xs wl-btn-remove-team" data-team-id="${tid}" title="Remover dos salvos">
                                ✕
                            </button>
                        </div>
                    </div>

                    <div class="row g-2">
                        ${pokeCards}
                    </div>
                </div>
            `;

            continue;
        }

        // 2. Se não for um time normal, verifica se pertence a um torneio.
        const tournamentId = Object.keys(window.WATCHLOG_TOURNAMENT_DATA)
            .find(id => tid.startsWith(`${id}-`));

        if (!tournamentId) continue;

        const position = Number(tid.slice(tournamentId.length + 1));

        if (!Number.isInteger(position) || position <= 0) continue;

        try {
            const data = await loadProfileTournamentData(tournamentId);

            const player = data.rows.find(row => Number(row[0]) === position);
            const pokemon = data.sheets[String(position)];

            if (!player || !Array.isArray(pokemon)) continue;

            let pokeCards = '';

            pokemon.forEach(p => {
                const pokemonName = String(p.s || '')
                    .replace(/-/g, ' ')
                    .replace(/\b\w/g, letter => letter.toUpperCase());

                const moves = Array.isArray(p.moves) ? p.moves : [];

                pokeCards += `
                    <div class="col-12 col-md-6 col-lg-4">
                        <div class="wl-card-dark p-3 h-100">
                            <h3 class="fs-sm fw-bold text-white mb-2">
                                ${pokemonName}
                            </h3>

                            <p class="fs-xs text-cyan mb-1">
                                Item: ${p.item || 'Não informado'}
                            </p>

                            <p class="fs-xs text-slate-muted mb-1">
                                Habilidade: ${p.ab || 'Não informada'}
                            </p>

                            <p class="fs-xs text-slate-muted mb-2">
                                Natureza: ${p.nature || 'Não informada'}
                            </p>

                            <div class="fs-xs text-slate-muted">
                                <strong class="text-white">Golpes:</strong>
                                ${moves.join(' · ')}
                            </div>
                        </div>
                    </div>
                `;
            });

            html += `
                <div class="wl-card p-3 p-md-4 mb-3" id="profile-team-${tid}">
                    <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2 mb-3 pb-3 border-bottom border-secondary-subtle">
                        <div>
                            <div class="d-flex align-items-center gap-2 flex-wrap">
                                <h2 class="h6 fw-bold text-white mb-0">
                                    ${position}º — ${player[2]}
                                </h2>

                                <span class="badge bg-cyan-subtle-wl fs-2xs">
                                    ${data.tournament.shortName}
                                </span>
                            </div>

                            <p class="fs-xs text-slate-muted mb-0 mt-2">
                                Record: ${player[4]}
                            </p>
                        </div>

                        <div class="d-flex align-items-center gap-2 flex-wrap">
                            <a href="times.html?tournament=${encodeURIComponent(tournamentId)}&place=${position}"
                               class="btn btn-sm wl-btn-cyan px-2 py-1 fs-2xs fw-bold">
                                Ver equipe
                            </a>

                            <button type="button"
                                class="btn btn-sm btn-outline-danger px-2 py-1 fs-2xs wl-btn-remove-team"
                                data-team-id="${tid}"
                                title="Remover dos salvos">
                                ✕
                            </button>
                        </div>
                    </div>

                    <div class="row g-2">
                        ${pokeCards}
                    </div>
                </div>
            `;

        } catch (error) {
            console.error(`Erro ao carregar equipe ${tid}:`, error);
        }
    }

    container.innerHTML = html || `
        <div class="wl-card p-4 text-center">
            <p class="fs-xs text-slate-muted mb-0">
                Não foi possível carregar as equipes salvas.
            </p>
        </div>
    `;

    // Conecta os botões de remover.
    container.querySelectorAll('.wl-btn-remove-team').forEach(button => {
        button.onclick = function () {
            toggleSaveTeam(this.dataset.teamId);
        };
    });

    // Conecta os botões Paste dos times normais.
    initPasteModalTriggers();
}

  /* ==========================================================================
     1. MENU LATERAL MOBILE/TABLET (DRAWER VIA JAVASCRIPT)
     ========================================================================== */
  function initMobileDrawer() {
    const openBtn = document.getElementById('wl-drawer-open-btn');
    const closeBtn = document.getElementById('wl-drawer-close-btn');
    const drawer = document.getElementById('wl-mobile-drawer');
    const backdrop = document.getElementById('wl-drawer-backdrop');

    if (!drawer) return;

    function openDrawer(e) {
      if (e) e.preventDefault();
      drawer.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer(e) {
      if (e && e.preventDefault) e.preventDefault();
      drawer.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
      const checkbox = document.getElementById('wl-drawer-toggle');
      if (checkbox) checkbox.checked = false;
    }

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', function () {
        closeDrawer();
      });
    });
  }

  /* ==========================================================================
     2. GERENCIADOR DE SESSÃO E AUTENTICAÇÃO (Login / Logout)
     ========================================================================== */
    function getRegisteredUsers() {
        try {
            return JSON.parse(localStorage.getItem('watchlog_users')) || [];
        } catch (error) {
            return [];
        }
    }

function initAuth() {
    const params = new URLSearchParams(window.location.search);
    const isProfile = window.location.pathname.endsWith('perfil.html');

    if (params.get('auth') === '1' || params.get('logged') === 'true') {
        localStorage.setItem('watchlog_logged_in', 'true');
    }

    if (params.get('logout') === '1') {
        localStorage.removeItem('watchlog_logged_in');
        localStorage.removeItem('watchlog_current_user');
    }

    const isLoggedIn = isUserLoggedIn();

    // Impede o acesso ao perfil sem login
    if (isProfile && !isLoggedIn) {
        window.location.href = 'login.html';
        return;
    }

    // Exibe os elementos destinados a usuários logados
    document.querySelectorAll('.wl-user-logged-in').forEach(el => {
        if (isLoggedIn) {
            el.classList.remove('d-none');

            if (el.classList.contains('wl-auth-pill') || el.dataset.display === 'flex') {
                el.style.display = 'flex';
            } else {
                el.style.display = '';
            }
        } else {
            el.classList.add('d-none');
            el.style.display = 'none';
        }
    });

    // Recupera o nickname do usuário atual
    if (isLoggedIn) {
        const currentEmail = localStorage.getItem('watchlog_current_user');
        const users = getRegisteredUsers();
        const currentUser = users.find(user => user.email === currentEmail);

        if (currentUser) {
            document.querySelectorAll('.wl-current-nickname').forEach(el => {
                el.textContent = currentUser.nickname;
            });
        }
    }

    // Exibe os elementos destinados a visitantes
    document.querySelectorAll('.wl-user-logged-out').forEach(el => {
        if (isLoggedIn) {
            el.classList.add('d-none');
            el.style.display = 'none';
        } else {
            el.classList.remove('d-none');
            el.style.display = '';
        }
    });

    // Botões de logout
    document.querySelectorAll('.wl-logout-btn').forEach(btn => {
        btn.onclick = function (event) {
            event.preventDefault();

            localStorage.removeItem('watchlog_logged_in');
            localStorage.removeItem('watchlog_current_user');

            document.querySelectorAll('.wl-user-logged-in').forEach(el => {
                el.classList.add('d-none');
                el.style.display = 'none';
            });

            document.querySelectorAll('.wl-user-logged-out').forEach(el => {
                el.classList.remove('d-none');
                el.style.display = '';
            });

            window.location.href = 'login.html';
        };
    });

    // Formulário de Login
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const email = document.getElementById('login-email').value.trim().toLowerCase();
            const password = document.getElementById('login-pass').value;

            const users = getRegisteredUsers();

            const user = users.find(user =>
                user.email === email && user.password === password
            );

            if (user) {
                localStorage.setItem('watchlog_logged_in', 'true');
                localStorage.setItem('watchlog_current_user', user.email);

                showToast('Login realizado com sucesso!');

                setTimeout(() => {
                    window.location.href = 'perfil.html';
                }, 900);
            } else {
                showToast('E-mail ou senha incorretos. Verifique seus dados.', false);
            }
        });
    }

    // Formulário de Cadastro
    const registerForm = document.getElementById('registerForm');

    if (registerForm) {
        registerForm.addEventListener('submit', async function (event) {
            event.preventDefault();

            const nickname = document.getElementById('reg-nick').value.trim();
            const email = document.getElementById('reg-email').value.trim().toLowerCase();
            const password = document.getElementById('reg-pass').value;

            // Validação do nickname
            const nicknameRegex = /^[\p{L}\p{N}_]{3,20}$/u;

            if (!nicknameRegex.test(nickname)) {
                showToast('Nickname deve conter de 3 a 20 caracteres, usando apenas letras, números ou _.', false);
                return;
            }

            // Validação da senha
            const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

            if (!passwordRegex.test(password)) {
                showToast('A senha deve conter pelo menos uma letra e um número, com 6 caracteres ou mais.', false);
                return;
            }

            try {
                // Consulta os usuários cadastrados na API
                const usersResponse = await fetch('http://localhost:3000/users');

                if (!usersResponse.ok) {
                    throw new Error('Não foi possível consultar os usuários.');
                }

                const users = await usersResponse.json();

                // Verifica se o e-mail já existe
                const existingUser = users.find(user => user.email === email);

                if (existingUser) {
                    showToast('Este e-mail já possui uma conta cadastrada.', false);
                    return;
                }

                // Dados do novo usuário
                const newUser = {
                    nickname: nickname,
                    email: email,
                    password: password
                };

                // Envia o cadastro para o JSON Server
                const registerResponse = await fetch('http://localhost:3000/users', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(newUser)
                });

                if (!registerResponse.ok) {
                    throw new Error('Não foi possível cadastrar a conta.');
                }

                const savedUser = await registerResponse.json();

                // Mantém uma cópia local para compatibilidade com o perfil atual
                const localUsers = getRegisteredUsers();

                const localUserIndex = localUsers.findIndex(
                    user => user.email === savedUser.email
                );

                if (localUserIndex === -1) {
                    localUsers.push(savedUser);
                } else {
                    localUsers[localUserIndex] = savedUser;
                }

                localStorage.setItem('watchlog_users', JSON.stringify(localUsers));

                // Inicia a sessão
                localStorage.setItem('watchlog_logged_in', 'true');
                localStorage.setItem('watchlog_current_user', savedUser.email);

                showToast('Conta criada com sucesso!');

                setTimeout(() => {
                    window.location.href = 'perfil.html';
                }, 900);

            } catch (error) {
                console.error('Erro ao cadastrar usuário:', error);
                showToast('Não foi possível realizar o cadastro. Verifique se o servidor está ativo.', false);
            }
        });
    }
}

  /* ==========================================================================
     5. MODAL INTERATIVO: EXPORTAR PASTE DE TIME (Showdown)
     ========================================================================== */
  function createPasteModal() {
    if (document.getElementById('wl-paste-modal')) return;

    const modalHtml = `
      <div class="modal fade" id="wl-paste-modal" tabindex="-1" aria-labelledby="wlPasteModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content bg-canvas border border-secondary-subtle text-light shadow-lg">
            <div class="modal-header border-bottom border-secondary-subtle">
              <div>
                <h5 class="modal-title fs-6 fw-bold text-white mb-0" id="wlPasteModalLabel">Exportar Time — Pokémon Showdown</h5>
                <span class="fs-2xs text-cyan" id="wlPasteModalSubtitle"></span>
              </div>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Fechar"></button>
            </div>
            <div class="modal-body p-3 p-md-4">
              <div class="d-flex align-items-center justify-content-between mb-2">
                <span class="fs-xs text-slate-muted">Formato oficial compatível com <strong>Pokémon Showdown</strong></span>
                <span class="badge bg-cyan-subtle-wl font-mono-num fs-2xs" id="wlPasteReplicaId"></span>
              </div>
              <textarea id="wlPasteTextarea" class="form-control wl-form-control font-mono-num fs-2xs text-light p-3" rows="12" readonly style="background-color: #0b0f19; resize: none;"></textarea>
              <div id="wlPasteAlert" class="alert alert-success mt-3 py-2 px-3 fs-xs d-none d-flex align-items-center gap-2 mb-0" role="alert">
                <span>✓</span> <strong>Copiado para a área de transferência com sucesso!</strong>
              </div>
            </div>
            <div class="modal-footer border-top border-secondary-subtle">
              <button type="button" class="btn btn-sm wl-btn-dark px-3 py-2 fs-xs" data-bs-dismiss="modal">Fechar</button>
              <button type="button" class="btn btn-sm wl-btn-cyan px-3 py-2 fs-xs fw-bold" id="wlBtnCopyPaste">
                📋 Copiar Paste Completo
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);

    const copyBtn = document.getElementById('wlBtnCopyPaste');
    const textarea = document.getElementById('wlPasteTextarea');
    const alertBox = document.getElementById('wlPasteAlert');

    copyBtn.addEventListener('click', function () {
      textarea.select();
      navigator.clipboard.writeText(textarea.value).then(() => {
        alertBox.classList.remove('d-none');
        copyBtn.innerHTML = '✓ Copiado com Sucesso!';
        copyBtn.classList.replace('wl-btn-cyan', 'btn-success');
        setTimeout(() => {
          alertBox.classList.add('d-none');
          copyBtn.innerHTML = '📋 Copiar Paste Completo';
          copyBtn.classList.replace('btn-success', 'wl-btn-cyan');
        }, 2500);
      }).catch(() => {
        document.execCommand('copy');
        alertBox.classList.remove('d-none');
        setTimeout(() => alertBox.classList.add('d-none'), 2000);
      });
    });
  }

  function openPasteModalData(team) {
    createPasteModal();

    document.getElementById('wlPasteModalLabel').innerText =
        '📋 Exportar Time: ' + team.name;

    document.getElementById('wlPasteModalSubtitle').innerText =
        team.format + ' · ' + team.author;

    document.getElementById('wlPasteReplicaId').innerText =
        'ID: ' + team.replicaId;

    document.getElementById('wlPasteTextarea').value = team.paste;

    document.getElementById('wlPasteAlert').classList.add('d-none');

    const copyBtn = document.getElementById('wlBtnCopyPaste');
    copyBtn.innerHTML = '📋 Copiar Paste Completo';
    copyBtn.classList.remove('btn-success');
    copyBtn.classList.add('wl-btn-cyan');

    const modalEl = document.getElementById('wl-paste-modal');

    if (window.bootstrap && window.bootstrap.Modal) {
        const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
        bsModal.show();
    } else {
        modalEl.classList.add('show', 'd-block');
    }
}

// Permite que outros arquivos, como times.js, utilizem a função.
window.openPasteModalData = openPasteModalData;

function initPasteModalTriggers() {
    createPasteModal();

    document.querySelectorAll('.wl-open-paste-modal').forEach(btn => {
        btn.onclick = function (e) {
            e.preventDefault();

            const teamId = this.dataset.teamId || '1';
            const team = TEAMS_DATA[teamId] || TEAMS_DATA[1];

            openPasteModalData({
                name: team.name,
                format: team.format,
                author: team.author,
                replicaId: team.replicaId,
                paste: team.paste
            });
        };
    });
}

  /* ==========================================================================
     6. BUSCA RÁPIDA DE POKÉMON E FILTRO
     ========================================================================== */
async function initQuickSearch() {
    const searchInputs = document.querySelectorAll('input[type="search"]');

    if (!searchInputs.length) return;

    try {
        const pokemonList = await getPokemonIndex();

        if (typeof Fuse === "undefined")
            throw new Error("Fuse.js não foi carregado.");

        // Índice de pesquisa dos Pokémon
        const pokemonSearchIndex = pokemonList.map(pokemon => ({
            pokemon,
            name: normalizePokemonName(pokemon.name),
            showdownId: normalizePokemonName(pokemon.showdownId)
        }));

        const pokemonFuse = new Fuse(pokemonSearchIndex, {
            keys: ["name", "showdownId"],
            threshold: 0.35,
            ignoreLocation: true,
            minMatchCharLength: 2
        });

        // Índice de pesquisa dos golpes
        const moveNames = [
            ...new Set(
                pokemonList.flatMap(pokemon =>
                    pokemon.learnableMoveNames || []
                )
            )
        ];

        const moveSearchIndex = moveNames.map(name => ({
            name,
            normalizedName: normalizePokemonName(name)
        }));

        const moveFuse = new Fuse(moveSearchIndex, {
            keys: ["normalizedName"],
            threshold: 0.35,
            ignoreLocation: true,
            minMatchCharLength: 2
        });

        searchInputs.forEach(input => {
            input.removeAttribute("list");

            const wrapper = document.createElement("div");
            wrapper.className = "wl-search-wrapper";

            input.parentNode.insertBefore(wrapper, input);
            wrapper.appendChild(input);

            const suggestions = document.createElement("div");
            suggestions.className = "wl-search-suggestions";
            wrapper.appendChild(suggestions);

            function openPokemon(pokemon) {
                if (!pokemon || !pokemon.showdownId) {
                    console.error("Pokémon sem showdownId:", pokemon);
                    return;
                }

                window.location.assign(
                    `detalhes.html?id=${encodeURIComponent(pokemon.showdownId)}`
                );
            }

            input.addEventListener("input", function () {
                const search = normalizePokemonName(this.value);

                suggestions.replaceChildren();

                if (!search) {
                    suggestions.style.display = "none";
                    return;
                }

                const mode = document.querySelector(
                    'input[name="modoPesquisa"]:checked'
                )?.value || "name";

                const matches = mode === "move"
                    ? moveFuse.search(search).slice(0, 10)
                    : pokemonFuse.search(search).slice(0, 10);

                if (!matches.length) {
                    const message = document.createElement("div");
                    message.className = "wl-search-option text-slate-muted";
                    message.textContent = mode === "move"
                        ? "Nenhum golpe encontrado."
                        : "Nenhum Pokémon encontrado.";

                    suggestions.appendChild(message);
                }

                matches.forEach(result => {
                    const option = document.createElement("button");

                    option.type = "button";
                    option.className = "wl-search-option";

                    if (mode === "move") {
                        option.textContent = result.item.name;

                        option.addEventListener("click", function () {
                            input.value = result.item.name;
                            suggestions.style.display = "none";
                            input.focus();
                        });
                    } else {
                        option.textContent = result.item.pokemon.name;

                        option.addEventListener("click", function () {
                            openPokemon(result.item.pokemon);
                        });
                    }

                    suggestions.appendChild(option);
                });

                suggestions.style.display = "block";
            });

            input.addEventListener("keydown", function (e) {
                if (e.key !== "Enter") return;

                e.preventDefault();

                const search = normalizePokemonName(this.value);

                if (!search) return;

                const mode = document.querySelector(
                    'input[name="modoPesquisa"]:checked'
                )?.value || "name";

                if (mode === "name") {
                    const result = pokemonFuse.search(search)[0];

                    if (result) {
                        openPokemon(result.item.pokemon);
                        return;
                    }
                }

                if (mode === "move") {
                    const result = moveFuse.search(search)[0];

                    if (result)
                        this.value = result.item.name;
                }

                document.getElementById("wl-filter-apply")?.click();

                suggestions.style.display = "none";
            });

            document.querySelectorAll('input[name="modoPesquisa"]')
                .forEach(radio => {
                    radio.addEventListener("change", () => {
                        input.dispatchEvent(new Event("input"));
                    });
                });

            document.addEventListener("click", function (e) {
                if (!wrapper.contains(e.target))
                    suggestions.style.display = "none";
            });
        });

    } catch (error) {
        console.error("Erro ao carregar pesquisa de Pokémon:", error);
    }
}

/* ==========================================================================
   API: DADOS COMPETITIVOS DO POKÉMON
   ========================================================================== */


async function loadPokemonBattleData(panel) {
    if (!panel || panel.dataset.apiLoaded === "true") return;
    if (panel.dataset.apiLoading === "true") return;

    panel.dataset.apiLoading = "true";

    try {
        const pokemonName = panel.querySelector("h1")?.textContent.trim();

        if (!pokemonName)
            throw new Error("Nome do Pokémon não encontrado.");

        const pokemonIds = {
            "Basculegion (M)": "basculegion"
        };

        const pokemonId = pokemonIds[pokemonName] ||
            pokemonName.toLowerCase().replace(/[^a-z0-9]+/g, "");

        const resposta = await fetch(
            `https://championsbattledata.com/api/pokemon/${encodeURIComponent(pokemonId)}?format=Doubles`
        );

        if (!resposta.ok)
            throw new Error(`Erro HTTP: ${resposta.status}`);

        const dados = await resposta.json();
console.table(
    dados.battleSummary.rows
        .filter(item => item.category === "stat_points")
        .map(item => ({
            rank: item.rank,
            percentage: item.percentage,
            HP: item.hp_points,
            Atk: item.attack_points,
            Def: item.defense_points,
            SpA: item.sp_atk_points,
            SpD: item.sp_def_points,
            Spe: item.speed_points
        }))
);
        const rows = dados.battleSummary?.rows || [];

        const coresTipos = {
            Normal: "#A8A878",
            Fire: "#F08030",
            Water: "#6890F0",
            Electric: "#F8D030",
            Grass: "#78C850",
            Ice: "#98D8D8",
            Fighting: "#C03028",
            Poison: "#A040A0",
            Ground: "#E0C068",
            Flying: "#A890F0",
            Psychic: "#F85888",
            Bug: "#A8B820",
            Rock: "#B8A038",
            Ghost: "#705898",
            Dragon: "#7038F8",
            Dark: "#705848",
            Steel: "#B8B8D0",
            Fairy: "#EE99AC"
        };

        // Atualiza os tipos do Pokémon
        const tipos = dados.summary?.types || [];

        const typeBadges = [
            panel.querySelector("#wl-detail-type-1"),
            panel.querySelector("#wl-detail-type-2")
        ];

        typeBadges.forEach((badge, index) => {
            if (!badge) return;

            const tipo = tipos[index];

            if (!tipo) {
                badge.hidden = true;
                return;
            }

            const cor = coresTipos[tipo];

            badge.textContent = tipo;
            badge.hidden = false;

            if (cor) {
                badge.style.backgroundColor = `${cor}26`;
                badge.style.border = `1px solid ${cor}66`;
                badge.style.color = "#f1f5f9";
            }
        });

        // Atualiza a identificação do formato
        const rankBadge = panel.querySelector(
            ".wl-hero-badges .bg-amber-subtle-wl"
        );

        if (rankBadge)
            rankBadge.textContent = "DOUBLES";

        // Atualiza as estatísticas sem reconstruir o HTML
        const format = panel.querySelector("#wl-detail-format");
        const season = panel.querySelector("#wl-detail-season");

        if (format)
            format.textContent = "Doubles";

        if (season)
            season.textContent = dados.requestedSeason || "N/D";

        // Localiza as listas
        function findList(title) {
            const containers = {
                "Golpes Populares": "wl-detail-moves",
                "Itens do Frontier Shop": "wl-detail-items",
                "Habilidades": "wl-detail-abilities",
                "Principais Parceiros": "wl-detail-teammates"
            };

            return panel.querySelector(`#${containers[title]}`) || null;
        }

        // Protege os valores recebidos
        function escapeHTML(value) {
            return String(value ?? "").replace(/[&<>"']/g, char => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[char]);
        }

        // Monta as listas recebidas da API
        function renderCategory(container, category, limit, color) {
            if (!container) return;

            const entries = rows
                .filter(item => item.category === category)
                .sort((a, b) => a.rank - b.rank)
                .slice(0, limit);

            if (!entries.length) {
                container.innerHTML = `
                    <div class="text-slate-muted fs-xs">
                        Nenhum dado disponível.
                    </div>
                `;
                return;
            }

            container.classList.add("wl-api-list");

            container.innerHTML = entries.map(item => {
                const name = escapeHTML(item.name);

                const value = category === "teammate"
                    ? `#${item.rank}`
                    : escapeHTML(item.percentage || `#${item.rank}`);

                return `
                    <div class="wl-card-dark wl-api-card p-2 px-3 d-flex justify-content-between align-items-center fs-xs">
                        <span class="text-white fw-semibold">${name}</span>
                        <span class="font-mono-num fw-bold ${color} wl-api-card-value">
                            ${value}
                        </span>
                    </div>
                `;
            }).join("");
        }

        // Atualiza as quatro seções
        renderCategory(findList("Golpes Populares"), "move", 8, "text-cyan");
        renderCategory(findList("Itens do Frontier Shop"), "held_item", 5, "text-cyan");
        renderCategory(findList("Habilidades"), "ability", 10, "text-emerald");
        renderCategory(findList("Principais Parceiros"), "teammate", 5, "text-emerald");
        renderPokemonBuilds(dados, panel);

        console.log("Painel:", pokemonName);

        panel.dataset.apiLoaded = "true";

        console.log(`Dados carregados: ${pokemonName}`, dados);

    } catch (erro) {
        console.error("Erro ao carregar dados competitivos:", erro);

    } finally {
        delete panel.dataset.apiLoading;
    }
}

function renderPokemonBuilds(dados, panel) {
    const rows = dados.battleSummary?.rows || [];
    const baseStats = dados.summary?.baseStats;

    if (!baseStats) {
        console.error("Atributos-base não encontrados.");
        return;
    }

    const natures = rows
        .filter(item => item.category === "stat_alignment")
        .sort((a, b) => a.rank - b.rank)
        .slice(0, 3);

    const distributions = rows
        .filter(item => item.category === "stat_points")
        .sort((a, b) => a.rank - b.rank)
        .slice(0, 3);

    const stats = [
        {
            label: "HP",
            field: "hp",
            points: "hp_points",
            nature: null,
            offset: 75,
            color: "bg-info"
        },
        {
            label: "ATK",
            field: "attack",
            points: "attack_points",
            nature: "Attack",
            offset: 20,
            color: "bg-warning"
        },
        {
            label: "DEF",
            field: "defense",
            points: "defense_points",
            nature: "Defense",
            offset: 20,
            color: "bg-secondary"
        },
        {
            label: "SPA",
            field: "sp_attack",
            points: "sp_atk_points",
            nature: "Sp. Atk",
            offset: 20,
            color: "bg-warning"
        },
        {
            label: "SPD",
            field: "sp_defense",
            points: "sp_def_points",
            nature: "Sp. Def",
            offset: 20,
            color: "bg-secondary"
        },
        {
            label: "SPE",
            field: "speed",
            points: "speed_points",
            nature: "Speed",
            offset: 20,
            color: "bg-info"
        }
    ];

    const statNames = {
        "Attack": "Atk",
        "Defense": "Def",
        "Sp. Atk": "Sp. Atk",
        "Sp. Def": "Sp. Def",
        "Speed": "Spe"
    };

    function formatStat(stat) {
        return statNames[stat] || stat;
    }

    function formatDistribution(item) {
        return [
            `${item.hp_points || 0} HP`,
            `${item.attack_points || 0} Atk`,
            `${item.defense_points || 0} Def`,
            `${item.sp_atk_points || 0} SpA`,
            `${item.sp_def_points || 0} SpD`,
            `${item.speed_points || 0} Spe`
        ].join(" / ");
    }

    for (let i = 0; i < 3; i++) {
        const nature = natures[i];
        const distribution = distributions[i];

        const tab = panel.querySelector(
            `.wl-build-tabs label[for="p1-b${i + 1}"]`
        );

        const buildPanel = panel.querySelector(
            `.wl-build-panel-${i + 1}`
        );

        if (!tab || !buildPanel) continue;

        // Atualiza o nome e a porcentagem da aba
        tab.textContent = nature
            ? `${nature.name} (${nature.percentage})`
            : `Build ${i + 1}`;

        // Cria a estrutura do painel
        buildPanel.innerHTML = `
            <div class="d-flex justify-content-between align-items-center mb-2 px-1">
                <span class="fs-2xs text-cyan fw-bold" data-role="nature-title"></span>
                <span class="fs-2xs font-mono-num text-slate-muted" data-role="distribution"></span>
            </div>

            <div class="row g-2 fs-xxs text-slate-muted fw-bold text-uppercase mb-2 m-0">
                <span class="col-2 p-0 text-start">Stat</span>
                <span class="col-2 p-0 text-center">Base</span>
                <span class="col-2 p-0 text-center">Final</span>
                <span class="col-6 ps-3 text-start">Escala</span>
            </div>

            <div class="d-flex flex-column gap-2 fs-xs" data-role="stat-rows"></div>
        `;

        // Atualiza o cabeçalho da natureza
        const natureTitle = buildPanel.querySelector(
            '[data-role="nature-title"]'
        );

        if (natureTitle && nature) {
            const up = nature.stat_up
                ? `+${formatStat(nature.stat_up)}`
                : "";

            const down = nature.stat_down
                ? `-${formatStat(nature.stat_down)}`
                : "";

            const effects = [up, down].filter(Boolean).join(", ");

            natureTitle.textContent = effects
                ? `${nature.name} (${effects})`
                : nature.name;
        }

        // Atualiza o resumo da distribuição
        const distributionText = buildPanel.querySelector(
            '[data-role="distribution"]'
        );

        if (distributionText && distribution) {
            distributionText.textContent =
                `${distribution.percentage} · ${formatDistribution(distribution)}`;
        }

        // Monta as linhas dos atributos
        const statContainer = buildPanel.querySelector(
            '[data-role="stat-rows"]'
        );

        stats.forEach(stat => {
            const baseValue = Number(baseStats[stat.field]);

            if (!Number.isFinite(baseValue)) return;

            const points = Number(
                distribution?.[stat.points] || 0
            );

            // Verifica o efeito da natureza
            let multiplier = 1;

            if (stat.nature && nature) {
                if (nature.stat_up === stat.nature)
                    multiplier = 1.1;

                if (nature.stat_down === stat.nature)
                    multiplier = 0.9;
            }

            // Calcula os valores
            const base = baseValue - stat.offset;

            const finalValue = stat.label === "HP"
                ? baseValue + points
                : Math.floor((baseValue + points) * multiplier);

            // Calcula a escala
            const percentage = Math.min(
                (finalValue / 230) * 100,
                100
            );

            const row = document.createElement("div");

            row.className = "row g-2 align-items-center m-0";

            row.innerHTML = `
                <span class="col-2 p-0 text-slate-muted fw-bold text-start"></span>
                <span class="col-2 p-0 text-center font-mono-num text-slate-muted"></span>
                <span class="col-2 p-0 text-center font-mono-num fw-bold text-white"></span>
                <div class="col-6 ps-3">
                    <div class="progress wl-progress">
                        <div class="progress-bar ${stat.color}"></div>
                    </div>
                </div>
            `;

            const columns = row.querySelectorAll("span");

            columns[0].textContent = stat.label;
            columns[1].textContent = base;
            columns[2].textContent = finalValue;

            row.querySelector(".progress-bar").style.width =
                `${percentage}%`;

            statContainer.appendChild(row);
        });
    }
}

async function initPokemonBattleData() {
    const params = new URLSearchParams(window.location.search);
    const pokemonId = params.get("id");

    const panel = document.getElementById("wl-pokemon-panel");
    const emptyState = document.getElementById("wl-no-pokemon");

    if (!panel) return;

    if (!pokemonId) {
        panel.hidden = true;
        emptyState.hidden = false;
        return;
    }

    emptyState.hidden = true;
    panel.hidden = false;

    try {
        await getPokemonIndex();

        const info = pokemonIndexMap.get(pokemonId);

        if (!info)
            throw new Error(`Pokémon não encontrado: ${pokemonId}`);

        const pokemonName = info.name || pokemonId;

        const title = panel.querySelector("#wl-detail-name");

        if (title)
            title.textContent = pokemonName;

        const image = panel.querySelector("#wl-detail-image");

        if (image) {
            image.src = getPokemonImage(info, pokemonName);
            image.alt = pokemonName;
        }

        delete panel.dataset.apiLoaded;
        delete panel.dataset.apiLoading;

        await loadPokemonBattleData(panel);

    } catch (erro) {
        console.error("Erro ao inicializar os dados do Pokémon:", erro);
    }
}

  /* ==========================================================================
     INICIALIZAÇÃO GERAL
     ========================================================================== */
    function loadProfileUser() {
        const profileNick = document.getElementById('profile-top-nickname');

        // Só executa na página de perfil
        if (!profileNick) return;

        const currentEmail = localStorage.getItem('watchlog_current_user');
        const users = getRegisteredUsers();

        const currentUser = users.find(user => user.email === currentEmail);

        if (!currentUser) return;

        profileNick.textContent = currentUser.nickname;

        const mobileNick = document.getElementById('profile-mobile-nickname');
        const heroNick = document.getElementById('profile-hero-nickname');
        const setNick = document.getElementById('set-nick');
        const setEmail = document.getElementById('set-email');

        if (mobileNick) mobileNick.textContent = currentUser.nickname;
        if (heroNick) heroNick.textContent = currentUser.nickname;
        if (setNick) setNick.value = currentUser.nickname;
        if (setEmail) setEmail.value = currentUser.email;
    }

    /* =========================================================
      RANKING DINÂMICO — POKÉMON CHAMPIONS
      ========================================================= */

    const API_BASE = "https://championsbattledata.com/api";
    const API_SITE = "https://championsbattledata.com";

    const RANKING_LIMIT = 20;

    let rankingPage = 0;
    let rankingTotal = 0;
    let allMetaRankings = null;

    let pokemonIndexMap = new Map();
    let pokemonIndexPromise = null;

        // Inicialização da página de detalhes
    if (document.getElementById("wl-pokemon-panel")) {
        initPokemonBattleData();
    }

    // Escapa textos recebidos da API antes de inserir no HTML
    function escapeHTML(value) {
      return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      })[char]);
    }


    // Carrega o índice de Pokémon uma única vez
    async function getPokemonIndex() {
      if (!pokemonIndexPromise) {
        pokemonIndexPromise = fetch(`${API_BASE}/index`)
          .then(response => {
            if (!response.ok)
              throw new Error("Não foi possível carregar o índice.");

            return response.json();
          })
          .then(data => {
            const pokemonList = data.pokemon || [];
            pokemonIndexMap = new Map(
              pokemonList.map(pokemon => [
                pokemon.showdownId,
                pokemon
              ])
            );
            return pokemonList;
          });
      }

      return pokemonIndexPromise;
    }


    // Procura os tipos do Pokémon no índice
    function getPokemonTypes(info) {
      let types = info?.summary?.types ?? info?.types ?? [];

      if (typeof types === "string")
        types = types.split(/[\/,]/);

      return Array.isArray(types) ? types : [];
    }


    // Procura uma imagem disponível no índice
    function getPokemonImage(info, pokemonName) {
      const image =
        info?.image_path ||
        info?.imagePath ||
        info?.sprite ||
        info?.image ||
        info?.summary?.sprite ||
        POKEMON_DATA[pokemonName]?.img;

      if (!image)
        return "";

      if (image.startsWith("http"))
        return image;

      return `${API_SITE}/${image.replace(/^\/+/, "")}`;
    }


    // Cria os badges de tipos
    function renderTypeBadges(types) {
      if (!types.length)
        return '<span class="badge bg-secondary">Tipo indisponível</span>';

      const typeColors = {
        dragon: "#4F46E5",
        ground: "#D97706",
        grass: "#4ADE80",
        ghost: "#818CF8",
        water: "#38BDF8",
        fairy: "#F472B6",
        dark: "#334155",
        steel: "#64748B",
        normal: "#94A3B8",
        flying: "#818CF8",
        fire: "#F97316",
        fighting: "#DC2626",
        psychic: "#EC4899",
        electric: "#FACC15",
        poison: "#A855F7",
        bug: "#84CC16",
        ice: "#67E8F9",
        rock: "#A8A29E"
      };

      return types.map(type => {
        const color = typeColors[String(type).toLowerCase().trim()] || "#64748B";

        return `
          <span class="badge d-inline-flex align-items-center justify-content-center text-uppercase fw-bold text-nowrap"
            style="
              height: 20px;
              padding: 0 6px;
              font-size: .625rem;
              letter-spacing: .05em;
              background-color: ${color}26;
              border: 1px solid ${color}66;
              color: #f1f5f9;
            ">
            ${escapeHTML(type)}
          </span>
        `;
      }).join("");
    }


    // Cria o avatar do Pokémon
    function renderPokemonAvatar(info, pokemon) {
      const image = getPokemonImage(info, pokemon.name);

      if (image) {
        return `
          <img
            src="${escapeHTML(image)}"
            alt="${escapeHTML(pokemon.name)}"
            loading="lazy"
          >
        `;
      }

      return `
        <span class="font-mono-num fw-bold text-cyan">
          ${escapeHTML(pokemon.name.substring(0, 3).toUpperCase())}
        </span>
      `;
    }

      // Atualiza o Spotlight com o primeiro colocado
    async function renderSpotlight(pokemon) {
      if (!pokemon) return;

      const info = pokemonIndexMap.get(pokemon.showdownId);
      const types = getPokemonTypes(info);
      const image = getPokemonImage(info, pokemon.name);

      // Busca os dados complementares
      const [moves, items] = await Promise.all([
        getPokemonMoves(pokemon.showdownId),
        getPokemonItems(pokemon.showdownId)
      ]);

      const rank = document.getElementById("wl-spotlight-rank");
      const name = document.getElementById("wl-spotlight-name");
      const typeContainer = document.getElementById("wl-spotlight-types");
      const avatar = document.getElementById("wl-spotlight-avatar");
      const description = document.getElementById("wl-spotlight-info");
      const movesContainer = document.getElementById("wl-spotlight-moves");
      const detailsLink = document.getElementById("wl-spotlight-details");

      if (detailsLink)
          detailsLink.href = `detalhes.html?id=${encodeURIComponent(pokemon.showdownId)}`;

      // Posição no ranking
      if (rank)
        rank.textContent = `#${pokemon.position} NO META`;

      // Nome
      if (name)
        name.textContent = pokemon.name;

      // Tipos
      if (typeContainer)
        typeContainer.innerHTML = renderTypeBadges(types);

      // Imagem
      if (avatar) {
        avatar.innerHTML = image
          ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(pokemon.name)}">`
          : `<span class="font-mono-num fw-bold text-cyan">
              ${escapeHTML(pokemon.name.substring(0, 3).toUpperCase())}
            </span>`;
      }

      // Informações complementares
      if (description) {
        description.innerHTML = `
          <div class="d-flex align-items-center flex-wrap gap-1">
            <span class="fs-2xs text-slate-muted me-1">
              Itens:
            </span>

            ${items.length
              ? items.map(item => `
                  <span class="wl-move-badge">
                    ${escapeHTML(item.name)}
                  </span>
                `).join("")
              : '<span class="fs-2xs text-slate-muted">Sem dados disponíveis</span>'}
          </div>
        `;
      }

      // Principais golpes
      if (movesContainer) {
        movesContainer.innerHTML = `
          <span class="fs-2xs text-slate-muted me-1">
            Principais Golpes:
          </span>

          ${moves.length
            ? moves.map(move => `
                <span class="wl-move-badge">
                  ${escapeHTML(move.name)}
                </span>
              `).join("")
            : '<span class="fs-2xs text-slate-muted">Sem dados disponíveis</span>'}
        `;
      }
    }


    // Renderiza a tabela desktop
    async function renderDesktopRanking(pokemonList) {
      const container = document.getElementById("wl-ranking-desktop");

      if (!container) return;

      const rows = await Promise.all(pokemonList.map(async pokemon => {
        const info = pokemonIndexMap.get(pokemon.showdownId);
        const types = getPokemonTypes(info);
        const moves = await getPokemonMoves(pokemon.showdownId);
        const items = await getPokemonItems(pokemon.showdownId);

        return `
          <tr class="${pokemon.position === 1 ? "wl-row-top" : ""}">
            <td class="font-mono-num fw-bold fs-xs">
              <span class="${pokemon.position === 1 ? "text-amber" : "text-slate-muted"}">
                ${String(pokemon.position).padStart(2, "0")}
              </span>
            </td>

            <td>
              <a
                href="detalhes.html?id=${encodeURIComponent(pokemon.showdownId)}"
                class="d-flex align-items-center gap-3 text-decoration-none"
              >
                <div class="wl-avatar wl-avatar-sm">
                  ${renderPokemonAvatar(info, pokemon)}
                </div>

                <span class="fw-bold text-white fs-xs">
                  ${escapeHTML(pokemon.name)}
                </span>
              </a>
            </td>

            <td>
              <div class="d-flex gap-1 flex-wrap">
                ${renderTypeBadges(types)}
              </div>
            </td>

            <td class="fs-xs">
              ${moves.length
                ? moves.map(move => `
                    <span class="wl-move-badge">
                      ${escapeHTML(move.name)}
                    </span>
                  `).join("")
                : "—"}
            </td>

            <td class="fs-xs">
              <div class="d-flex flex-column align-items-start gap-1">
                <span class="text-slate-muted">Itens:</span>

                ${items.length
                  ? items.map(item => `
                      <span class="wl-move-badge">
                        ${escapeHTML(item.name)}
                      </span>
                    `).join("")
                  : "—"}
              </div>
            </td>

            <td class="text-center">
              <button
                type="button"
                class="btn btn-sm btn-link text-decoration-none p-0 text-slate-muted wl-save-poke-btn"
                data-poke-name="${escapeHTML(pokemon.name)}"
                title="Monitorar ${escapeHTML(pokemon.name)}"
              >
                <span class="wl-save-icon fs-6">☆</span>
              </button>
            </td>
          </tr>
        `;
      }));

      container.innerHTML = rows.join("");

      initSavePokemonTriggers();
    }

    const pokemonMovesCache = new Map();

    async function getPokemonMoves(showdownId) {
      if (!showdownId) return [];

      if (pokemonMovesCache.has(showdownId))
        return pokemonMovesCache.get(showdownId);

      try {
        const response = await fetch(
          `${API_BASE}/battle/Doubles/${encodeURIComponent(showdownId)}`
        );

        if (!response.ok) return [];

        const data = await response.json();

        const moves = (data.rows || [])
          .filter(row => row.category === "move")
          .sort((a, b) => Number(a.rank) - Number(b.rank))
          .slice(0, 4);

        pokemonMovesCache.set(showdownId, moves);

        return moves;
      } catch (error) {
        console.error("Erro ao buscar movimentos:", error);
        return [];
      }
    }

    const pokemonItemsCache = new Map();

    async function getPokemonItems(showdownId) {
      if (!showdownId) return [];

      if (pokemonItemsCache.has(showdownId))
        return pokemonItemsCache.get(showdownId);

      try {
        const response = await fetch(
          `${API_BASE}/battle/Doubles/${encodeURIComponent(showdownId)}`
        );

        if (!response.ok) return [];

        const data = await response.json();

        const items = (data.rows || [])
          .filter(row => row.category === "held_item")
          .sort((a, b) => Number(a.rank) - Number(b.rank))
          .slice(0, 2);

        pokemonItemsCache.set(showdownId, items);

        return items;
      } catch (error) {
        console.error("Erro ao buscar itens:", error);
        return [];
      }
    }

    const pokemonTeammatesCache = new Map();

    async function getPokemonTeammates(showdownId) {
    if (!showdownId) return [];

    if (pokemonTeammatesCache.has(showdownId))
        return pokemonTeammatesCache.get(showdownId);

    try {
        const response = await fetch(
            `${API_BASE}/battle/Doubles/${encodeURIComponent(showdownId)}`
        );

        if (!response.ok) return [];

        const data = await response.json();

        const teammates = (data.rows || [])
            .filter(row => row.category === "teammate")
            .sort((a, b) => Number(a.rank) - Number(b.rank));

        pokemonTeammatesCache.set(showdownId, teammates);

        return teammates;

    } catch (error) {
        console.error("Erro ao buscar companheiros:", error);
        return [];
    }
}

function normalizePokemonName(name) {
    return String(name).toLowerCase().replace(/[^a-z0-9]/g, "");
}


async function renderTopDuos(pokemonList) {
    const container = document.getElementById("wl-top-duos");

    if (!container) return;

    const pairScores = new Map();
    const namesById = new Map();

    pokemonList.forEach(pokemon => {
        namesById.set(
            normalizePokemonName(pokemon.showdownId),
            pokemon.name
        );

        namesById.set(
            normalizePokemonName(pokemon.name),
            pokemon.name
        );
    });

    // Consultar os Pokémon em grupos de 10
    for (let i = 0; i < pokemonList.length; i += 10) {
        const batch = pokemonList.slice(i, i + 10);

        const results = await Promise.all(
            batch.map(pokemon =>
                getPokemonTeammates(pokemon.showdownId)
            )
        );

        results.forEach((teammates, index) => {
            const pokemon = batch[index];

            teammates.forEach(teammate => {
                const pokemonId = normalizePokemonName(pokemon.showdownId);
                const teammateId = normalizePokemonName(teammate.name);

                if (!teammateId || pokemonId === teammateId) return;

                const rank = Number(teammate.rank);

                if (!Number.isFinite(rank) || rank < 1 || rank > 10)
                    return;

                // Duplas recebem a mesma chave, independentemente da ordem
                const pairIds = [pokemonId, teammateId].sort();
                const pairKey = pairIds.join("|");

                const points = 11 - rank;

                if (!pairScores.has(pairKey)) {
                    pairScores.set(pairKey, {
                        pokemon1: namesById.get(pairIds[0]) || teammate.name,
                        pokemon2: namesById.get(pairIds[1]) || pokemon.name,
                        score: 0
                    });
                }

                pairScores.get(pairKey).score += points;
            });
        });
    }

    const topDuos = [...pairScores.values()]
        .sort((a, b) => b.score - a.score)
        .slice(0, 10);

    container.innerHTML = topDuos.length
        ? topDuos.map((duo, index) => `
            <div class="wl-card-dark p-2 px-3">
                <span class="font-mono-num fw-bold text-cyan me-2">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <span class="fw-bold text-white">
                    ${escapeHTML(duo.pokemon1)} + ${escapeHTML(duo.pokemon2)}
                </span>
            </div>
        `).join("")
        : '<span class="text-slate-muted">Nenhuma dupla encontrada.</span>';
}


    // Renderiza os cartões mobile
    async function renderMobileRanking(pokemonList) {
      const container = document.getElementById("wl-ranking-mobile");

      if (!container) return;

        const cards = await Promise.all(pokemonList.map(async pokemon => {
        const info = pokemonIndexMap.get(pokemon.showdownId);
        const types = getPokemonTypes(info);
        const moves = await getPokemonMoves(pokemon.showdownId);
        const items = await getPokemonItems(pokemon.showdownId);

        return `
          <div class="col-12">
            <div class="wl-card p-3">
              <div class="d-flex align-items-center justify-content-between gap-2">

                <a
                  href="detalhes.html?id=${encodeURIComponent(pokemon.showdownId)}"
                  class="d-flex align-items-center gap-2 min-w-0 text-decoration-none"
                >
                  <span class="font-mono-num fw-bold text-amber fs-xs">
                    ${String(pokemon.position).padStart(2, "0")}
                  </span>

                  <div class="wl-avatar wl-avatar-sm">
                    ${renderPokemonAvatar(info, pokemon)}
                  </div>

                  <span class="fw-bold text-white fs-sm text-truncate">
                    ${escapeHTML(pokemon.name)}
                  </span>
                </a>

                <button
                  type="button"
                  class="btn btn-sm btn-link text-decoration-none p-0 text-slate-muted wl-save-poke-btn"
                  data-poke-name="${escapeHTML(pokemon.name)}"
                  title="Monitorar ${escapeHTML(pokemon.name)}"
                >
                  <span class="wl-save-icon fs-6">☆</span>
                </button>

              </div>

              <div class="d-flex gap-1 flex-wrap mt-2 pt-2 border-top border-secondary-subtle">
                ${renderTypeBadges(types)}
              </div>

              <div class="mt-2">
                <span class="text-slate-muted fs-xs">Golpes Principais:</span>

                <div class="d-flex gap-1 flex-wrap mt-1">
                  ${moves.length
                    ? moves.map(move => `
                        <span class="wl-move-badge">
                          ${escapeHTML(move.name)}
                        </span>
                      `).join("")
                    : "—"}
                </div>
              </div>

              <div class="mt-2">
                <span class="text-slate-muted fs-xs">Itens:</span>

                <div class="d-flex flex-column align-items-start gap-1 mt-1">
                  ${items.length
                    ? items.map(item => `
                        <span class="wl-move-badge">
                          ${escapeHTML(item.name)}
                        </span>
                      `).join("")
                    : "—"}
                </div>
              </div>

            </div>
          </div>
        `;
      }));

      container.innerHTML = cards.join("");

      initSavePokemonTriggers();
    }


    // Atualiza os controles de paginação
    function renderRankingPagination() {
      const totalPages = Math.ceil(rankingTotal / RANKING_LIMIT);

      const pageLabel = document.getElementById("wl-ranking-page");
      const previous = document.getElementById("wl-ranking-prev");
      const next = document.getElementById("wl-ranking-next");

      if (pageLabel)
        pageLabel.textContent = `Página ${rankingPage + 1} de ${totalPages}`;

      if (previous)
        previous.disabled = rankingPage === 0;

      if (next)
        next.disabled = rankingPage + 1 >= totalPages;
    }

    // Ranking de Speed
    function renderSpeedTiers(pokemonList) {
    const container = document.getElementById("wl-speed-tiers");

    if (!container) return;

    const fastestPokemon = pokemonList
      .filter(pokemon =>
        Number.isFinite(Number(pokemon.summary?.baseStats?.speed))
      )
      .sort((a, b) =>
        Number(b.summary.baseStats.speed) -
        Number(a.summary.baseStats.speed)
      )
      .slice(0, 10);

    container.innerHTML = fastestPokemon.map((pokemon, index) => `
      <div class="wl-card-dark p-2 px-3 d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center gap-2">
          <span class="font-mono-num fw-bold text-cyan">
            ${String(index + 1).padStart(2, "0")}
          </span>
          <span class="text-light">
            ${escapeHTML(pokemon.name)}
          </span>
        </div>

        <span class="font-mono-num fw-bold text-cyan">
          ${pokemon.summary.baseStats.speed}
        </span>
      </div>
    `).join("");
  }

// Busca todas as páginas do ranking
async function getAllMetaRankings() {
    if (allMetaRankings) return allMetaRankings;

    const firstResponse = await fetch(
        `${API_BASE}/rankings?format=Doubles&limit=${RANKING_LIMIT}&offset=0`
    );

    if (!firstResponse.ok)
        throw new Error("Erro ao buscar ranking.");

    const firstData = await firstResponse.json();

    const rankings = firstData.rankings || [];
    const total = Number(firstData.total) || rankings.length;

    for (let offset = RANKING_LIMIT; offset < total; offset += RANKING_LIMIT) {
        const response = await fetch(
            `${API_BASE}/rankings?format=Doubles&limit=${RANKING_LIMIT}&offset=${offset}`
        );

        if (!response.ok)
            throw new Error("Erro ao carregar as páginas do ranking.");

        const data = await response.json();

        rankings.push(...(data.rankings || []));
    }

    allMetaRankings = rankings;

    return allMetaRankings;
}

// Reúne os valores selecionados nos controles
function getPokemonFilters() {
    return {
        termo: document.getElementById("wl-navbar-search").value.trim(),

        modoPesquisa: document.querySelector(
            'input[name="modoPesquisa"]:checked'
        ).value,

        tipo: document.getElementById("wl-filter-type").value,

        apenasDoisTipos: document.getElementById("wl-filter-dual-type").checked
    };
}

  // Aplica os filtros ao ranking
function filterPokemonRanking(pokemonList, filtros) {
    const termo = normalizePokemonName(filtros.termo);

    let matchedPokemon = null;

    if (termo) {
        const searchIndex = pokemonList.map(pokemon => {
            const info = pokemonIndexMap.get(pokemon.showdownId);

            return {
                pokemon,
                name: normalizePokemonName(pokemon.name),
                showdownId: normalizePokemonName(pokemon.showdownId),
                moves: (info?.learnableMoveNames || [])
                    .map(move => normalizePokemonName(move))
            };
        });

        const fuse = new Fuse(searchIndex, {
            keys: filtros.modoPesquisa === "name"
                ? ["name", "showdownId"]
                : ["moves"],
            threshold: 0.35,
            ignoreLocation: true,
            minMatchCharLength: 2
        });

        matchedPokemon = new Set(
            fuse.search(termo).map(result =>
                result.item.pokemon.showdownId
            )
        );
    }

    return pokemonList.filter(pokemon => {
        const info = pokemonIndexMap.get(pokemon.showdownId);
        const types = info?.summary?.types || [];

        const matchesTerm =
            !matchedPokemon ||
            matchedPokemon.has(pokemon.showdownId);

        const matchesType =
            !filtros.tipo || types.includes(filtros.tipo);

        const matchesDualType =
            !filtros.apenasDoisTipos || types.length === 2;

        return matchesTerm && matchesType && matchesDualType;
    });
}

  // Busca e renderiza uma página do ranking
  async function loadMetaRanking(page = 0) {
      const desktop = document.getElementById("wl-ranking-desktop");

      if (!desktop) return;

      try {
          await getPokemonIndex();

          const allRankings = await getAllMetaRankings();
          const filtros = getPokemonFilters();

          const filteredRankings = filterPokemonRanking(
              allRankings,
              filtros
          );

          rankingTotal = filteredRankings.length;

          const totalPages = Math.ceil(rankingTotal / RANKING_LIMIT);

          rankingPage = Math.min(page, Math.max(0, totalPages - 1));

          const offset = rankingPage * RANKING_LIMIT;

          const pokemonList = filteredRankings.slice(
              offset,
              offset + RANKING_LIMIT
          );

          if (pokemonList.length === 0) {
              desktop.innerHTML = `
                  <tr>
                      <td colspan="6" class="text-center text-slate-muted p-4">
                          Nenhum Pokémon encontrado.
                      </td>
                  </tr>
              `;

              document.getElementById("wl-ranking-mobile").innerHTML = `
                  <div class="col-12 text-center text-slate-muted p-4">
                      Nenhum Pokémon encontrado.
                  </div>
              `;
          } else {
              await Promise.all([
                  renderDesktopRanking(pokemonList),
                  renderMobileRanking(pokemonList)
              ]);
          }

          const totalLabel = document.getElementById("wl-ranking-total");

          if (totalLabel)
              totalLabel.textContent = `${rankingTotal} Pokémon encontrados`;

          // Spotlight continua mostrando o primeiro colocado original
          if (page === 0 && allRankings.length > 0)
              renderSpotlight(allRankings[0]);

          renderRankingPagination();

          initSavePokemonTriggers();

      } catch (error) {
          console.error("Erro ao carregar o ranking:", error);

          desktop.innerHTML = `
              <tr>
                  <td colspan="6" class="text-center text-danger p-4">
                      Não foi possível carregar o ranking.
                  </td>
              </tr>
          `;
      }
  }

  document.getElementById("wl-filter-apply")?.addEventListener("click", function () {
    const filtros = getPokemonFilters();

    // Guarda os valores selecionados
    localStorage.setItem(
        "watchlog_last_pokemon_filters",
        JSON.stringify(filtros)
    );

    loadMetaRanking(0);

    // Fecha o painel
    document.getElementById("wl-navbar-filters").classList.add("d-none");

    document.getElementById("wl-filter-toggle").setAttribute(
        "aria-expanded",
        "false"
    );
});

    function initMetaRanking() {
        const previous = document.getElementById("wl-ranking-prev");
        const next = document.getElementById("wl-ranking-next");

        if (previous) {
            previous.addEventListener("click", () => {
                if (rankingPage > 0)
                    loadMetaRanking(rankingPage - 1);
            });
        }

        if (next) {
            next.addEventListener("click", () => {
                const totalPages = Math.ceil(rankingTotal / RANKING_LIMIT);

                if (rankingPage + 1 < totalPages)
                    loadMetaRanking(rankingPage + 1);
            });
        }

        getPokemonIndex().then(pokemonList => {
            renderSpeedTiers(pokemonList);
        }).catch(error => {
            console.error("Erro ao carregar Speed Tiers:", error);
        });

        getPokemonIndex().then(pokemonList => {
            renderSpeedTiers(pokemonList);
            renderTopDuos(pokemonList);
        }).catch(error => {
            console.error("Erro ao carregar dados do índice:", error);
        });

        loadMetaRanking(0);
    }

    window.watchlogFavorites = {
    toggleSaveTeam,
    getSavedTeams,
    updateSaveTeamButtons,
    renderProfileTeams
};

     function initApp() {
    initMobileDrawer();
    initAuth();
    loadProfileUser()
    initSaveTeamTriggers();
    initSavePokemonTriggers();
    initPasteModalTriggers();
    initQuickSearch();
    initMetaRanking();
    renderProfileTeams();

    if (typeof renderProfilePokemon === "function")
        renderProfilePokemon();

    initPokemonBattleData();
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initApp);
    } else {
      initApp();
    }
  })();

  const params = new URLSearchParams(window.location.search);
  const pokemonId = params.get("id");

  $(function () {
      const filterToggle = $("#wl-filter-toggle");
      const filterPanel = $("#wl-navbar-filters");

      if (filterToggle.length && filterPanel.length) {
          filterToggle.on("click", function () {
              filterPanel.toggleClass("d-none");

              const isOpen = !filterPanel.hasClass("d-none");

              filterToggle.attr("aria-expanded", String(isOpen));
          });
      }
  });