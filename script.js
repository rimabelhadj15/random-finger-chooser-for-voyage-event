
const gameContainer = document.querySelector(".game-container");

function addFinger(touch) {

    const circle = document.createElement("div");

    circle.classList.add("finger-circle");

    gameContainer.appendChild(circle);

}

gameContainer.addEventListener("touchstart", function(event) {

    for (const touch of event.changedTouches) {
        addFinger(touch);
    }

});
