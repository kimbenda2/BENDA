const player = document.getElementById('player');
const game = document.getElementById('game');

let playerPos = 175;
let obstacles = [];

document.addEventListener('keydown', (e) => {
    if (e.key === "ArrowLeft") playerPos -= 20;
    if (e.key === "ArrowRight") playerPos += 20;

    // keep inside game
    if (playerPos < 0) playerPos = 0;
    if (playerPos > 350) playerPos = 350;

    player.style.left = playerPos + "px";
});

// create obstacles
function createObstacle() {
    const obs = document.createElement('div');
    obs.classList.add('obstacle');
    obs.style.left = Math.floor(Math.random() * 8) * 50 + "px";
    game.appendChild(obs);
    obstacles.push(obs);
}

// move obstacles
function moveObstacles() {
    obstacles.forEach((obs, i) => {
        let top = parseInt(obs.style.top || "-100");
        top += 5;
        obs.style.top = top + "px";

        // collision
        if (top + 100 >= 490 && Math.abs(playerPos - parseInt(obs.style.left)) < 50) {
            alert("Game Over!");
            window.location.reload();
        }

        // remove passed obstacle
        if (top > 600) {
            obs.remove();
            obstacles.splice(i, 1);
        }
    });
}

// game loop
setInterval(() => {
    if (Math.random() < 0.02) createObstacle();
    moveObstacles();
}, 50);