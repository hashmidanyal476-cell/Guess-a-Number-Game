const userInput = document.querySelector(".choice input");
let userBox = document.querySelector(".user-box");
let compBox = document.querySelector(".comp-box");
let msg = document.querySelector("#msg");
let btn = document.querySelector("#btn");
let btn2 = document.querySelector("#btn2");


const resetGame = () => {
    userBox.innerText = "";
    compBox.innerText = "";
    userInput.value = "";
    msg.innerText = "Who Will Win!";
}

const playGame = () => {
    let userChoice = Number(userInput.value);
    let compChoice = Math.floor(Math.random() * 10);

    userBox.innerText = userChoice;
    compBox.innerText = compChoice;

    if (userChoice === compChoice) {
        youWon();
    } else {
        compWin();
    }
};

const youWon = () => {
    msg.innerText = "User Won";
};

const compWin = () => {
    msg.innerText = `computer Won! comp choose was ${compBox.innerText}`;
}

btn.addEventListener("click", () => {
    playGame();
});

btn2.addEventListener("click", () => {
    resetGame();
});