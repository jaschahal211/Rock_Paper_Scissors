let userscore = 0;
let compscore = 0;

let msg = document.querySelector("#msg");
let user_score = document.querySelector("#user-score");
let com_score = document.querySelector("#comp-score");

const choices = document.querySelectorAll(".choice");

// Function to generate computer choice
const genComputerChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
};

// Main game logic
const competition = (userchoice) => {
    console.log("User choice =", userchoice);
    const compchoice = genComputerChoice();
    console.log("Computer choice =", compchoice);

    if (userchoice === compchoice) {
        msg.innerText = "Game was Draw. Play again!";
        msg.style.backgroundColor = "#081b31";
        return;
    }

    let userwin = true;
    if (userchoice === "rock") {
        userwin = compchoice === "paper" ? false : true;
    } else if (userchoice === "paper") {
        userwin = compchoice === "scissors" ? false : true;
    } else if (userchoice === "scissors") {
        userwin = compchoice === "rock" ? false : true;
    }

    showWinner(userwin, userchoice, compchoice);
};

// Function to show winner and update scores
const showWinner = (userwin, userchoice, compchoice) => {
    if (userwin) {
        userscore++;
        user_score.innerText = userscore;
        msg.innerText = `You Win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compscore++;
        com_score.innerText = compscore;
        msg.innerText = `You Lost! ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor = "red";
    }
};

// Add event listeners to all choices
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        competition(userchoice);
    });
});
