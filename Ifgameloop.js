if (
            e.key === " "
        ) {
            e.preventDefault();
            if (
                running
            ) {
                stopGame();
            } else {
                startGame();
            }
        }
    }
);
/*
====================================================
MOBILE CONTROLS
====================================================
*/
document
.querySelectorAll(
    ".mobile-controls button"
)
.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                if (
                    player
                ) {

                    player.nextDir =
                        button.dataset.dir;

                }

                if (
                    !running &&
                    !gameOver
                ) {
                    startGame();
                }
            }
        );
    }
);
