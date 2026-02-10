let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.choice');
const msg = document.querySelector(".msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ['rock', 'paper', 'scissors'];
    const ranIdx = Math.floor (Math.random () * 3);
    return options[ranIdx];
};

const drawGame = () => {
    msg.innerText = "It's a draw. Play Again!";
    msg.style.backgroundColor = "#081b31";
};

const showWinnner = (userWin, userChoice, compChoice) => { 
    if (userWin) { 
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You are the winner! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "#0f7b0f";
    } else { 
        computerScore++;
        compScorePara.innerText = computerScore;
        msg.innerText = `Computer is the winner! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "#7b0f0f";
    }
}

const playGame = (userChoice) => {
    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") { 
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinnner(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});