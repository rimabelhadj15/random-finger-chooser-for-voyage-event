
const gameContainer = document.querySelector(".game-container");

const activeFingers = new Map();

function addFinger(touch) {

    const circle = document.createElement("div");

    circle.classList.add("finger-circle");

    const hue = Math.floor(Math.random() * 360);
    const neonColor = `hsl(${hue}, 100%, 60%)`;

    circle.style.backgroundColor = neonColor;
    circle.style.borderColor = neonColor;
    circle.style.boxShadow = `0 0 10px ${neonColor}, 0 0 25px ${neonColor}`;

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

    if (!circle) return;

    circle.remove();

    activeFingers.delete(touch.identifier);

}

gameContainer.addEventListener("touchstart", function(event) {

    for (const touch of event.changedTouches) {
        addFinger(touch);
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
