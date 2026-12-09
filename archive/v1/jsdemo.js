// RANDOM NUMBER

const randomBtn = document.getElementById("randomBtn");
const randomResult = document.getElementById("randomResult");
randomBtn.addEventListener("click", generateNumber);
function generateNumber() {
    let number = Math.ceil(Math.random() * 100);
    randomResult.textContent = "Random Number: " + number;
}



// GUESS NUMBER

const guessBtn = document.getElementById("guessBtn");
const guessInput = document.getElementById("guessInput");
const guessResult = document.getElementById("guessResult");
let secretNumber = Math.ceil(Math.random() * 10);


guessBtn.addEventListener("click", checkGuess);

function checkGuess() {
    let userGuess = guessInput.value;
    if (userGuess == secretNumber) {
        guessResult.textContent = "Correct!";
    } else {
        guessResult.textContent = "Wrong guess";
    }
}



// MOVE BOX

const moveBtn = document.getElementById("moveBtn");
const box = document.getElementById("box");
let position = 0;
moveBtn.addEventListener("click", moveBox);
function moveBox() {
    position = position + 50;
    box.style.left = position + "px";
}



// EXTERNAL API

const adviceBtn = document.getElementById("adviceBtn");
const adviceText = document.getElementById("adviceText");

adviceBtn.addEventListener("click", getAdvice);
function getAdvice() {
    fetch("https://api.adviceslip.com/advice")
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            adviceText.textContent = data.slip.advice;
        });

}