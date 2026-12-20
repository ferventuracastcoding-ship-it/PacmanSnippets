function endGame() {

    running = false;

    gameOver = true;

    cancelAnimationFrame(
        animationId
    );

    message.style.display =
        "flex";

    message.querySelector(
        "span"
    ).innerHTML =

        `
        TIME UP! 🚀<br>
        <small>
        SCORE: ${Math.floor(score)}
        <br>
        GHOSTS EATEN: ${totalGhostsEaten}
        <br>
        HIGH SCORE: ${highScore}
        </small>
        `;

}
