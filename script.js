function createPlayer(name, mark) {
    return {name, mark};
}

const gameBoard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];

    function getBoard() {
        return [...board];

    }

    function placeMark(index, mark) {
        if(index >= 0 && index <= 8 && board[index] === "") {
            board[index] = mark;
            return true;
        }else{
            return false;
        }
    }
    function resetBoard() {
        board = ["", "", "", "", "", "", "", "", ""];
    }

    function printBoard() {
        console.log(board.slice(0, 3));
        console.log(board.slice(3, 6));
        console.log(board.slice(6, 9));
        
    }

    return {getBoard, placeMark, resetBoard, printBoard};
})();

const gameController = (() => {
    const player1 = createPlayer("Player 1", "X");
    const player2 = createPlayer("Player 2", "O");
    let activePlayer = player1;
    let gameOver = false;
    let status = `Turn: ${activePlayer.name} (${activePlayer.mark})`;

    const winConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    function changeTurn() {
        if (activePlayer === player1) {
            activePlayer = player2;
        } else {
            activePlayer = player1;
        }
        status = `Turn: ${activePlayer.name} (${activePlayer.mark})`;
    }

    function verifyWinner(board) {
        for (const [a, b, c] of winConditions) {
            if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
                return true;
            }
        }
        return false;
    }

    function verifyDraw(board) {
        return !board.includes("");
    }

    function getActualPlayer() {
        return activePlayer;
    }

    function getStatus() {
        return status;
    }

    function playRound(index) {
        if (gameOver) {
            return;
        }

        let validMove = gameBoard.placeMark(index, activePlayer.mark);
        if (!validMove) {
            return;
        }

        let copyBoard = gameBoard.getBoard();

        if (verifyWinner(copyBoard)) {
            gameOver = true;
            status = `Winner: ${activePlayer.name}!`;
            return;
        }

        if (verifyDraw(copyBoard)) {
            gameOver = true;
            status = "It's a Draw!";
            return;
        }

        changeTurn();
    }

    function resetGame() {
        gameBoard.resetBoard();
        activePlayer = player1;
        gameOver = false;
        status = `Turn: ${activePlayer.name} (${activePlayer.mark})`;
    }

    return { playRound, getActualPlayer, resetGame, getStatus };
})();

const displayController = (() => {
  const cells = document.querySelectorAll(".cell");
  const statusText = document.querySelector("#status-text");
  const restartBtn = document.querySelector("#restart-btn");

  function render() {
    const actualBoard = gameBoard.getBoard();
    cells.forEach((cell, index) => {
      cell.textContent = actualBoard[index];
    });
    statusText.textContent = gameController.getStatus();
  }

  cells.forEach((cell) => {
    cell.addEventListener("click", () => {
      const index = Number(cell.dataset.index);
      gameController.playRound(index);
      render();
    });
  });

  restartBtn.addEventListener("click", () => {
    gameController.resetGame();
    render();
  });

  render();
})();


 
 
