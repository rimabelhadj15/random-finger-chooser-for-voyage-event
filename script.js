
const gameContainer = document.querySelector(".game-container");

const activeFingers = new Map();

function addFinger(touch) {

    const circle = document.createElement("div");

    circle.classList.add("finger-circle");

    const rect = gameContainer.getBoundingClientRect();

    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    circle.style.left = `${x}px`;
    circle.style.top = `${y}px`;

    gameContainer.appendChild(circle);

    activeFingers.set(touch.identifier, circle);

}

gameContainer.addEventListener("touchstart", function(event) {

    for (const touch of event.changedTouches) {
        addFinger(touch);
    }

});
