let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;
let gameMode = "human";
let playerSymbol = "X";
let aiSymbol = "O";
let difficulty = "easy";
let soundEnabled = true;
const scores = { X: 0, O: 0, draw: 0 };

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function updateStatus(text) {
  document.getElementById("status").innerText = text;
}

function updateScoreboard() {
  document.getElementById("scoreX").innerText = scores.X;
  document.getElementById("scoreO").innerText = scores.O;
  document.getElementById("scoreDraw").innerText = scores.draw;
}

function playSound(type) {
  if (!soundEnabled || !window.AudioContext) return;
  const audioCtx = new AudioContext();
  const oscillator = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  oscillator.connect(gain);
  gain.connect(audioCtx.destination);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);

  switch (type) {
    case "move":
      oscillator.frequency.value = 880;
      break;
    case "win":
      oscillator.frequency.value = 520;
      break;
    case "draw":
      oscillator.frequency.value = 320;
      break;
    case "error":
      oscillator.frequency.value = 200;
      break;
    default:
      oscillator.frequency.value = 440;
  }

  oscillator.type = "sine";
  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.12);
}

function setGameMode(value) {
  gameMode = value;
  resetGame(false);
}

function setPlayerSymbol(value) {
  playerSymbol = value;
  aiSymbol = playerSymbol === "X" ? "O" : "X";
  resetGame(false);
}

function setDifficulty(value) {
  difficulty = value;
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  document.getElementById("soundToggleButton").innerText = soundEnabled
    ? "Mute"
    : "Unmute";
}

function makeMove(index) {
  if (board[index] !== "" || !gameActive) return;
  if (gameMode === "single" && currentPlayer !== playerSymbol) return;

  board[index] = currentPlayer;
  const cell = document.getElementsByClassName("cell")[index];
  cell.innerText = currentPlayer;
  cell.classList.add("filled");

  playSound("move");
  const winner = checkWinner();

  if (winner) {
    finishGame(winner);
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus(
    gameMode === "single" && currentPlayer !== playerSymbol
      ? "AI is thinking..."
      : `Player ${currentPlayer}'s Turn`,
  );

  if (gameActive && gameMode === "single" && currentPlayer === aiSymbol) {
    setTimeout(aiMove, 350);
  }
}

function finishGame(result) {
  gameActive = false;
  if (result === "draw") {
    scores.draw += 1;
    updateStatus("It's a Draw!");
    playSound("draw");
  } else {
    scores[result] += 1;
    updateStatus(`Player ${result} Wins!`);
    playSound("win");
  }
  updateScoreboard();
}

function checkWinner() {
  for (let combo of winningCombinations) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  if (!board.includes("")) return "draw";
  return null;
}

function aiMove() {
  if (!gameActive) return;
  const move = chooseAiMove();
  if (move === -1) return;
  makeMove(move);
}

function chooseAiMove() {
  const emptyIndices = board
    .map((value, index) => (value === "" ? index : -1))
    .filter((i) => i !== -1);
  if (!emptyIndices.length) return -1;

  if (difficulty === "hard") {
    const winMove = findWinningMove(aiSymbol);
    if (winMove !== -1) return winMove;
    const blockMove = findWinningMove(playerSymbol);
    if (blockMove !== -1) return blockMove;

    if (board[4] === "") return 4;
    const corners = [0, 2, 6, 8].filter((i) => board[i] === "");
    if (corners.length)
      return corners[Math.floor(Math.random() * corners.length)];
  }

  return emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
}

function findWinningMove(symbol) {
  for (let combo of winningCombinations) {
    const [a, b, c] = combo;
    const values = [board[a], board[b], board[c]];
    if (
      values.filter((v) => v === symbol).length === 2 &&
      values.includes("")
    ) {
      return [a, b, c].find((i) => board[i] === "");
    }
  }
  return -1;
}

function resetGame(clearScores = false) {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;

  if (clearScores) {
    scores.X = 0;
    scores.O = 0;
    scores.draw = 0;
  }

  if (gameMode === "single" && playerSymbol === "O") {
    currentPlayer = "X";
  }

  const cells = document.getElementsByClassName("cell");
  for (let cell of cells) {
    cell.innerText = "";
    cell.classList.remove("filled");
  }

  updateStatus(`Player ${currentPlayer}'s Turn`);
  updateScoreboard();

  if (gameMode === "single" && currentPlayer === aiSymbol) {
    updateStatus("AI is thinking...");
    setTimeout(aiMove, 400);
  }
}

function askChatGPT() {
  window.open("https://chat.openai.com/?model=gpt-4", "_blank");
}

window.addEventListener("DOMContentLoaded", function () {
  updateScoreboard();
  document.getElementById("modeSelect").value = gameMode;
  document.getElementById("playerSymbolSelect").value = playerSymbol;
  document.getElementById("difficultySelect").value = difficulty;
});
