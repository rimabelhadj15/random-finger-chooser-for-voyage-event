
const gameContainer = document.querySelector(".game-container");

const activeFingers = new Map();

function addFinger(touch) {

    const circle = document.createElement("div");

    circle.classList.add("finger-circle");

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

// A new finger touches the screen
gameContainer.addEventListener("touchstart", function(event) {

    for (const touch of event.changedTouches) {
        addFinger(touch);
    }

});

// A finger moves across the screen
gameContainer.addEventListener("touchmove", function(event) {

    for (const touch of event.changedTouches) {
        moveFinger(touch);
    }

});

// A finger leaves the screen
gameContainer.addEventListener("touchend", function(event) {

    for (const touch of event.changedTouches) {
        removeFinger(touch);
    }

});

// A touch is interrupted by the browser or operating system
gameContainer.addEventListener("touchcancel", function(event) {

    for (const touch of event.changedTouches) {
        removeFinger(touch);
    }

});
