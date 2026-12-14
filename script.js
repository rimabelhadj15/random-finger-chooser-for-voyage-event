
const gameContainer = document.querySelector(".game-container");

const themeButton = document.querySelector("#themeButton");

const languageButton = document.querySelector("#languageButton");
const languageMenu = document.querySelector("#languageMenu");
const currentFlag = document.querySelector("#currentFlag");

const subtitle = document.querySelector("#subtitle");
const footerText = document.querySelector("#footerText");
const author = document.querySelector("#author");

const githubButton = document.querySelector(".github-button");

const activeFingers = new Map();

let countdownTimer = null;
let hasSelected = false;

let currentTheme = "nature";
let currentLanguage = "en";


// Website translations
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

        githubLabel: "Mein GitHub-Profil besuchen"
    }

};


// Update all translated text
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

    updateThemeButton();

}


// Show the current theme
function updateThemeButton() {

    themeButton.textContent =
        translations[currentLanguage].themes[currentTheme];

}


// Theme switcher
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


// Open and close language menu
languageButton.addEventListener("click", function(event) {

    event.stopPropagation();

    const isOpen = languageMenu.classList.toggle("show");

    languageButton.setAttribute(
        "aria-expanded",
        isOpen
    );

});


// Select a language
document.querySelectorAll(".language-option").forEach(function(option) {

    option.addEventListener("click", function() {

        currentLanguage = option.dataset.language;

        updateLanguage();

        languageMenu.classList.remove("show");

        languageButton.setAttribute("aria-expanded", "false");

    });

});


// Close language menu when clicking elsewhere
document.addEventListener("click", function(event) {

    if (!event.target.closest(".language-selector")) {

        languageMenu.classList.remove("show");

        languageButton.setAttribute("aria-expanded", "false");

    }

});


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

    countdownTimer = setInterval(function() {

        count--;

        if (count > 0) {

            countdownDisplay.textContent = count;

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

}


// Touch events
gameContainer.addEventListener("touchstart", function(event) {

    event.preventDefault();

    for (const touch of event.changedTouches) {
        addFinger(touch);
    }

    if (!hasSelected) {
        startCountdown();
    }

});


gameContainer.addEventListener("touchmove", function(event) {

    event.preventDefault();

    for (const touch of event.changedTouches) {
        moveFinger(touch);
    }

});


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


// Initialize the website
updateLanguage();
