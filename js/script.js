"use strict";

// SELECTING ELEMENTS
const rulesModal = document.querySelector(".rules-modal");
const rulesModalCloseButton = document.querySelector(".close-btn");
const rulesButton = document.querySelector(".rules-btn");

const gameScreen = document.querySelector(".game-screen");
const resultScreen = document.querySelector(".result-screen");

const scoreElement = document.getElementById("score");

const rockButton = document.querySelector(".choice.rock");
const paperButton = document.querySelector(".choice.paper");
const scissorsButton = document.querySelector(".choice.scissors");

const playerChoiceDisplay = document.querySelector(".player .choice-display");
const houseChoiceDisplay = document.querySelector(".house .choice-display");

const gameResult = document.querySelector(".result");
const gameResultText = document.getElementById("result-text");
const playAgainButton = document.querySelector(".play-again");

// SOUND EFFECTS
const hoverSound = new Audio("./assets/sound-effects/hover.wav");
const selectionSound = new Audio("./assets/sound-effects/selection click.wav");
const houseRevealSound = new Audio("./assets/sound-effects/house-reveal.wav");
const winSound = new Audio("./assets/sound-effects/win.wav");
const loseSound = new Audio("./assets/sound-effects/lose.wav");
const drawSound = new Audio("./assets/sound-effects/draw.wav");

hoverSound.preload = "auto";
selectionSound.preload = "auto";
houseRevealSound.preload = "auto";
winSound.preload = "auto";
loseSound.preload = "auto";
drawSound.preload = "auto";

// ------------------------------------------- PAGE BREAK -------------------------------------------

// STARTING CONDITIONS
let score;
let gameOn;
const choices = ["rock", "paper", "scissors"];

function initializeGame() {
  score = 0;
  gameOn = false;

  scoreElement.textContent = score;

  gameScreen.classList.remove("hidden");
  resultScreen.classList.add("hidden");
  rulesModal.classList.remove("hidden");
}
initializeGame();

// HELPER FUNCTIONS
function getRandomChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function getResult(playerChoice, houseChoice) {
  if (playerChoice === houseChoice) {
    return "draw";
  }

  switch (playerChoice) {
    case "rock":
      return houseChoice === "scissors" ? "win" : "lose";

    case "paper":
      return houseChoice === "rock" ? "win" : "lose";

    case "scissors":
      return houseChoice === "paper" ? "win" : "lose";
  }
}

function createChoiceButton(choice) {
  return `
        <button class="choice ${choice} result-choice is-hidden">
            <img src="./assets/images/icon-${choice}.svg" alt="${choice}" />
        </button>
    `;
}

function updateScore(result) {
  if (result === "win") {
    score++;

    if (score >= 20) {
      alert("You reached 20 points! 🎉");
      endGame();
      return; // return here because score will update even after endGame()
    }
  }

  if (result === "lose") {
    score = Math.max(0, score - 1);
  }

  scoreElement.textContent = score;
}

const resetRound = function () {
  gameOn = true;

  gameScreen.classList.remove("hidden");
  resultScreen.classList.add("hidden");
  gameResult.classList.add("hidden");

  playerChoiceDisplay.innerHTML = "";
  houseChoiceDisplay.innerHTML = "";
  houseChoiceDisplay.classList.add("empty");

  playerChoiceDisplay.classList.remove("winner");
  houseChoiceDisplay.classList.remove("winner");
};

function endGame() {
  initializeGame();
}

function playSound(sound) {
  sound.currentTime = 0;
  sound.volume = 0.6;
  sound.play();
}

// ------------------------------------------- PAGE BREAK -------------------------------------------

// MAIN GAME FUNCTION
function playRound(playerChoice) {
  if (!gameOn) return;

  playSound(selectionSound);

  gameOn = false;

  const houseChoice = getRandomChoice();
  const result = getResult(playerChoice, houseChoice);

  gameScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  gameResult.classList.add("hidden");

  // Reset winning circle
  playerChoiceDisplay.classList.remove("winner");
  houseChoiceDisplay.classList.remove("winner");

  // Injecting button HTML on player choice selection
  playerChoiceDisplay.innerHTML = createChoiceButton(playerChoice);
  houseChoiceDisplay.innerHTML = "";
  houseChoiceDisplay.classList.add("empty"); // the empty placeholder circle

  // Creating the game selection sequence
  const playerButton = playerChoiceDisplay.querySelector(".result-choice");

  requestAnimationFrame(() => {
    playerButton.classList.remove("is-hidden"); // reference to initial hidden in createChoiceButton()
    playerButton.classList.add("show");
  });

  // House selection sequence
  setTimeout(() => {
    houseChoiceDisplay.classList.remove("empty");
    houseChoiceDisplay.innerHTML = createChoiceButton(houseChoice);

    const houseButton = houseChoiceDisplay.querySelector(".result-choice");

    requestAnimationFrame(() => {
      houseButton.classList.remove("is-hidden");
      houseButton.classList.add("show");

      playSound(houseRevealSound);
    });

    // Result screen
    if (result === "win") {
      gameResultText.textContent = "YOU WIN";
    }

    if (result === "lose") {
      gameResultText.textContent = "YOU LOSE";
    }

    if (result === "draw") {
      gameResultText.textContent = "DRAW";
    }

    updateScore(result);

    // Setting display timer for the Result screen
    setTimeout(() => {
      gameResult.classList.remove("hidden");

      if (result === "draw") {
        playSound(drawSound);
      }

      // Winner glow display timer
      setTimeout(() => {
        if (result === "win") {
          playerChoiceDisplay.classList.add("winner");
          playSound(winSound);
        }

        if (result === "lose") {
          houseChoiceDisplay.classList.add("winner");
          playSound(loseSound);
        }
      }, 500);
    }, 700);
  }, 1000);
}

// ------------------------------------------- PAGE BREAK -------------------------------------------

// EVENT LISTENERS SECTION
rulesModalCloseButton.addEventListener("click", function () {
  rulesModal.classList.add("hidden");
  gameOn = true;
});

rulesButton.addEventListener("click", function () {
  rulesModal.classList.remove("hidden");
});

rockButton.addEventListener("click", function () {
  playRound("rock");
});

paperButton.addEventListener("click", function () {
  playRound("paper");
});

scissorsButton.addEventListener("click", function () {
  playRound("scissors");
});

playAgainButton.addEventListener("click", resetRound);

[rockButton, paperButton, scissorsButton, playAgainButton, rulesButton].forEach(
  function (button) {
    button.addEventListener("mouseenter", function () {
      playSound(hoverSound);
    });
  }
);
