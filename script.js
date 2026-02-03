const game = document.getElementById("game");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const finalScoreEl = document.getElementById("finalScore");
const gameOverEl = document.getElementById("gameOver");
const boomSound = document.getElementById("boomSound");

let score = 0;
let time = 30;
let gameInterval;
let timerInterval;

function createTarget() {
    const target = document.createElement("div");
    target.classList.add("target");

    const x = Math.random() * (game.clientWidth - 60);
    const y = Math.random() * (game.clientHeight - 60);

    target.style.left = x + "px";
    target.style.top = y + "px";

    target.addEventListener("click", () => {
        boomSound.currentTime = 0;
        boomSound.play();

        target.classList.add("explosion");
        score++;
        scoreEl.textContent = score;

        setTimeout(() => {
            target.remove();
        }, 300);
    });

    game.appendChild(target);

    setTimeout(() => {
        if (target.parentNode) {
            target.remove();
        }
    }, 1200);
}

function startGame() {
    gameInterval = setInterval(createTarget, 800);

    timerInterval = setInterval(() => {
        time--;
        timeEl.textContent = time;

        if (time === 0) {
            endGame();
        }
    }, 1000);
}

function endGame() {
    clearInterval(gameInterval);
    clearInterval(timerInterval);
    game.innerHTML = "";
    gameOverEl.classList.remove("hidden");
    finalScoreEl.textContent = `🔥 Ton score : ${score}`;
}

function restart() {
    score = 0;
    time = 30;
    scoreEl.textContent = score;
    timeEl.textContent = time;
    gameOverEl.classList.add("hidden");
    startGame();
}

startGame();
