const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

let board = ["", "", "", "", "", "", "", "",];

let currentPlayer = "X";
let gameActive = true;

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];

function handleCellClick(event) {

    const cell = event.target;

    const index = cell.dataset.index;

    // Don't allow clicking an already filled cell
    if (board[index] !== "" || !gameActive) {
        return;
    }

    // Put X or O
    board[index] = currentPlayer;

    cell.textContent = currentPlayer;

    cell.classList.add(currentPlayer.toLowerCase());

    checkWinner();
}


function checkWinner() {

    for (let pattern of winningPatterns) {

        const a = pattern[0];
        const b = pattern[1];
        const c = pattern[2];

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            // Highlight winning cells
            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");

            statusText.textContent =
                `Player ${currentPlayer} Wins! 🏆`;

            gameActive = false;

            return;
        }
    }

    // Check draw
    if (!board.includes("")) {

        statusText.textContent = "It's a Draw! 🤝";

        gameActive = false;

        return;
    }

    // Change player
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent =
        `Player ${currentPlayer}'s Turn`;
}


function restartGame() {

    board = ["", "", "", "", "", "", "", ""];

    currentPlayer = "X";

    gameActive = true;

    statusText.textContent = "Player X's Turn";

    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove(
            "x",
            "o",
            "winner"
        );
    });
}


// Add click event to every cell
cells.forEach(cell => {

    cell.addEventListener(
        "click",
        handleCellClick
    );

});


// Restart button
restartButton.addEventListener(
    "click",
    restartGame
);