
const gameContainer = document.querySelector(".game-container");
const themeButton = document.querySelector("#themeButton");

const activeFingers = new Map();

let countdownTimer = null;
let hasSelected = false;


// Theme switcher
themeButton.addEventListener("click", function() {

    document.body.classList.toggle("purple-theme");

    if (document.body.classList.contains("purple-theme")) {
        themeButton.textContent = "NATURE MODE";
    }
    else {
        themeButton.textContent = "PURPLE MODE";
    }

});


const countdownDisplay = document.createElement("div");
countdownDisplay.classList.add("countdown");
gameContainer.appendChild(countdownDisplay);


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
    circle.style.boxShadow =
        `0 0 10px ${neonColor}, 0 0 25px ${neonColor}`;

    gameContainer.appendChild(circle);

    activeFingers.set(touch.identifier, circle);

    moveFinger(touch);
}


function moveFinger(touch) {

    const circle = activeFingers.get(touch.identifier);

    if (!circle) return;

    const rect = gameContainer.getBoundingClientRect();

    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    circle.style.left = `${x}px`;
    circle.style.top = `${y}px`;
}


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


gameContainer.addEventListener("touchstart", function(event) {

    for (const touch of event.changedTouches) {
        addFinger(touch);
    }

    if (!hasSelected) {
        startCountdown();
    }

});


gameContainer.addEventListener("touchmove", function(event) {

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
