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
        const defaultTeams = ["1", "2", "3"];
        localStorage.setItem(key, JSON.stringify(defaultTeams));
        return defaultTeams;
    }

    try {
        return JSON.parse(raw);
    } catch (e) {
        return ["1", "2", "3"];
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
        const defaultPokes = ["Garchomp", "Sinistcha", "Incineroar", "Kingambit"];
        localStorage.setItem(key, JSON.stringify(defaultPokes));
        return defaultPokes;
    }

    try {
        return JSON.parse(raw);
    } catch (e) {
        return ["Garchomp", "Sinistcha", "Incineroar", "Kingambit"];
    }
}

function setSavedPokemon(pokeArr) {
    const key = getUserStorageKey('watchlog_saved_pokemon');

    if (key) {
        localStorage.setItem(key, JSON.stringify(pokeArr));
    }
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

  /* ==========================================================================
     SINCRONIZAÇÃO DINÂMICA DA PÁGINA PERFIL.HTML
     ========================================================================== */
  function renderProfileTeams() {
    const container = document.getElementById('wl-profile-teams-container');
    if (!container) return;

    const saved = getSavedTeams();
    const countBadge = document.getElementById('wl-profile-teams-count');
    if (countBadge) countBadge.innerText = `Meus Times Salvos (${saved.length})`;

    if (saved.length === 0) {
      container.innerHTML = `
        <div class="wl-card p-4 text-center">
          <div class="fs-4 mb-2 text-slate-muted">☆</div>
          <h3 class="fs-sm fw-bold text-white mb-1">Nenhum time salvo ainda</h3>
          <p class="fs-xs text-slate-muted mb-3">Você pode explorar os times populares do meta e salvá-los no seu painel.</p>
          <a href="times.html" class="btn btn-sm wl-btn-cyan px-3 py-2 fs-xs fw-semibold">Explorar Times no Meta →</a>
        </div>
      `;
      return;
    }

    let html = '';
    saved.forEach(tid => {
      const team = TEAMS_DATA[tid];
      if (!team) return;

      let pokeCards = '';
      team.pokemon.forEach(p => {
        pokeCards += `
          <div class="col-6 col-md-4 col-lg-2">
            <div class="wl-card-dark p-2 text-center h-100 d-flex flex-column justify-content-between">
              <div class="wl-avatar wl-avatar-xs mx-auto mb-1">${p.img ? `<img src="${p.img}" alt="${p.name}">` : `<span class="font-mono-num fw-bold fs-3xs" style="color:${p.color};">${p.abbr}</span>`}</div>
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
              <button type="button" class="btn btn-sm wl-btn-cyan px-2 py-1 fs-2xs fw-bold wl-open-paste-modal" data-team-id="${tid}">📋 Paste</button>
              <button type="button" class="btn btn-sm btn-outline-danger px-2 py-1 fs-2xs wl-btn-remove-team" data-team-id="${tid}" title="Remover dos salvos">✕</button>
            </div>
          </div>
          <div class="row g-2">
            ${pokeCards}
          </div>
        </div>
      `;
    });

    container.innerHTML = html;

    // Conecta botões de remover e paste
    container.querySelectorAll('.wl-btn-remove-team').forEach(b => {
      b.onclick = function () {
        toggleSaveTeam(this.dataset.teamId);
      };
    });
    initPasteModalTriggers();
  }

  function renderProfilePokemon() {
    const container = document.getElementById('wl-profile-favs-container');
    if (!container) return;

    const saved = getSavedPokemon();
    const countBadge = document.getElementById('wl-profile-favs-count');
    if (countBadge) countBadge.innerText = `Pokémon Monitorados (${saved.length})`;

    if (saved.length === 0) {
      container.innerHTML = `
        <div class="col-12">
          <div class="wl-card p-4 text-center">
            <div class="fs-4 mb-2 text-slate-muted">☆</div>
            <h3 class="fs-sm fw-bold text-white mb-1">Nenhum Pokémon monitorado</h3>
            <p class="fs-xs text-slate-muted mb-3">Favorite qualquer Pokémon no Meta ou nos Detalhes para acompanhar estatísticas aqui.</p>
            <a href="index.html" class="btn btn-sm wl-btn-cyan px-3 py-2 fs-xs fw-semibold">Ver Meta Pokémon →</a>
          </div>
        </div>
      `;
      return;
    }

    let html = '';
    saved.forEach(pName => {
      const p = POKEMON_DATA[pName] || {
        rank: "#--", use: "Meta", item: "Item Meta", build: "Build Competitiva", wr: "60.0%",
        abbr: pName.substring(0, 3).toUpperCase(), bg: "linear-gradient(135deg,#1e1b4b,#0f172a)", color: "#22d3ee"
      };

      html += `
        <div class="col-12 col-md-6" id="profile-poke-${pName}">
          <div class="wl-card p-3 p-md-4 h-100 d-flex flex-column justify-content-between">
            <div>
              <div class="d-flex align-items-center justify-content-between mb-2">
                <div class="d-flex align-items-center gap-2">
                  <div class="wl-avatar wl-avatar-sm">${p.img ? `<img src="${p.img}" alt="${pName}">` : `<span class="font-mono-num fw-bold fs-xs" style="color:${p.color};">${p.abbr}</span>`}</div>
                  <div>
                    <h3 class="fs-sm fw-bold text-white mb-0">${pName}</h3>
                    <span class="fs-3xs text-slate-muted">${p.rank} no Meta · ${p.use} Uso</span>
                  </div>
                </div>
                <div class="d-flex align-items-center gap-1">
                  <span class="badge bg-emerald-subtle-wl font-mono-num fs-2xs">${p.wr} WR</span>
                  <button type="button" class="btn btn-sm btn-link text-danger text-decoration-none p-0 px-1 wl-btn-remove-poke" data-poke-name="${pName}" title="Parar de monitorar">✕</button>
                </div>
              </div>
              <div class="wl-card-dark p-2 fs-xs mb-2">
                <div class="d-flex justify-content-between"><span class="text-slate-muted">Item Frequente:</span><span class="text-cyan fw-bold">${p.item}</span></div>
                <div class="d-flex justify-content-between"><span class="text-slate-muted">Build Favorita:</span><span class="text-white text-truncate ms-2">${p.build}</span></div>
              </div>
            </div>
            <a href="detalhes.html" class="btn btn-sm wl-btn-dark w-100 py-1 fs-xs">Ver Telemetria Completa →</a>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;

    container.querySelectorAll('.wl-btn-remove-poke').forEach(b => {
      b.onclick = function () {
        toggleSavePokemon(this.dataset.pokeName);
      };
    });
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

    // Se tentar acessar o perfil sem estar logado, redireciona para a página de login
    if (isProfile && !isLoggedIn) {
      window.location.href = 'login.html';
      return;
    }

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

    document.querySelectorAll('.wl-user-logged-out').forEach(el => {
      if (isLoggedIn) {
        el.classList.add('d-none');
        el.style.display = 'none';
      } else {
        el.classList.remove('d-none');
        el.style.display = '';
      }
    });

    document.querySelectorAll('.wl-logout-btn').forEach(btn => {
        btn.onclick = function (e) {
            e.preventDefault();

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
        registerForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const nickname = document.getElementById('reg-nick').value.trim();
            const email = document.getElementById('reg-email').value.trim().toLowerCase();
            const password = document.getElementById('reg-pass').value;

            const users = getRegisteredUsers();

            const existingUser = users.find(user => user.email === email);

            if (existingUser) {
                showToast('Este e-mail já possui uma conta cadastrada.', false);
                return;
            }

            users.push({
                nickname: nickname,
                email: email,
                password: password
            });

            localStorage.setItem('watchlog_users', JSON.stringify(users));
            localStorage.setItem('watchlog_logged_in', 'true');
            localStorage.setItem('watchlog_current_user', email);

            showToast('Conta criada com sucesso!');

            setTimeout(() => {
                window.location.href = 'perfil.html';
            }, 900);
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

  function initPasteModalTriggers() {
    createPasteModal();

    document.querySelectorAll('.wl-open-paste-modal').forEach(btn => {
      btn.onclick = function (e) {
        e.preventDefault();
        const teamId = this.dataset.teamId || '1';
        const team = TEAMS_DATA[teamId] || TEAMS_DATA[1];

        document.getElementById('wlPasteModalLabel').innerText = '📋 Exportar Time: ' + team.name;
        document.getElementById('wlPasteModalSubtitle').innerText = team.format + ' · ' + team.author;
        document.getElementById('wlPasteReplicaId').innerText = 'ID: ' + team.replicaId;
        document.getElementById('wlPasteTextarea').value = team.paste;
        document.getElementById('wlPasteAlert').classList.add('d-none');

        const modalEl = document.getElementById('wl-paste-modal');
        if (window.bootstrap && window.bootstrap.Modal) {
          const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
          bsModal.show();
        } else {
          modalEl.classList.add('show', 'd-block');
        }
      };
    });
  }

  /* ==========================================================================
     6. BUSCA RÁPIDA DE POKÉMON E FILTRO
     ========================================================================== */
  function initQuickSearch() {
    const searchInputs = document.querySelectorAll('input[type="search"]');
    searchInputs.forEach(input => {
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          const val = this.value.trim().toLowerCase();
          if (!val) return;

          if (val.includes('garchomp') || val.includes('chomp')) {
            window.location.href = 'detalhes.html';
          } else {
            const rows = document.querySelectorAll('tbody tr');
            if (rows.length > 0) {
              rows.forEach(r => {
                const text = r.innerText.toLowerCase();
                r.style.display = text.includes(val) ? '' : 'none';
              });
            } else {
              window.location.href = 'index.html';
            }
          }
        }
      });
    });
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

     function initApp() {
    initMobileDrawer();
    initAuth();
    loadProfileUser()
    initSaveTeamTriggers();
    initSavePokemonTriggers();
    initPasteModalTriggers();
    initQuickSearch();
    renderProfileTeams();
    renderProfilePokemon();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
