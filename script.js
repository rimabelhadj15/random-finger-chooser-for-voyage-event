
const gameContainer = document.querySelector(".game-container");
const themeButton = document.querySelector("#themeButton");

const languageButton = document.querySelector("#languageButton");
const languageMenu = document.querySelector("#languageMenu");
const currentFlag = document.querySelector("#currentFlag");

const subtitle = document.querySelector("#subtitle");
const footerText = document.querySelector("#footerText");
const author = document.querySelector("#author");
const githubButton = document.querySelector(".github-button");

// Settings elements
const settingsButton = document.querySelector("#settingsButton");
const settingsPanel = document.querySelector("#settingsPanel");
const settingsClose = document.querySelector("#settingsClose");

const soundToggle = document.querySelector("#soundToggle");
const soundVolume = document.querySelector("#soundVolume");

const musicToggle = document.querySelector("#musicToggle");
const musicVolume = document.querySelector("#musicVolume");

const vibrationToggle = document.querySelector("#vibrationToggle");

const settingsTitle = document.querySelector("#settingsTitle");
const soundLabel = document.querySelector("#soundLabel");
const soundVolumeLabel = document.querySelector("#soundVolumeLabel");
const musicLabel = document.querySelector("#musicLabel");
const musicVolumeLabel = document.querySelector("#musicVolumeLabel");
const vibrationLabel = document.querySelector("#vibrationLabel");

const activeFingers = new Map();

let countdownTimer = null;
let hasSelected = false;

let currentTheme = "nature";
let currentLanguage = "en";


// ==========================================
// TRANSLATIONS
// ==========================================

const translations = {

    en: {
        title: "FINGER<br>CHOOSER",
        subtitle: "INSERT FINGERS TO PLAY",
        footer: "★ ONE WILL BE CHOSEN ★",
        author: "BY RIMA BELHADJ",

        themes: {
            nature: "NATURE MODE",
            purple: "PURPLE MODE",
            yellow: "YELLOW MODE"
        },

        settings: {
            title: "SETTINGS",
            sound: "SOUND EFFECTS",
            music: "BACKGROUND MUSIC",
            vibration: "VIBRATION",
            volume: "VOLUME",
            open: "Open settings",
            close: "Close settings"
        },

        githubLabel: "Visit my GitHub profile"
    },

    fr: {
        title: "CHOISISSEUR<br>DE DOIGT",
        subtitle: "POSEZ VOS DOIGTS POUR JOUER",
        footer: "★ UN SERA CHOISI ★",
        author: "PAR RIMA BELHADJ",

        themes: {
            nature: "MODE NATURE",
            purple: "MODE VIOLET",
            yellow: "MODE JAUNE"
        },

        settings: {
            title: "PARAMÈTRES",
            sound: "EFFETS SONORES",
            music: "MUSIQUE DE FOND",
            vibration: "VIBRATION",
            volume: "VOLUME",
            open: "Ouvrir les paramètres",
            close: "Fermer les paramètres"
        },

        githubLabel: "Visiter mon profil GitHub"
    },

    ar: {
        title: "اختيار<br>الإصبع",
        subtitle: "ضعوا أصابعكم للعب",
        footer: "★ سيتم اختيار إصبع واحد ★",
        author: "بواسطة ريما بلحاج",

        themes: {
            nature: "الوضع الطبيعي",
            purple: "الوضع البنفسجي",
            yellow: "الوضع الأصفر"
        },

        settings: {
            title: "الإعدادات",
            sound: "المؤثرات الصوتية",
            music: "الموسيقى الخلفية",
            vibration: "الاهتزاز",
            volume: "مستوى الصوت",
            open: "فتح الإعدادات",
            close: "إغلاق الإعدادات"
        },

        githubLabel: "زيارة حسابي على GitHub"
    },

    de: {
        title: "FINGER<br>AUSWAHL",
        subtitle: "LEGT EURE FINGER AUF",
        footer: "★ EINER WIRD AUSGEWÄHLT ★",
        author: "VON RIMA BELHADJ",

        themes: {
            nature: "NATURMODUS",
            purple: "LILA MODUS",
            yellow: "GELBER MODUS"
        },

        settings: {
            title: "EINSTELLUNGEN",
            sound: "SOUND-EFFEKTE",
            music: "HINTERGRUNDMUSIK",
            vibration: "VIBRATION",
            volume: "LAUTSTÄRKE",
            open: "Einstellungen öffnen",
            close: "Einstellungen schließen"
        },

        githubLabel: "Mein GitHub-Profil besuchen"
    }

};


// ==========================================
// LANGUAGE SYSTEM
// ==========================================

function updateLanguage() {

    const language = translations[currentLanguage];

    document.documentElement.lang = currentLanguage;

    document.body.classList.toggle(
        "arabic-language",
        currentLanguage === "ar"
    );

    document.querySelector("h1").innerHTML = language.title;

    subtitle.textContent = language.subtitle;
    footerText.textContent = language.footer;

    author.innerHTML = `${language.author} <span>♥</span>`;

    githubButton.setAttribute(
        "aria-label",
        language.githubLabel
    );

    currentFlag.textContent = currentLanguage.toUpperCase();

    settingsTitle.textContent = language.settings.title;
    soundLabel.textContent = language.settings.sound;
    soundVolumeLabel.textContent = language.settings.volume;
    musicLabel.textContent = language.settings.music;
    musicVolumeLabel.textContent = language.settings.volume;
    vibrationLabel.textContent = language.settings.vibration;

    settingsButton.setAttribute(
        "aria-label",
        settingsPanel.classList.contains("show")
            ? language.settings.close
            : language.settings.open
    );

    settingsClose.setAttribute(
        "aria-label",
        language.settings.close
    );

    updateThemeButton();

}


function updateThemeButton() {

    themeButton.textContent =
        translations[currentLanguage].themes[currentTheme];

}


// ==========================================
// THEME SYSTEM
// ==========================================

const themes = ["nature", "purple", "yellow"];

themeButton.addEventListener("click", function() {

    const currentIndex = themes.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % themes.length;

    currentTheme = themes[nextIndex];

    document.body.classList.remove(
        "purple-theme",
        "yellow-theme"
    );

    if (currentTheme === "purple") {
        document.body.classList.add("purple-theme");
    }

    if (currentTheme === "yellow") {
        document.body.classList.add("yellow-theme");
    }

    updateThemeButton();

});


// ==========================================
// LANGUAGE MENU
// ==========================================

languageButton.addEventListener("click", function(event) {

    event.stopPropagation();

    const isOpen = languageMenu.classList.toggle("show");

    languageButton.setAttribute(
        "aria-expanded",
        isOpen
    );

});


document.querySelectorAll(".language-option").forEach(function(option) {

    option.addEventListener("click", function() {

        currentLanguage = option.dataset.language;

        updateLanguage();

        languageMenu.classList.remove("show");

        languageButton.setAttribute("aria-expanded", "false");

    });

});


// ==========================================
// SETTINGS PANEL
// ==========================================

function openSettings() {

    settingsPanel.classList.add("show");
    settingsPanel.setAttribute("aria-hidden", "false");

    settingsButton.setAttribute("aria-expanded", "true");

    updateLanguage();

}


function closeSettings() {

    settingsPanel.classList.remove("show");
    settingsPanel.setAttribute("aria-hidden", "true");

    settingsButton.setAttribute("aria-expanded", "false");

    updateLanguage();

}


settingsButton.addEventListener("click", function(event) {

    event.stopPropagation();

    if (settingsPanel.classList.contains("show")) {
        closeSettings();
    } else {
        openSettings();
    }

});


settingsClose.addEventListener("click", function() {
    closeSettings();
});


document.addEventListener("click", function(event) {

    if (!event.target.closest(".language-selector")) {

        languageMenu.classList.remove("show");

        languageButton.setAttribute("aria-expanded", "false");

    }

    if (
        !event.target.closest("#settingsPanel") &&
        !event.target.closest("#settingsButton")
    ) {

        closeSettings();

    }

});


document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeSettings();

        languageMenu.classList.remove("show");

        languageButton.setAttribute("aria-expanded", "false");

    }

});


// ==========================================
// AUDIO SYSTEM
// ==========================================

let audioContext = null;

let musicGainNode = null;
let musicTimer = null;

let musicStep = 0;
let musicStarted = false;

let soundEnabled = soundToggle.checked;
let musicEnabled = musicToggle.checked;

let soundLevel = Number(soundVolume.value) / 100;
let musicLevel = Number(musicVolume.value) / 100;


// Initialize audio after a user interaction
async function initializeAudio() {

    if (!audioContext) {

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) return;

        audioContext = new AudioContextClass();

        musicGainNode = audioContext.createGain();

        musicGainNode.gain.value = musicLevel;

        musicGainNode.connect(audioContext.destination);

    }

    if (audioContext.state === "suspended") {

        await audioContext.resume();

    }

    // Start music as soon as the first interaction unlocks audio.
    // This does not depend on the number of fingers in the game.
    if (musicEnabled && !musicStarted && musicLevel > 0) {

        startMusic();

    }

}


// General note generator
function playNote(
    frequency,
    duration,
    volume,
    waveform = "square",
    destination = null
) {

    if (!audioContext || audioContext.state !== "running") return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = waveform;

    oscillator.frequency.setValueAtTime(
        frequency,
        audioContext.currentTime
    );

    gain.gain.setValueAtTime(
        0.0001,
        audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        Math.max(0.0002, volume),
        audioContext.currentTime + 0.015
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + duration
    );

    oscillator.connect(gain);

    gain.connect(destination || audioContext.destination);

    oscillator.start();

    oscillator.stop(audioContext.currentTime + duration + 0.03);

}


// ==========================================
// SOUND EFFECTS
// ==========================================

function playSoundEffect(type) {

    if (!soundEnabled || soundLevel <= 0 || !audioContext) return;

    if (audioContext.state !== "running") return;

    const volume = soundLevel * 0.18;

    switch (type) {

        case "click":

            playNote(650, 0.07, volume * 0.45, "square");

            break;


        case "finger":

            playNote(440, 0.10, volume * 0.65, "sine");

            break;


        case "countdown":

            playNote(660, 0.16, volume, "square");

            break;


        case "winner":

            playNote(523.25, 0.18, volume, "square");

            setTimeout(function() {
                playNote(659.25, 0.18, volume, "square");
            }, 130);

            setTimeout(function() {
                playNote(783.99, 0.35, volume, "square");
            }, 260);

            break;

    }

}


// ==========================================
// ARCADE MUSIC
// ==========================================

// Main melody — original
const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880.00, 698.46,
    523.25, 659.25, 783.99, 1046.50,
    783.99, 659.25, 587.33, 523.25
];


// Extra harmony layer — original
const harmony = [
    659.25, 783.99, 1046.50, 783.99,
    698.46, 880.00, 1046.50, 880.00,
    659.25, 783.99, 1046.50, 1318.51,
    1046.50, 783.99, 698.46, 659.25
];


// Deeper bassline — original
const bass = [
    65.41, 65.41, 65.41, 65.41,
    73.42, 73.42, 73.42, 73.42,
    65.41, 65.41, 82.41, 82.41,
    98.00, 98.00, 82.41, 65.41
];


// Additional bass rhythm — original
const bassRhythm = [
    1, 0, 0.7, 0,
    1, 0, 0.7, 0,
    1, 0, 0.7, 0,
    1, 0, 0.7, 0
];


// NEW: Independent counter-melody.
// This is a separate musical phrase, not just the original
// melody shifted to another pitch.
const counterMelody = [
    1046.50, null, 987.77, 880.00,
    null, 783.99, 880.00, null,
    1046.50, 1174.66, null, 1046.50,
    880.00, null, 783.99, 880.00
];


// NEW: Separate rhythmic bass accents.
// These add a more noticeable beat underneath the melody.
const extraBassRhythm = [
    1, 0, 0, 0.65,
    0, 0.8, 0, 0.65,
    1, 0, 0, 0.65,
    0, 0.8, 0, 0.65
];


function musicTick() {

    if (
        !audioContext ||
        audioContext.state !== "running" ||
        !musicEnabled ||
        musicLevel <= 0
    ) {
        return;
    }

    const note = melody[musicStep];
    const bassNote = bass[musicStep];

    // Original main melody
    playNote(
        note,
        0.20,
        0.17,
        "square",
        musicGainNode
    );

    // Original higher harmony layer
    playNote(
        harmony[musicStep],
        0.20,
        0.055,
        "triangle",
        musicGainNode
    );

    // NEW independent counter-melody
    const extraNote = counterMelody[musicStep];

    if (extraNote !== null) {

        playNote(
            extraNote,
            0.22,
            0.105,
            "sawtooth",
            musicGainNode
        );

    }

    // Original deep bass
    playNote(
        bassNote,
        0.23,
        0.34,
        "triangle",
        musicGainNode
    );

    // Original extra low bass pulse
    const pulse = bassRhythm[musicStep];

    if (pulse > 0) {

        playNote(
            bassNote / 2,
            0.16,
            0.28 * pulse,
            "sine",
            musicGainNode
        );

    }

    // NEW rhythmic bass accents
    const extraPulse = extraBassRhythm[musicStep];

    if (extraPulse > 0) {

        playNote(
            bassNote / 2,
            0.11,
            0.38 * extraPulse,
            "sine",
            musicGainNode
        );

    }

    musicStep = (musicStep + 1) % melody.length;

}


function startMusic() {

    if (
        !audioContext ||
        !musicEnabled ||
        musicStarted ||
        musicLevel <= 0
    ) {
        return;
    }

    if (audioContext.state !== "running") return;

    musicStarted = true;

    musicTick();

    musicTimer = setInterval(musicTick, 250);

}


function stopMusic() {

    if (musicTimer !== null) {

        clearInterval(musicTimer);

        musicTimer = null;

    }

    musicStarted = false;

}


// ==========================================
// AUDIO SETTINGS
// ==========================================

// Sound effects ON/OFF
soundToggle.addEventListener("change", function() {

    soundEnabled = soundToggle.checked;

    if (soundEnabled) {

        playSoundEffect("click");

    }

});


// Sound effects volume
soundVolume.addEventListener("input", function() {

    soundLevel = Number(soundVolume.value) / 100;

});


// Background music ON/OFF
musicToggle.addEventListener("change", async function() {

    musicEnabled = musicToggle.checked;

    if (musicEnabled) {

        await initializeAudio();

    } else {

        stopMusic();

    }

});


// Background music volume
musicVolume.addEventListener("input", async function() {

    musicLevel = Number(musicVolume.value) / 100;

    if (musicGainNode && audioContext) {

        musicGainNode.gain.setTargetAtTime(
            musicLevel,
            audioContext.currentTime,
            0.025
        );

    }

    if (musicLevel === 0) {

        stopMusic();

    } else if (musicEnabled && !musicStarted) {

        await initializeAudio();

    }

});


// ==========================================
// PHONE VIBRATION
// ==========================================

// The Vibration API is supported by some Android phone browsers.
// Requiring touch input keeps this feature phone-only.
const isPhoneLikeDevice =
    navigator.maxTouchPoints > 0 &&
    window.matchMedia("(pointer: coarse)").matches;

const supportsPhoneVibration =
    isPhoneLikeDevice &&
    typeof navigator.vibrate === "function";


function vibrate(pattern) {

    if (!vibrationToggle.checked) return false;

    if (!supportsPhoneVibration) {
        return false;
    }

    try {
        return navigator.vibrate(pattern);
    } catch (error) {
        console.warn("Phone vibration failed:", error);
        return false;
    }

}


// Stop any vibration when the setting is switched off.
// A short test pulse is played when it is switched on.
vibrationToggle.addEventListener("change", function() {

    if (!vibrationToggle.checked) {

        if (supportsPhoneVibration) {
            navigator.vibrate(0);
        }

        return;
    }

    vibrate(60);

});


// ==========================================
// START AUDIO ON FIRST USER INTERACTION
// ==========================================

// Capture pointerdown before the game handles the interaction.
// This starts the music on the first tap/click anywhere,
// rather than waiting for two fingers.
document.addEventListener("pointerdown", function() {

    initializeAudio();

}, { capture: true });


// Also support browsers that fire touch events without pointer events.
document.addEventListener("touchstart", function() {

    initializeAudio();

}, { capture: true, passive: true });


// ==========================================
// BUTTON CLICK SOUNDS
// ==========================================

const clickableButtons = document.querySelectorAll(
    "button, .github-button"
);

clickableButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        playSoundEffect("click");

    });

});


// ==========================================
// FINGER SELECTION GAME
// ==========================================


// Create countdown display
const countdownDisplay = document.createElement("div");

countdownDisplay.classList.add("countdown");

gameContainer.appendChild(countdownDisplay);


// Add a finger
function addFinger(touch) {

    if (hasSelected) {

        activeFingers.set(touch.identifier, null);

        return;

    }

    const circle = document.createElement("div");

    circle.classList.add("finger-circle");

    const hue = Math.floor(Math.random() * 360);

    const neonColor = `hsl(${hue}, 100%, 60%)`;

    circle.style.backgroundColor = neonColor;
    circle.style.borderColor = neonColor;
    circle.style.color = neonColor;

    circle.style.boxShadow =
        `0 0 10px ${neonColor}, 0 0 25px ${neonColor}`;

    gameContainer.appendChild(circle);

    activeFingers.set(touch.identifier, circle);

    moveFinger(touch);

    playSoundEffect("finger");

    vibrate(35);

}


// Move a finger
function moveFinger(touch) {

    const circle = activeFingers.get(touch.identifier);

    if (!circle) return;

    const rect = gameContainer.getBoundingClientRect();

    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    circle.style.left = `${x}px`;
    circle.style.top = `${y}px`;

}


// Remove a finger
function removeFinger(touch) {

    const circle = activeFingers.get(touch.identifier);

    if (circle) {
        circle.remove();
    }

    activeFingers.delete(touch.identifier);

    if (hasSelected && activeFingers.size === 0) {

        hasSelected = false;

        countdownDisplay.textContent = "";

    }

    else if (!hasSelected) {

        startCountdown();

    }

}


// Start countdown
function startCountdown() {

    clearInterval(countdownTimer);

    if (hasSelected || activeFingers.size < 2) {

        countdownDisplay.textContent = "";

        return;

    }

    let count = 3;

    countdownDisplay.textContent = count;

    playSoundEffect("countdown");

    countdownTimer = setInterval(function() {

        count--;

        if (count > 0) {

            countdownDisplay.textContent = count;

            playSoundEffect("countdown");

        }

        else {

            clearInterval(countdownTimer);

            countdownDisplay.textContent = "";

            chooseFinger();

        }

    }, 1000);

}


// Choose a random finger
function chooseFinger() {

    const fingers = Array.from(activeFingers.entries())
        .filter(([id, circle]) => circle !== null);

    if (fingers.length < 2) return;

    const randomIndex = Math.floor(Math.random() * fingers.length);

    const [winnerId, winnerCircle] = fingers[randomIndex];

    hasSelected = true;

    for (const [fingerId, circle] of fingers) {

        if (fingerId !== winnerId) {

            circle.remove();

            activeFingers.set(fingerId, null);

        }

    }

    winnerCircle.classList.add("selected");

    playSoundEffect("winner");

    vibrate([100, 60, 100, 60, 180]);

}


// ==========================================
// TOUCH EVENTS
// ==========================================

gameContainer.addEventListener("touchstart", function(event) {

    event.preventDefault();

    for (const touch of event.changedTouches) {
        addFinger(touch);
    }

    if (!hasSelected) {
        startCountdown();
    }

}, { passive: false });


gameContainer.addEventListener("touchmove", function(event) {

    event.preventDefault();

    for (const touch of event.changedTouches) {
        moveFinger(touch);
    }

}, { passive: false });


gameContainer.addEventListener("touchend", function(event) {

    for (const touch of event.changedTouches) {
        removeFinger(touch);
    }

});


gameContainer.addEventListener("touchcancel", function(event) {

    for (const touch of event.changedTouches) {
        removeFinger(touch);
    }

});


// ==========================================
// INITIALIZE WEBSITE
// ==========================================

updateLanguage();
