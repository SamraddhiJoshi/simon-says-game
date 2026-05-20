const buttonColors = ["red", "blue", "green", "yellow"];

let gamePattern = [];
let userClickedPattern = [];

let started = false;
let level = 0;

// Start game on key press
document.addEventListener("keypress", function () {
  if (!started) {
    document.getElementById("level-title").innerText = "Level " + level;
    nextSequence();
    started = true;
  }
});

// Handle button clicks
document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", function () {
    const userChosenColor = this.id;

    userClickedPattern.push(userChosenColor);

    animatePress(userChosenColor);

    checkAnswer(userClickedPattern.length - 1);
  });
});

// Generate next sequence
function nextSequence() {
  userClickedPattern = [];

  level++;

  document.getElementById("level-title").innerText = "Level " + level;

  const randomNumber = Math.floor(Math.random() * 4);

  const randomChosenColor = buttonColors[randomNumber];

  gamePattern.push(randomChosenColor);

  const selectedButton = document.getElementById(randomChosenColor);

  selectedButton.classList.add("pressed");

  setTimeout(() => {
    selectedButton.classList.remove("pressed");
  }, 300);
}

// Animate button press
function animatePress(currentColor) {
  const activeButton = document.getElementById(currentColor);

  activeButton.classList.add("pressed");

  setTimeout(() => {
    activeButton.classList.remove("pressed");
  }, 100);
}

// Check user answer
function checkAnswer(currentLevel) {
  if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(() => {
        nextSequence();
      }, 1000);
    }
  } else {
    document.body.classList.add("game-over");

    setTimeout(() => {
      document.body.classList.remove("game-over");
    }, 200);

    document.getElementById("level-title").innerText =
      "Game Over! Press Any Key to Restart";

    startOver();
  }
}

// Restart game
function startOver() {
  level = 0;
  gamePattern = [];
  started = false;
}
