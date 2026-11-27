// ============================================
// MONSTERDLE — SISTEMA PRINCIPAL
// 62 MONSTROS: NATURAIS + CLASSE FOGO
// COMUNS + RAROS + ÉPICOS
// SISTEMA DE DIFICULDADE
// ÁUDIO RESPONSIVO PARA CELULAR
// ============================================


// ============================================
// BANCO DE MONSTROS NATURAIS
// ============================================

const naturalMonsters = [
    { name: { pt: "Cabeça-dura", en: "Noggin" }, imageName: "Noggin", slug: "noggin", class: "Natural", elements: ["Terra"], sound: "instrumental" },
    { name: { pt: "Mamutinho", en: "Mammott" }, imageName: "Mammott", slug: "mammott", class: "Natural", elements: ["Frio"], sound: "vocal" },
    { name: { pt: "Dedo Enroscado", en: "Toe Jammer" }, imageName: "Toe Jammer", slug: "toe-jammer", class: "Natural", elements: ["Água"], sound: "vocal" },
    { name: { pt: "Planta Pança", en: "Potbelly" }, imageName: "Potbelly", slug: "potbelly", class: "Natural", elements: ["Planta"], sound: "vocal" },
    { name: { pt: "Pintinho Piu", en: "Tweedle" }, imageName: "Tweedle", slug: "tweedle", class: "Natural", elements: ["Ar"], sound: "vocal" },

    { name: { pt: "Baquetador", en: "Drumpler" }, imageName: "Drumpler", slug: "drumpler", class: "Natural", elements: ["Terra", "Frio"], sound: "instrumental" },
    { name: { pt: "Sabugo-Peludo", en: "Furcorn" }, imageName: "Furcorn", slug: "furcorn", class: "Natural", elements: ["Planta", "Frio"], sound: "vocal" },
    { name: { pt: "Dom-Sapo", en: "Fwog" }, imageName: "Fwog", slug: "fwog", class: "Natural", elements: ["Terra", "Água"], sound: "vocal" },
    { name: { pt: "Bocarra", en: "Maw" }, imageName: "Maw", slug: "maw", class: "Natural", elements: ["Frio", "Água"], sound: "vocal" },
    { name: { pt: "Carvalho-Polvo", en: "Oaktopus" }, imageName: "Oaktopus", slug: "oaktopus", class: "Natural", elements: ["Planta", "Água"], sound: "vocal" },
    { name: { pt: "ArBusto", en: "Shrubb" }, imageName: "Shrubb", slug: "shrubb", class: "Natural", elements: ["Planta", "Terra"], sound: "vocal" },
    { name: { pt: "Panguim", en: "Pango" }, imageName: "Pango", slug: "pango", class: "Natural", elements: ["Frio", "Ar"], sound: "instrumental" },
    { name: { pt: "Picuinha", en: "Quibble" }, imageName: "Quibble", slug: "quibble", class: "Natural", elements: ["Água", "Ar"], sound: "instrumental" },
    { name: { pt: "Cibop", en: "Cybop" }, imageName: "Cybop", slug: "cybop", class: "Natural", elements: ["Terra", "Ar"], sound: "vocal" },
    { name: { pt: "Dandidão", en: "Dandidoo" }, imageName: "Dandidoo", slug: "dandidoo", class: "Natural", elements: ["Planta", "Ar"], sound: "vocal" },

    { name: { pt: "Piu-flau", en: "Reedling" }, imageName: "Reedling", slug: "reedling", class: "Natural", elements: ["Ar", "Planta", "Terra"], sound: "instrumental" },
    { name: { pt: "Esponjo", en: "Spunge" }, imageName: "Spunge", slug: "spunge", class: "Natural", elements: ["Ar", "Planta", "Água"], sound: "vocal" },
    { name: { pt: "Thumpies", en: "Thumpies" }, imageName: "Thumpies", slug: "thumpies", class: "Natural", elements: ["Ar", "Planta", "Frio"], sound: "instrumental" },
    { name: { pt: "Pata-Peixe", en: "Scups" }, imageName: "Scups", slug: "scups", class: "Natural", elements: ["Ar", "Terra", "Água"], sound: "instrumental" },
    { name: { pt: "PomPom", en: "PomPom" }, imageName: "PomPom", slug: "pompom", class: "Natural", elements: ["Ar", "Terra", "Frio"], sound: "vocal" },
    { name: { pt: "Tambor-tronco", en: "Congle" }, imageName: "Congle", slug: "congle", class: "Natural", elements: ["Ar", "Água", "Frio"], sound: "instrumental" },
    { name: { pt: "Maraca", en: "Pummel" }, imageName: "Pummel", slug: "pummel", class: "Natural", elements: ["Planta", "Terra", "Água"], sound: "instrumental" },
    { name: { pt: "Rei-do-Vinhedo", en: "Clamble" }, imageName: "Clamble", slug: "clamble", class: "Natural", elements: ["Planta", "Terra", "Frio"], sound: "instrumental" },
    { name: { pt: "Cornocelo", en: "Bowgart" }, imageName: "Bowgart", slug: "bowgart", class: "Natural", elements: ["Planta", "Água", "Frio"], sound: "instrumental" },
    { name: { pt: "T-Rox", en: "T-Rox" }, imageName: "T-Rox", slug: "t-rox", class: "Natural", elements: ["Terra", "Água", "Frio"], sound: "instrumental" },

    { name: { pt: "Moleque-Ent", en: "Entbrat" }, imageName: "Entbrat", slug: "entbrat", class: "Natural", elements: ["Planta", "Terra", "Frio", "Água"], sound: "vocal" },
    { name: { pt: "Bate-Carapaça", en: "Shellbeat" }, imageName: "Shellbeat", slug: "shellbeat", class: "Natural", elements: ["Ar", "Planta", "Terra", "Água"], sound: "instrumental" },
    { name: { pt: "Banda-de-Rocha", en: "Quarrister" }, imageName: "Quarrister", slug: "quarrister", class: "Natural", elements: ["Ar", "Planta", "Terra", "Frio"], sound: "vocal" },
    { name: { pt: "Di-jay", en: "Deedge" }, imageName: "Deedge", slug: "deedge", class: "Natural", elements: ["Ar", "Planta", "Água", "Frio"], sound: "instrumental" },
    { name: { pt: "Riff", en: "Riff" }, imageName: "Riff", slug: "riff", class: "Natural", elements: ["Ar", "Terra", "Água", "Frio"], sound: "instrumental" },

    { name: { pt: "Mimico", en: "Mimic" }, imageName: "Mimic", slug: "mimic", class: "Natural", elements: ["Planta", "Frio", "Água", "Ar", "Terra"], sound: "vocal" }
];


// ============================================
// BANCO DE MONSTROS DA CLASSE FOGO
// ============================================

const fireMonsters = [
    { name: { pt: "Lavareda", en: "Kayna" }, imageName: "Kayna", slug: "kayna", class: "Fogo", elements: ["Fogo"], sound: "vocal" },

    { name: { pt: "Brilha-Coruja", en: "Glowl" }, imageName: "Glowl", slug: "glowl", class: "Fogo", elements: ["Fogo", "Ar"], sound: "vocal" },
    { name: { pt: "Florespinha", en: "Flowah" }, imageName: "Flowah", slug: "flowah", class: "Fogo", elements: ["Fogo", "Planta"], sound: "vocal" },
    { name: { pt: "Estegão", en: "Stogg" }, imageName: "Stogg", slug: "stogg", class: "Fogo", elements: ["Fogo", "Terra"], sound: "instrumental" },
    { name: { pt: "Peixanzol", en: "Phangler" }, imageName: "Phangler", slug: "phangler", class: "Fogo", elements: ["Fogo", "Água"], sound: "vocal" },
    { name: { pt: "Bicanco", en: "Boskus" }, imageName: "Boskus", slug: "boskus", class: "Fogo", elements: ["Fogo", "Frio"], sound: "vocal" },

    { name: { pt: "Picarespin", en: "Barrb" }, imageName: "Barrb", slug: "barrb", class: "Fogo", elements: ["Fogo", "Ar", "Planta"], sound: "instrumental" },
    { name: { pt: "Trombaivota", en: "Floogull" }, imageName: "Floogull", slug: "floogull", class: "Fogo", elements: ["Fogo", "Ar", "Terra"], sound: "instrumental" },
    { name: { pt: "Palmípato", en: "Whaddle" }, imageName: "Whaddle", slug: "whaddle", class: "Fogo", elements: ["Fogo", "Ar", "Água"], sound: "vocal" },
    { name: { pt: "Lãovelha", en: "Woolabee" }, imageName: "Woolabee", slug: "woolabee", class: "Fogo", elements: ["Fogo", "Terra", "Frio"], sound: "vocal" },
    { name: { pt: "Réptatu", en: "Repatillo" }, imageName: "Repatillo", slug: "repatillo", class: "Fogo", elements: ["Fogo", "Planta", "Terra"], sound: "instrumental" },
    { name: { pt: "Rutitú", en: "Rootitoot" }, imageName: "Rootitoot", slug: "rootitoot", class: "Fogo", elements: ["Fogo", "Planta", "Água"], sound: "vocal" },
    { name: { pt: "Susafone", en: "Sooza" }, imageName: "Sooza", slug: "sooza", class: "Fogo", elements: ["Fogo", "Planta", "Frio"], sound: "instrumental" },
    { name: { pt: "Cantarolador", en: "Thrumble" }, imageName: "Thrumble", slug: "thrumble", class: "Fogo", elements: ["Fogo", "Terra", "Água"], sound: "instrumental" },
    { name: { pt: "Zigurabu", en: "Ziggurab" }, imageName: "Ziggurab", slug: "ziggurab", class: "Fogo", elements: ["Fogo", "Terra", "Frio"], sound: "instrumental" },
    { name: { pt: "Piscadela", en: "Wynq" }, imageName: "Wynq", slug: "wynq", class: "Fogo", elements: ["Fogo", "Água", "Frio"], sound: "vocal" },

    { name: { pt: "Triâng", en: "Tring" }, imageName: "Tring", slug: "tring", class: "Fogo", elements: ["Fogo", "Ar", "Planta", "Terra"], sound: "instrumental" },
    { name: { pt: "Bisonoronte", en: "Bisonorus" }, imageName: "Bisonorus", slug: "bisonorus", class: "Fogo", elements: ["Fogo", "Ar", "Planta", "Água"], sound: "vocal" },
    { name: { pt: "Elmogrito", en: "Yelmut" }, imageName: "Yelmut", slug: "yelmut", class: "Fogo", elements: ["Fogo", "Ar", "Planta", "Frio"], sound: "vocal" },
    { name: { pt: "Omboi", en: "Flum Ox" }, imageName: "Flum Ox", slug: "flum-ox", class: "Fogo", elements: ["Fogo", "Ar", "Terra", "Água"], sound: "vocal" },
    { name: { pt: "Camarauta", en: "Krillby" }, imageName: "Krillby", slug: "krillby", class: "Fogo", elements: ["Fogo", "Ar", "Terra", "Frio"], sound: "instrumental" },
    { name: { pt: "Espirrador", en: "Sneyser" }, imageName: "Sneyser", slug: "sneyser", class: "Fogo", elements: ["Fogo", "Ar", "Água", "Frio"], sound: "vocal" },
    { name: { pt: "Edamimi", en: "Edamimi" }, imageName: "Edamimi", slug: "edamimi", class: "Fogo", elements: ["Fogo", "Planta", "Terra", "Água"], sound: "vocal" },
    { name: { pt: "PongPing", en: "PongPing" }, imageName: "PongPing", slug: "pongping", class: "Fogo", elements: ["Fogo", "Planta", "Terra", "Frio"], sound: "instrumental" },
    { name: { pt: "Dentessauro", en: "Incisaur" }, imageName: "Incisaur", slug: "incisaur", class: "Fogo", elements: ["Fogo", "Planta", "Água", "Frio"], sound: "vocal" },
    { name: { pt: "Diadama", en: "Tiawa" }, imageName: "Tiawa", slug: "tiawa", class: "Fogo", elements: ["Fogo", "Terra", "Água", "Frio"], sound: "vocal" },

    { name: { pt: "Candelabra", en: "Candelavra" }, imageName: "Candelavra", slug: "candelavra", class: "Fogo", elements: ["Fogo", "Ar", "Planta", "Terra", "Água"], sound: "instrumental" },
    { name: { pt: "Nharles", en: "Gnarls" }, imageName: "Gnarls", slug: "gnarls", class: "Fogo", elements: ["Fogo", "Planta", "Terra", "Água", "Frio"], sound: "vocal" },
    { name: { pt: "Baleiarco", en: "Bowhead" }, imageName: "Bowhead", slug: "bowhead", class: "Fogo", elements: ["Fogo", "Ar", "Planta", "Água", "Frio"], sound: "instrumental" },
    { name: { pt: "Tamboredário", en: "Drummidary" }, imageName: "Drummidary", slug: "drummidary", class: "Fogo", elements: ["Fogo", "Ar", "Planta", "Água", "Frio"], sound: "instrumental" },
    { name: { pt: "Presasqui", en: "Tuskski" }, imageName: "Tuskski", slug: "tuskski", class: "Fogo", elements: ["Fogo", "Ar", "Terra", "Água", "Frio"], sound: "instrumental" }
];


// ============================================
// BANCO COMPLETO E VARIANTES
// ============================================

const baseMonsters = [...naturalMonsters, ...fireMonsters];

function createVariant(monster, rarity) {
    const labels = {
        Rare: { pt: "Raro", en: "Rare" },
        Epic: { pt: "Épico", en: "Epic" }
    };

    const label = labels[rarity];

    return {
        name: {
            pt: `${monster.name.pt} ${label.pt}`,
            en: `${label.en} ${monster.name.en}`
        },
        imageName: `${rarity} ${monster.imageName}`,
        slug: `${rarity.toLowerCase()}-${monster.slug}`,
        class: monster.class,
        elements: [...monster.elements],
        sound: monster.sound,
        rarity
    };
}

const commonMonsters = baseMonsters.map(monster => ({
    ...monster,
    rarity: "Common"
}));

const rareMonsters = baseMonsters.map(monster =>
    createVariant(monster, "Rare")
);

const epicMonsters = baseMonsters.map(monster =>
    createVariant(monster, "Epic")
);

const monsters = [
    ...commonMonsters,
    ...rareMonsters,
    ...epicMonsters
];


// ============================================
// ELEMENTOS
// ============================================

const naturalElements = {
    Planta: "Plant",
    Frio: "Cold",
    Água: "Water",
    Ar: "Air",
    Terra: "Earth",
    Fogo: "Fire"
};

const elementTranslations = {
    Terra: "Earth",
    Frio: "Cold",
    Água: "Water",
    Planta: "Plant",
    Ar: "Air",
    Fogo: "Fire"
};

const elementImageCache = new Map();
const monsterImageCache = new Map();


// ============================================
// TRADUÇÕES
// ============================================

const translations = {
    pt: {
        subtitle: "Será que você conhece todos os monstros?",
        mode: "🎵 MODO CLÁSSICO",
        question: "Quem é o monstro secreto?",
        loading: "Preparando sua ilha musical...",
        placeholder: "Digite o nome de um monstro...",
        guess: "Adivinhar",
        correct: "Correto",
        partial: "Parcial",
        wrong: "Errado",
        attempts: "Suas tentativas",
        monster: "Monstro",
        class: "Classe",
        elements: "Elementos",
        sound: "Som",
        release: "Raridade",
        rarity: "Raridade",
        common: "Comum",
        rare: "Raro",
        epic: "Épico",
        vocal: "Vocal",
        instrumental: "Instrumental",
        emptyTitle: "Suas tentativas aparecerão aqui.",
        emptySubtitle: "Escolha seu primeiro monstro!",
        newGame: "↻ Jogar novamente",
        firstGuess: "Um novo monstro foi escolhido! Faça sua primeira tentativa.",
        invalid: "Escolha um monstro válido da lista!",
        repeated: "Você já tentou esse monstro!",
        won: "🎉 Parabéns! Você encontrou {monster}!",
        wrongGuess: "Ainda não! Continue tentando.",
        attempt: "tentativa",
        attemptsPlural: "tentativas",
        noResults: "Nenhum monstro encontrado.",
        footer: "Projeto de fã, sem vínculo oficial com a Big Blue Bubble.",
        soundOn: "Sons ligados",
        soundOff: "Sons desligados",
        musicOn: "Música ligada",
        musicOff: "Música mutada",
        volume: "Volume",
        moreElements: "O monstro secreto tem mais elementos",
        fewerElements: "O monstro secreto tem menos elementos",
        sameElementCount: "A quantidade de elementos está correta",
        difficulty: "🎯 Nível de dificuldade",
        easy: "Fácil",
        medium: "Médio",
        hard: "Difícil",
        openAudio: "Abrir controles de áudio",
        closeAudio: "Fechar controles de áudio"
    },

    en: {
        subtitle: "Do you know all the monsters?",
        mode: "🎵 CLASSIC MODE",
        question: "Who is the secret monster?",
        loading: "Preparing your musical island...",
        placeholder: "Enter a monster's name...",
        guess: "Guess",
        correct: "Correct",
        partial: "Partial",
        wrong: "Wrong",
        attempts: "Your guesses",
        monster: "Monster",
        class: "Class",
        elements: "Elements",
        sound: "Sound",
        release: "Rarity",
        rarity: "Rarity",
        common: "Common",
        rare: "Rare",
        epic: "Epic",
        vocal: "Vocal",
        instrumental: "Instrumental",
        emptyTitle: "Your guesses will appear here.",
        emptySubtitle: "Choose your first monster!",
        newGame: "↻ Play again",
        firstGuess: "A new monster has been chosen! Make your first guess.",
        invalid: "Choose a valid monster from the list!",
        repeated: "You already guessed this monster!",
        won: "🎉 Congratulations! You found {monster}!",
        wrongGuess: "Not yet! Keep trying.",
        attempt: "guess",
        attemptsPlural: "guesses",
        noResults: "No monsters found.",
        footer: "Fan-made project, not affiliated with Big Blue Bubble.",
        soundOn: "Sound on",
        soundOff: "Sound off",
        musicOn: "Music on",
        musicOff: "Music muted",
        volume: "Volume",
        moreElements: "The secret monster has more elements",
        fewerElements: "The secret monster has fewer elements",
        sameElementCount: "The number of elements is correct",
        difficulty: "🎯 Difficulty level",
        easy: "Easy",
        medium: "Medium",
        hard: "Hard",
        openAudio: "Open audio controls",
        closeAudio: "Close audio controls"
    }
};


// ============================================
// IDIOMA
// ============================================

let currentLanguage = localStorage.getItem("msm-language") || "pt";

if (!translations[currentLanguage]) {
    currentLanguage = "pt";
}


// ============================================
// ELEMENTOS HTML
// ============================================

const statusText = document.getElementById("status");
const input = document.getElementById("monster-input");
const form = document.getElementById("guess-form");
const suggestions = document.getElementById("monster-suggestions");
const button = document.getElementById("guess-button");
const results = document.getElementById("results");
const newGameButton = document.getElementById("new-game");
const emptyState = document.getElementById("empty-state");
const emptyMessage = document.getElementById("empty-message");
const attemptCounter = document.getElementById("attempt-counter");
const languageSelect = document.getElementById("language-select");
const difficultySelect = document.getElementById("difficulty-select");
const difficultyContainer = document.querySelector(".difficulty-selector");

const WIKI_API = "https://mysingingmonsters.fandom.com/api.php";


// ============================================
// SISTEMA DE DIFICULDADE
// ============================================

function getAvailableMonsters() {
    const difficulty = difficultySelect.value;

    if (difficulty === "easy") return commonMonsters;

    if (difficulty === "medium") {
        return [...commonMonsters, ...rareMonsters];
    }

    return monsters;
}


// ============================================
// SISTEMA DE ÁUDIO
// ============================================

const AudioSystem = {
    context: null,
    master: null,
    musicGain: null,
    effectsGain: null,
    compressor: null,

    enabled: true,
    musicEnabled: true,
    volume: 0.85,

    musicTimer: null,
    musicStep: 0,
    initialized: false,
    resumePromise: null,

    init() {
        if (this.initialized) {
            this.ensureRunning();
            return;
        }

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
            console.warn("Este navegador não suporta Web Audio API.");
            return;
        }

        this.context = new AudioContextClass();

        this.master = this.context.createGain();
        this.musicGain = this.context.createGain();
        this.effectsGain = this.context.createGain();
        this.compressor = this.context.createDynamicsCompressor();

        this.compressor.threshold.value = -8;
        this.compressor.knee.value = 12;
        this.compressor.ratio.value = 8;
        this.compressor.attack.value = 0.003;
        this.compressor.release.value = 0.2;

        this.master.gain.value = this.volume;
        this.musicGain.gain.value = this.musicEnabled ? 0.90 : 0;
        this.effectsGain.gain.value = this.enabled ? 1.50 : 0;

        this.musicGain.connect(this.master);
        this.effectsGain.connect(this.master);
        this.master.connect(this.compressor);
        this.compressor.connect(this.context.destination);

        this.initialized = true;
        updateSoundControls();
        this.ensureRunning();
    },

    ensureRunning() {
        if (!this.context) return Promise.resolve(false);

        if (this.context.state === "running") {
            if (this.musicEnabled) this.startMusic();
            return Promise.resolve(true);
        }

        if (this.resumePromise) return this.resumePromise;

        this.resumePromise = this.context.resume()
            .then(() => {
                const running = this.context.state === "running";

                if (running && this.musicEnabled) this.startMusic();

                return running;
            })
            .catch(error => {
                console.warn("Não foi possível iniciar o áudio:", error);
                return false;
            })
            .finally(() => {
                this.resumePromise = null;
            });

        return this.resumePromise;
    },

    updateAudioGains() {
        if (!this.context || !this.initialized) return;

        const now = this.context.currentTime;

        this.master.gain.setTargetAtTime(this.volume, now, 0.06);

        this.musicGain.gain.setTargetAtTime(
            this.musicEnabled ? 0.90 : 0,
            now,
            0.08
        );

        this.effectsGain.gain.setTargetAtTime(
            this.enabled ? 1.50 : 0,
            now,
            0.08
        );
    },

    setEnabled(value) {
        this.enabled = value;

        if (this.context) {
            this.ensureRunning();
            this.updateAudioGains();
        }

        updateSoundControls();
    },

    setMusicEnabled(value) {
        this.musicEnabled = value;

        if (value) {
            this.init();

            if (this.context) {
                this.updateAudioGains();
                this.ensureRunning();
            }
        } else {
            this.stopMusic();

            if (this.context) this.updateAudioGains();
        }

        updateSoundControls();
    },

    setVolume(value) {
        this.volume = Number(value);

        if (this.master && this.context) {
            this.master.gain.setTargetAtTime(
                this.volume,
                this.context.currentTime,
                0.06
            );
        }
    },

    note(frequency, duration = 0.2, type = "sine", volume = 0.2, delay = 0) {
        if (!this.context || !this.enabled) return;

        const ctx = this.context;
        const start = ctx.currentTime + delay;

        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(
            Math.max(0.0002, volume),
            start + 0.025
        );
        gain.gain.exponentialRampToValueAtTime(
            0.0001,
            start + duration
        );

        oscillator.connect(gain);
        gain.connect(this.effectsGain);

        oscillator.start(start);
        oscillator.stop(start + duration + 0.03);
    },

    noise(duration = 0.12, volume = 0.12, delay = 0) {
        if (!this.context || !this.enabled) return;

        const ctx = this.context;
        const start = ctx.currentTime + delay;

        const buffer = ctx.createBuffer(
            1,
            Math.ceil(ctx.sampleRate * duration),
            ctx.sampleRate
        );

        const data = buffer.getChannelData(0);

        for (let i = 0; i < data.length; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const source = ctx.createBufferSource();
        const gain = ctx.createGain();

        source.buffer = buffer;
        gain.gain.setValueAtTime(volume, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        source.connect(gain);
        gain.connect(this.effectsGain);

        source.start(start);
        source.stop(start + duration);
    },

    playSelect() {
        this.init();
        this.note(523.25, 0.12, "sine", 0.28);
        this.note(659.25, 0.16, "sine", 0.30, 0.08);
    },

    playGuess() {
        this.init();
        this.note(392, 0.1, "triangle", 0.30);
        this.note(523.25, 0.12, "triangle", 0.30, 0.07);
    },

    playWrong() {
        this.init();
        this.note(220, 0.25, "triangle", 0.36);
        this.note(164.81, 0.3, "triangle", 0.32, 0.12);
        this.noise(0.08, 0.11, 0.03);
    },

    playCorrect() {
        this.init();
        this.note(523.25, 0.2, "sine", 0.34);
        this.note(659.25, 0.2, "sine", 0.34, 0.13);
        this.note(783.99, 0.25, "sine", 0.35, 0.26);
    },

    playWin() {
        this.init();

        const melody = [
            523.25, 659.25, 783.99, 1046.5,
            783.99, 1046.5, 1318.51
        ];

        melody.forEach((frequency, index) => {
            this.note(
                frequency,
                0.38,
                index > 3 ? "sine" : "triangle",
                0.36,
                index * 0.16
            );
        });

        this.noise(0.18, 0.13, 0.85);
    },

    startMusic() {
        if (
            !this.initialized ||
            !this.context ||
            this.context.state !== "running" ||
            !this.musicEnabled ||
            this.musicTimer
        ) return;

        const melody = [
            261.63, 329.63, 392.00, 329.63,
            293.66, 349.23, 440.00, 349.23,
            261.63, 329.63, 392.00, 523.25,
            440.00, 392.00, 329.63, 293.66
        ];

        const playMusicStep = () => {
            if (
                !this.musicEnabled ||
                !this.context ||
                this.context.state !== "running"
            ) return;

            const frequency = melody[this.musicStep % melody.length];
            const ctx = this.context;
            const start = ctx.currentTime;

            const oscillator = ctx.createOscillator();
            const gain = ctx.createGain();

            oscillator.type = "sine";
            oscillator.frequency.setValueAtTime(frequency, start);

            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.exponentialRampToValueAtTime(0.18, start + 0.08);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.65);

            oscillator.connect(gain);
            gain.connect(this.musicGain);

            oscillator.start(start);
            oscillator.stop(start + 0.7);

            if (this.musicStep % 4 === 0) {
                const bass = ctx.createOscillator();
                const bassGain = ctx.createGain();

                bass.type = "triangle";
                bass.frequency.setValueAtTime(frequency / 2, start);

                bassGain.gain.setValueAtTime(0.0001, start);
                bassGain.gain.exponentialRampToValueAtTime(0.11, start + 0.08);
                bassGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.7);

                bass.connect(bassGain);
                bassGain.connect(this.musicGain);

                bass.start(start);
                bass.stop(start + 0.75);
            }

            this.musicStep++;
        };

        playMusicStep();
        this.musicTimer = setInterval(playMusicStep, 650);
    },

    stopMusic() {
        if (this.musicTimer) {
            clearInterval(this.musicTimer);
            this.musicTimer = null;
        }
    }
};


// ============================================
// CONTROLES DE ÁUDIO RESPONSIVOS
// ============================================

let soundToggleButton = null;
let musicToggleButton = null;
let soundVolumeSlider = null;
let audioPanel = null;
let audioToggleButton = null;

function createSoundControls() {
    if (document.getElementById("monsterdle-audio-controls")) return;

    // Estilos responsivos adicionados pelo próprio JS.
    const responsiveStyle = document.createElement("style");

    responsiveStyle.id = "monsterdle-audio-responsive-style";

    responsiveStyle.textContent = `
        #monsterdle-audio-controls {
            position: fixed;
            top: 15px;
            left: 15px;
            z-index: 10000;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 7px;
            margin: 0;
            padding: 0;
            width: fit-content;
            max-width: calc(100vw - 30px);
            border: none;
            background: transparent;
            color: #f4f5e9;
            font-family: 'OpenDyslexic', Arial, sans-serif;
            box-sizing: border-box;
        }

        #monsterdle-audio-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
            flex: 0 0 44px;
            width: 44px;
            height: 44px;
            padding: 0;
            border: 1px solid rgba(117,223,169,0.55);
            border-radius: 7px;
            background: rgba(15,38,43,0.96);
            color: #a8f2c6;
            font-size: 20px;
            cursor: pointer;
            box-shadow: 0 3px 12px rgba(0,0,0,0.25);
            -webkit-tap-highlight-color: transparent;
        }

        #monsterdle-audio-toggle:hover {
            background: #203b42;
            border-color: #75dfa9;
        }

        #monsterdle-audio-panel {
            display: none;
            flex-direction: column;
            align-items: stretch;
            gap: 6px;
            padding: 9px;
            border: 1px solid rgba(117,223,169,0.30);
            border-radius: 10px;
            background: rgba(15,38,43,0.97);
            box-shadow: 0 5px 18px rgba(0,0,0,0.30);
            box-sizing: border-box;
        }

        #monsterdle-audio-controls.audio-open #monsterdle-audio-panel {
            display: flex;
        }

        #monsterdle-audio-panel button {
            min-height: 34px;
            font-size: 10px;
        }

        #monsterdle-audio-panel label {
            padding-top: 2px;
        }

        @media (max-width: 700px) {
            #monsterdle-audio-controls {
                top: 8px;
                left: 8px;
                right: auto;
                max-width: calc(100vw - 16px);
                gap: 6px;
            }

            #monsterdle-audio-toggle {
                flex-basis: 42px;
                width: 42px;
                height: 42px;
                border-radius: 7px;
                font-size: 19px;
            }

            #monsterdle-audio-panel {
                width: max-content;
                max-width: calc(100vw - 16px);
            }
        }
    `;

    document.head.appendChild(responsiveStyle);

    const container = document.createElement("div");
    container.id = "monsterdle-audio-controls";

    audioToggleButton = document.createElement("button");
    audioToggleButton.id = "monsterdle-audio-toggle";
    audioToggleButton.type = "button";
    audioToggleButton.textContent = "🔊";
    audioToggleButton.setAttribute("aria-expanded", "false");
    audioToggleButton.setAttribute("aria-label", translate("openAudio"));
    audioToggleButton.title = translate("openAudio");

    audioPanel = document.createElement("div");
    audioPanel.id = "monsterdle-audio-panel";

    function styleAudioButton(element) {
        element.type = "button";

        element.style.cssText = `
            border: 1px solid #527078;
            border-radius: 9px;
            padding: 7px 9px;
            background: #203b42;
            color: #a8f2c6;
            font-family: inherit;
            font-size: 10px;
            font-weight: 800;
            cursor: pointer;
            white-space: nowrap;
        `;
    }

    soundToggleButton = document.createElement("button");
    styleAudioButton(soundToggleButton);

    soundToggleButton.addEventListener("click", () => {
        AudioSystem.init();
        AudioSystem.setEnabled(!AudioSystem.enabled);
    });

    musicToggleButton = document.createElement("button");
    styleAudioButton(musicToggleButton);

    musicToggleButton.addEventListener("click", () => {
        AudioSystem.init();
        AudioSystem.setMusicEnabled(!AudioSystem.musicEnabled);
    });

    const volumeLabel = document.createElement("label");

    volumeLabel.style.cssText = `
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 3px;
        font-size: 9px;
        font-weight: 800;
    `;

    const volumeText = document.createElement("span");
    volumeText.textContent = translate("volume");

    soundVolumeSlider = document.createElement("input");
    soundVolumeSlider.type = "range";
    soundVolumeSlider.min = "0";
    soundVolumeSlider.max = "1";
    soundVolumeSlider.step = "0.05";
    soundVolumeSlider.value = String(AudioSystem.volume);

    soundVolumeSlider.style.cssText = `
        width: 90px;
        max-width: 100%;
        padding: 0;
        accent-color: #75dfa9;
        cursor: pointer;
    `;

    soundVolumeSlider.addEventListener("input", () => {
        AudioSystem.init();
        AudioSystem.setVolume(soundVolumeSlider.value);
    });

    volumeLabel.append(volumeText, soundVolumeSlider);

    audioPanel.append(
        soundToggleButton,
        musicToggleButton,
        volumeLabel
    );

    audioToggleButton.addEventListener("click", () => {
        const isOpen = container.classList.toggle("audio-open");

        audioToggleButton.setAttribute("aria-expanded", String(isOpen));

        audioToggleButton.setAttribute(
            "aria-label",
            translate(isOpen ? "closeAudio" : "openAudio")
        );

        audioToggleButton.title = translate(
            isOpen ? "closeAudio" : "openAudio"
        );

        audioToggleButton.textContent = isOpen ? "✕" : "🔊";
    });

    container.append(audioToggleButton, audioPanel);
    document.body.appendChild(container);

    // Fecha o painel ao tocar fora dele.
    document.addEventListener("pointerdown", event => {
        if (!container.contains(event.target)) {
            container.classList.remove("audio-open");

            audioToggleButton.setAttribute("aria-expanded", "false");
            audioToggleButton.setAttribute("aria-label", translate("openAudio"));
            audioToggleButton.title = translate("openAudio");
            audioToggleButton.textContent = "🔊";
        }
    });

    // Fecha o painel com Escape.
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            container.classList.remove("audio-open");

            audioToggleButton.setAttribute("aria-expanded", "false");
            audioToggleButton.setAttribute("aria-label", translate("openAudio"));
            audioToggleButton.title = translate("openAudio");
            audioToggleButton.textContent = "🔊";
        }
    });

    updateSoundControls();
}

function updateSoundControls() {
    if (!soundToggleButton || !musicToggleButton) return;

    soundToggleButton.textContent = AudioSystem.enabled
        ? `🔊 ${translate("soundOn")}`
        : `🔇 ${translate("soundOff")}`;

    musicToggleButton.textContent = AudioSystem.musicEnabled
        ? `🎵 ${translate("musicOn")}`
        : `🔇 ${translate("musicOff")}`;

    soundToggleButton.style.color =
        AudioSystem.enabled ? "#a8f2c6" : "#c5aaa5";

    musicToggleButton.style.color =
        AudioSystem.musicEnabled ? "#a8f2c6" : "#c5aaa5";

    if (soundVolumeSlider) {
        soundVolumeSlider.value = String(AudioSystem.volume);
    }

    const volumeText = document.querySelector(
        "#monsterdle-audio-panel label span"
    );

    if (volumeText) {
        volumeText.textContent = translate("volume");
    }

    if (audioToggleButton) {
        const isOpen = audioPanel &&
            audioPanel.parentElement.classList.contains("audio-open");

        audioToggleButton.setAttribute("aria-expanded", String(Boolean(isOpen)));
        audioToggleButton.setAttribute(
            "aria-label",
            translate(isOpen ? "closeAudio" : "openAudio")
        );
        audioToggleButton.title = translate(
            isOpen ? "closeAudio" : "openAudio"
        );
        audioToggleButton.textContent = isOpen ? "✕" : "🔊";
    }
}


// ============================================
// LIBERAR ÁUDIO NA PRIMEIRA INTERAÇÃO
// ============================================

function enableAudioOnFirstInteraction() {
    AudioSystem.init();
    AudioSystem.ensureRunning();

    document.removeEventListener("pointerdown", enableAudioOnFirstInteraction);
    document.removeEventListener("touchstart", enableAudioOnFirstInteraction);
    document.removeEventListener("keydown", enableAudioOnFirstInteraction);
}

document.addEventListener("pointerdown", enableAudioOnFirstInteraction);
document.addEventListener("touchstart", enableAudioOnFirstInteraction, { passive: true });
document.addEventListener("keydown", enableAudioOnFirstInteraction);


// ============================================
// VARIÁVEIS DO JOGO
// ============================================

let secretMonster = null;
let guessedMonsters = new Set();
let gameFinished = false;
let visibleSuggestions = [];
let activeSuggestionIndex = -1;


// ============================================
// FUNÇÕES DE TRADUÇÃO
// ============================================

function translate(key) {
    return translations[currentLanguage][key] ||
        translations.pt[key] ||
        key;
}

function getMonsterName(monster) {
    return monster.name[currentLanguage] || monster.name.en;
}

function translateElement(element) {
    return currentLanguage === "en"
        ? elementTranslations[element] || element
        : element;
}

function getSoundName(monster) {
    return translate(monster.sound);
}

function getRarityName(monster) {
    const rarity = monster.rarity || "Common";
    return translate(rarity.toLowerCase());
}

function normalizeText(text) {
    return String(text)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase(currentLanguage === "pt" ? "pt-BR" : "en")
        .trim();
}


// ============================================
// COMUNICAÇÃO COM A WIKI
// ============================================

async function wikiRequest(parameters) {
    const url = new URL(WIKI_API);

    url.search = new URLSearchParams({
        ...parameters,
        format: "json",
        origin: "*"
    });

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Falha na comunicação com a Wiki.");
    }

    return response.json();
}

function getImageUrlFromPageData(data) {
    const pages = Object.values(data.query?.pages || {});
    const page = pages.find(
        item => item.imageinfo && item.imageinfo.length > 0
    );

    if (!page) return null;

    return page.imageinfo[0].thumburl ||
        page.imageinfo[0].url ||
        null;
}


// ============================================
// IMAGENS DOS MONSTROS
// ============================================

async function findExactMonsterImage(monster) {
    for (const extension of ["png", "webp", "jpg"]) {
        const data = await wikiRequest({
            action: "query",
            titles: `File:${monster.imageName}.${extension}`,
            prop: "imageinfo",
            iiprop: "url",
            iiurlwidth: "250"
        });

        const imageUrl = getImageUrlFromPageData(data);

        if (imageUrl) return imageUrl;
    }

    return null;
}

async function searchMonsterImage(monster) {
    const data = await wikiRequest({
        action: "query",
        list: "search",
        srnamespace: "6",
        srlimit: "20",
        srsearch: monster.imageName
    });

    const candidates = data.query?.search || [];

    const matchingFiles = candidates.filter(item => {
        const fileName = item.title
            .replace(/^File:/i, "")
            .toLowerCase();

        return fileName.startsWith(monster.imageName.toLowerCase());
    });

    for (const candidate of matchingFiles) {
        try {
            const imageData = await wikiRequest({
                action: "query",
                titles: candidate.title,
                prop: "imageinfo",
                iiprop: "url",
                iiurlwidth: "250"
            });

            const imageUrl = getImageUrlFromPageData(imageData);

            if (imageUrl) return imageUrl;
        } catch (error) {
            console.warn("Erro ao procurar imagem:", error);
        }
    }

    return null;
}

async function getMonsterImageUrl(monster) {
    if (monsterImageCache.has(monster.slug)) {
        return monsterImageCache.get(monster.slug);
    }

    const promise = (async () => {
        let imageUrl = await findExactMonsterImage(monster);

        if (!imageUrl) {
            imageUrl = await searchMonsterImage(monster);
        }

        return imageUrl;
    })();

    monsterImageCache.set(monster.slug, promise);

    return promise;
}

function showImageFallback(image) {
    if (!image.isConnected || image.dataset.fallback === "true") return;

    image.dataset.fallback = "true";

    const fallback = document.createElement("div");
    fallback.className = "monster-image monster-image-fallback";
    fallback.textContent = "🎵";

    image.replaceWith(fallback);
}

async function loadMonsterImage(monster, image) {
    try {
        const imageUrl = await getMonsterImageUrl(monster);

        if (!image.isConnected) return;
        if (!imageUrl) throw new Error("Imagem não encontrada.");

        image.src = imageUrl;
    } catch (error) {
        console.warn(`Imagem de ${monster.imageName} não encontrada:`, error);
        showImageFallback(image);
    }
}

function createMonsterImage(monster) {
    const wrapper = document.createElement("div");
    wrapper.className = "monster-card";

    const image = document.createElement("img");
    image.className = "monster-image";
    image.alt = getMonsterName(monster);
    image.loading = "lazy";
    image.onerror = () => showImageFallback(image);

    const name = document.createElement("span");
    name.className = "monster-name";
    name.textContent = getMonsterName(monster);

    wrapper.append(image, name);

    loadMonsterImage(monster, image);

    return wrapper;
}


// ============================================
// IMAGENS DOS ELEMENTOS
// ============================================

async function findElementImage(element) {
    const englishName = naturalElements[element];

    if (!englishName) return null;

    for (const extension of ["png", "webp", "jpg"]) {
        try {
            const data = await wikiRequest({
                action: "query",
                titles: `File:${englishName} Element.${extension}`,
                prop: "imageinfo",
                iiprop: "url",
                iiurlwidth: "120"
            });

            const imageUrl = getImageUrlFromPageData(data);

            if (imageUrl) return imageUrl;
        } catch (error) {
            console.warn("Busca exata do elemento falhou:", error);
        }
    }

    try {
        const data = await wikiRequest({
            action: "query",
            list: "search",
            srnamespace: "6",
            srlimit: "30",
            srsearch: `${englishName} Element`
        });

        const candidates = data.query?.search || [];

        const matchingFiles = candidates.filter(item => {
            const fileName = item.title
                .replace(/^File:/i, "")
                .toLowerCase();

            return fileName.startsWith(`${englishName} element`.toLowerCase());
        });

        for (const candidate of matchingFiles) {
            const imageData = await wikiRequest({
                action: "query",
                titles: candidate.title,
                prop: "imageinfo",
                iiprop: "url",
                iiurlwidth: "120"
            });

            const imageUrl = getImageUrlFromPageData(imageData);

            if (imageUrl) return imageUrl;
        }
    } catch (error) {
        console.warn(`Erro ao buscar elemento ${element}:`, error);
    }

    return null;
}

async function getElementImageUrl(element) {
    if (elementImageCache.has(element)) {
        return elementImageCache.get(element);
    }

    const promise = findElementImage(element);
    elementImageCache.set(element, promise);

    return promise;
}

function showElementFallback(wrapper, element) {
    if (!wrapper.isConnected || wrapper.dataset.fallback === "true") return;

    wrapper.dataset.fallback = "true";
    wrapper.textContent = translateElement(element);
}

async function loadElementImage(element, image, wrapper) {
    try {
        const imageUrl = await getElementImageUrl(element);

        if (!image.isConnected) return;
        if (!imageUrl) throw new Error("Imagem não encontrada.");

        image.src = imageUrl;
    } catch (error) {
        console.warn(`Não foi possível carregar ${element}:`, error);

        if (image.isConnected) {
            showElementFallback(wrapper, element);
        }
    }
}

function createElementIcon(element) {
    const wrapper = document.createElement("span");

    wrapper.className = "element";
    wrapper.title = translateElement(element);
    wrapper.setAttribute("aria-label", translateElement(element));

    const image = document.createElement("img");

    image.className = "element-image";
    image.alt = "";
    image.loading = "lazy";
    image.draggable = false;

    image.onerror = () => showElementFallback(wrapper, element);

    wrapper.appendChild(image);

    loadElementImage(element, image, wrapper);

    return wrapper;
}


// ============================================
// PESQUISA E SUGESTÕES
// ============================================

function closeSuggestions() {
    suggestions.hidden = true;
    suggestions.replaceChildren();

    input.setAttribute("aria-expanded", "false");

    visibleSuggestions = [];
    activeSuggestionIndex = -1;
}

function isRarityOnlySearch(query, rarity) {
    if (query.includes(" ")) return false;

    const rarityWords = {
        Rare: ["raro", "rare"],
        Epic: ["epico", "epic"]
    };

    const words = rarityWords[rarity] || [];

    return words.some(word =>
        word.startsWith(query) || query.startsWith(word)
    );
}

function setActiveSuggestion(index) {
    const items = [...suggestions.querySelectorAll(".monster-suggestion")];

    if (!items.length) {
        activeSuggestionIndex = -1;
        return;
    }

    const availableIndexes = items
        .map((item, itemIndex) => item.disabled ? -1 : itemIndex)
        .filter(itemIndex => itemIndex !== -1);

    if (!availableIndexes.length) {
        activeSuggestionIndex = -1;

        items.forEach(item => {
            item.classList.remove("active");
            item.setAttribute("aria-selected", "false");
        });

        return;
    }

    let targetIndex = Math.max(0, Math.min(index, items.length - 1));

    if (items[targetIndex].disabled) {
        const nextAvailable = availableIndexes.find(
            availableIndex => availableIndex > targetIndex
        );

        targetIndex = nextAvailable !== undefined
            ? nextAvailable
            : availableIndexes[0];
    }

    activeSuggestionIndex = targetIndex;

    items.forEach((item, itemIndex) => {
        const active = itemIndex === activeSuggestionIndex;

        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
    });

    items[activeSuggestionIndex].scrollIntoView({ block: "nearest" });
}

async function loadSuggestionImage(monster, image, fallback) {
    try {
        const imageUrl = await getMonsterImageUrl(monster);

        if (!image.isConnected) return;
        if (!imageUrl) throw new Error("Imagem não encontrada.");

        image.src = imageUrl;
    } catch (error) {
        if (image.isConnected) image.replaceWith(fallback);
    }
}

function createSuggestion(monster, index) {
    const item = document.createElement("button");

    item.type = "button";
    item.className = "monster-suggestion";
    item.setAttribute("role", "option");
    item.setAttribute("aria-selected", "false");

    const alreadyGuessed = guessedMonsters.has(monster.slug);

    const image = document.createElement("img");
    image.alt = "";
    image.loading = "lazy";

    const fallback = document.createElement("span");
    fallback.className = "suggestion-image-fallback";
    fallback.textContent = "🎵";

    image.onerror = () => {
        if (image.isConnected) image.replaceWith(fallback);
    };

    const name = document.createElement("span");
    name.className = "suggestion-name";
    name.textContent = getMonsterName(monster);

    item.append(image, name);

    loadSuggestionImage(monster, image, fallback);

    if (alreadyGuessed) {
        item.classList.add("already-guessed");
        item.disabled = true;
        item.title = translate("repeated");
        item.setAttribute("aria-disabled", "true");
    } else {
        item.addEventListener("click", () => selectMonster(monster));
        item.addEventListener("mouseenter", () => setActiveSuggestion(index));
    }

    return item;
}

function renderSuggestions() {
    if (input.disabled || gameFinished) {
        closeSuggestions();
        return;
    }

    const query = normalizeText(input.value);

    if (!query) {
        closeSuggestions();
        return;
    }

    const filtered = getAvailableMonsters().filter(monster => {
        if (
            monster.rarity !== "Common" &&
            isRarityOnlySearch(query, monster.rarity)
        ) {
            return false;
        }

        return normalizeText(getMonsterName(monster)).includes(query);
    });

    filtered.sort((a, b) => {
        const aGuessed = guessedMonsters.has(a.slug);
        const bGuessed = guessedMonsters.has(b.slug);

        return Number(aGuessed) - Number(bGuessed);
    });

    visibleSuggestions = filtered;

    suggestions.replaceChildren();
    activeSuggestionIndex = -1;

    if (!filtered.length) {
        const empty = document.createElement("div");
        empty.className = "suggestion-empty";
        empty.textContent = translate("noResults");
        suggestions.appendChild(empty);
    } else {
        filtered.forEach((monster, index) => {
            suggestions.appendChild(createSuggestion(monster, index));
        });
    }

    suggestions.hidden = false;
    input.setAttribute("aria-expanded", "true");
}

function selectMonster(monster) {
    if (gameFinished) return;

    if (!getAvailableMonsters().some(item => item.slug === monster.slug)) {
        statusText.textContent = translate("invalid");
        AudioSystem.playWrong();
        closeSuggestions();
        return;
    }

    if (guessedMonsters.has(monster.slug)) {
        statusText.textContent = translate("repeated");
        AudioSystem.playWrong();
        closeSuggestions();
        return;
    }

    AudioSystem.init();
    AudioSystem.playSelect();

    input.value = getMonsterName(monster);
    closeSuggestions();
    form.requestSubmit();
}


// ============================================
// EVENTOS DA PESQUISA
// ============================================

input.addEventListener("input", renderSuggestions);
input.addEventListener("focus", renderSuggestions);

input.addEventListener("keydown", event => {
    const items = [...suggestions.querySelectorAll(".monster-suggestion")];

    const availableIndexes = items
        .map((item, index) => item.disabled ? -1 : index)
        .filter(index => index !== -1);

    if (event.key === "ArrowDown") {
        event.preventDefault();

        if (suggestions.hidden) {
            renderSuggestions();
            return;
        }

        if (!availableIndexes.length) return;

        if (activeSuggestionIndex === -1) {
            setActiveSuggestion(availableIndexes[0]);
            return;
        }

        const nextIndex = availableIndexes.find(
            index => index > activeSuggestionIndex
        );

        setActiveSuggestion(
            nextIndex !== undefined ? nextIndex : availableIndexes[0]
        );
    }

    if (event.key === "ArrowUp") {
        event.preventDefault();

        if (suggestions.hidden) {
            renderSuggestions();
            return;
        }

        if (!availableIndexes.length) return;

        if (activeSuggestionIndex === -1) {
            setActiveSuggestion(availableIndexes[availableIndexes.length - 1]);
            return;
        }

        const previousIndexes = availableIndexes.filter(
            index => index < activeSuggestionIndex
        );

        setActiveSuggestion(
            previousIndexes.length
                ? previousIndexes[previousIndexes.length - 1]
                : availableIndexes[availableIndexes.length - 1]
        );
    }

    if (
        event.key === "Enter" &&
        !suggestions.hidden &&
        activeSuggestionIndex >= 0
    ) {
        event.preventDefault();

        const monster = visibleSuggestions[activeSuggestionIndex];

        if (monster && !guessedMonsters.has(monster.slug)) {
            selectMonster(monster);
        }
    }

    if (event.key === "Escape") closeSuggestions();
});

document.addEventListener("click", event => {
    if (
        !event.target.closest(".input-wrapper") &&
        !event.target.closest("#monster-suggestions") &&
        !event.target.closest("#guess-button")
    ) {
        closeSuggestions();
    }
});


// ============================================
// COMPARAR ELEMENTOS
// ============================================

function compareElements(guess, secret) {
    const exact =
        guess.length === secret.length &&
        guess.every(element => secret.includes(element));

    if (exact) return "correct";

    const hasCommon = guess.some(element => secret.includes(element));

    return hasCommon ? "partial" : "wrong";
}


// ============================================
// INDICADOR DE QUANTIDADE DE ELEMENTOS
// ============================================

function createElementCountIndicator(guess, secret) {
    const indicator = document.createElement("span");

    indicator.className = "element-count-indicator";

    indicator.style.cssText = `
        display:inline-flex;
        align-items:center;
        justify-content:center;
        vertical-align:middle;
        margin-left:10px;
        font-family:Arial,sans-serif;
        font-size:23px;
        line-height:1;
        flex-shrink:0;
    `;

    if (guess.elements.length === secret.elements.length) {
        indicator.textContent = "✅";
        indicator.title = translate("sameElementCount");
    } else if (guess.elements.length < secret.elements.length) {
        indicator.textContent = "⬆️";
        indicator.title = translate("moreElements");
    } else {
        indicator.textContent = "⬇️";
        indicator.title = translate("fewerElements");
    }

    indicator.setAttribute("aria-label", indicator.title);

    return indicator;
}


// ============================================
// COMPARAR SOM E RARIDADE
// ============================================

function compareSound(guess, secret) {
    return guess.sound === secret.sound ? "correct" : "wrong";
}

function compareRarity(guess, secret) {
    return guess.rarity === secret.rarity ? "correct" : "wrong";
}


// ============================================
// CÉLULAS DA TABELA
// ============================================

function createCell(content, className) {
    const cell = document.createElement("td");

    cell.className = className;
    cell.textContent = content;

    return cell;
}


// ============================================
// ADICIONAR TENTATIVA
// ============================================

function addGuess(monster) {
    const row = document.createElement("tr");

    row.dataset.monsterSlug = monster.slug;

    const nameCell = document.createElement("td");

    nameCell.className = "monster-cell";
    nameCell.appendChild(createMonsterImage(monster));

    nameCell.classList.add(
        monster.slug === secretMonster.slug ? "correct" : "wrong"
    );

    row.appendChild(nameCell);

    const classResult =
        monster.class === secretMonster.class ? "correct" : "wrong";

    row.appendChild(createCell(monster.class, classResult));

    const elementsCell = document.createElement("td");

    elementsCell.className = compareElements(
        monster.elements,
        secretMonster.elements
    );

    monster.elements.forEach(element => {
        elementsCell.appendChild(createElementIcon(element));
    });

    elementsCell.appendChild(
        createElementCountIndicator(monster, secretMonster)
    );

    row.appendChild(elementsCell);

    row.appendChild(
        createCell(getSoundName(monster), compareSound(monster, secretMonster))
    );

    row.appendChild(
        createCell(getRarityName(monster), compareRarity(monster, secretMonster))
    );

    results.prepend(row);
}


// ============================================
// ATUALIZAR TENTATIVAS AO TROCAR IDIOMA
// ============================================

function updateExistingGuesses() {
    const rows = results.querySelectorAll("tr");

    rows.forEach(row => {
        const slug = row.dataset.monsterSlug;

        const monster = monsters.find(item => item.slug === slug);

        if (!monster) return;

        const monsterName = row.querySelector(".monster-name");

        if (monsterName) {
            monsterName.textContent = getMonsterName(monster);
        }

        const monsterImage = row.querySelector("img.monster-image");

        if (monsterImage) {
            monsterImage.alt = getMonsterName(monster);
        }

        const cells = row.querySelectorAll("td");

        if (cells[1]) {
            cells[1].textContent = monster.class;
        }

        if (cells[2]) {
            cells[2].replaceChildren();

            monster.elements.forEach(element => {
                cells[2].appendChild(createElementIcon(element));
            });

            cells[2].appendChild(
                createElementCountIndicator(monster, secretMonster)
            );
        }

        if (cells[3]) {
            cells[3].textContent = getSoundName(monster);
        }

        if (cells[4]) {
            cells[4].textContent = getRarityName(monster);
        }
    });
}


// ============================================
// CONTADOR
// ============================================

function updateCounter() {
    const amount = guessedMonsters.size;

    const word = amount === 1
        ? translate("attempt")
        : translate("attemptsPlural");

    attemptCounter.textContent = `${amount} ${word}`;
}


// ============================================
// APLICAR IDIOMA
// ============================================

function applyLanguage() {
    document.documentElement.lang =
        currentLanguage === "pt" ? "pt-BR" : "en";

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        element.textContent = translate(key);
    });

    input.placeholder = translate("placeholder");
    languageSelect.value = currentLanguage;

    difficultySelect.querySelectorAll("option").forEach(option => {
        const key = option.dataset.i18n;

        if (key) option.textContent = translate(key);
    });

    updateCounter();
    updateExistingGuesses();
    updateSoundControls();

    if (gameFinished && secretMonster) {
        statusText.textContent = translate("won")
            .replace("{monster}", getMonsterName(secretMonster));
    } else if (guessedMonsters.size === 0) {
        statusText.textContent = translate("firstGuess");
    } else {
        statusText.textContent =
            `${translate("wrongGuess")} ${translate("attempts")}: ${guessedMonsters.size}.`;
    }

    if (!suggestions.hidden && input.value.trim()) {
        renderSuggestions();
    } else {
        closeSuggestions();
    }
}


// ============================================
// TROCAR IDIOMA
// ============================================

languageSelect.addEventListener("change", event => {
    currentLanguage = event.target.value;

    localStorage.setItem("msm-language", currentLanguage);

    input.value = "";

    applyLanguage();
});


// ============================================
// INICIAR NOVA PARTIDA
// ============================================

function startNewGame() {
    const availableMonsters = getAvailableMonsters();

    secretMonster = availableMonsters[
        Math.floor(Math.random() * availableMonsters.length)
    ];

    guessedMonsters.clear();
    gameFinished = false;

    results.innerHTML = "";

    input.value = "";
    input.disabled = false;

    button.disabled = false;
    newGameButton.hidden = true;

    emptyState.hidden = false;
    difficultyContainer.hidden = false;
    emptyMessage.hidden = false;

    closeSuggestions();
    updateCounter();

    statusText.textContent = translate("firstGuess");

    input.focus();
}


// ============================================
// PROCESSAR TENTATIVA
// ============================================

function submitGuess(event) {
    event.preventDefault();

    if (gameFinished) return;

    AudioSystem.init();

    const name = normalizeText(input.value);

    const monster = getAvailableMonsters().find(item =>
        normalizeText(getMonsterName(item)) === name
    );

    if (!monster) {
        statusText.textContent = translate("invalid");

        AudioSystem.playWrong();

        if (input.value.trim()) {
            renderSuggestions();
        } else {
            closeSuggestions();
        }

        return;
    }

    if (guessedMonsters.has(monster.slug)) {
        statusText.textContent = translate("repeated");

        AudioSystem.playWrong();
        closeSuggestions();

        return;
    }

    guessedMonsters.add(monster.slug);

    AudioSystem.playGuess();

    addGuess(monster);
    updateCounter();

    emptyState.hidden = true;

    closeSuggestions();

    if (monster.slug === secretMonster.slug) {
        statusText.textContent = translate("won")
            .replace("{monster}", getMonsterName(secretMonster));

        gameFinished = true;

        input.disabled = true;
        button.disabled = true;

        newGameButton.hidden = false;

        AudioSystem.playWin();
    } else {
        statusText.textContent =
            `${translate("wrongGuess")} ${translate("attempts")}: ${guessedMonsters.size}.`;

        AudioSystem.playWrong();
    }

    input.value = "";

    if (!gameFinished) {
        input.focus();
        closeSuggestions();
    }
}


// ============================================
// EVENTOS DO JOGO
// ============================================

form.addEventListener("submit", submitGuess);

newGameButton.addEventListener("click", () => {
    AudioSystem.init();
    AudioSystem.playSelect();

    startNewGame();
});


// ============================================
// TROCAR DIFICULDADE
// ============================================

difficultySelect.addEventListener("change", () => {
    AudioSystem.init();
    AudioSystem.playSelect();

    startNewGame();
});


// ============================================
// INICIALIZAÇÃO
// ============================================

function loadMonsters() {
    input.disabled = false;
    button.disabled = false;

    closeSuggestions();
    startNewGame();
}

createSoundControls();
applyLanguage();
loadMonsters();


// ============================================
// INFORMAÇÕES PARA CONFERÊNCIA
// ============================================

console.log("Monsterdle carregado!");
console.log("Monstros comuns:", commonMonsters.length);
console.log("Monstros raros:", rareMonsters.length);
console.log("Monstros épicos:", epicMonsters.length);
console.log("Total de monstros:", monsters.length);
console.log("Naturais:", naturalMonsters.length);
console.log("Classe Fogo:", fireMonsters.length);
