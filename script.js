
/* Number Guessing Game - JavaScript */

// Generate a random number between 1 and 100
let secretNumber = Math.floor(Math.random() * 100) + 1;

// Count the number of attempts
let attempts = 0;

// Check the user's guess
function checkGuess() {
    const guessInput = document.getElementById("guessInput");
    const message = document.getElementById("message");
    const attemptsDisplay = document.getElementById("attempts");

    const guess = Number(guessInput.value);

    // Validate the input
    if (
        guessInput.value === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > 100
    ) {
        message.textContent = "Please enter a number between 1 and 100!";
        return;
    }

    // Increase attempts
    attempts++;

    // Check the guessed number
    if (guess === secretNumber) {
        message.textContent = "Congratulations! You guessed correctly!";
    } 
    else if (guess < secretNumber) {
        message.textContent = "Too low! Try a higher number.";
    } 
    else {
        message.textContent = "Too high! Try a lower number.";
    }

    // Display attempts
    attemptsDisplay.textContent = "Attempts: " + attempts;

    // Clear input
    guessInput.value = "";
}

// Restart the game
function resetGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("guessInput").value = "";
    document.getElementById("message").textContent = "Start guessing!";
    document.getElementById("attempts").textContent = "Attempts: 0";
}
