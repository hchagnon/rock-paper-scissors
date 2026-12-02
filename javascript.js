let humanScore = 0;
let computerScore = 0;

let humanSelection = 0;
let computerSelection = 0;

let rockBtn = document.querySelector("#rock");
let paperBtn = document.querySelector("#paper");
let scissorsBtn = document.querySelector("#scissors");
let results = document.querySelector("#results");
let para = document.createElement("p");


rockBtn.addEventListener("click", (e) => {
    humanSelection = 0;
    playRound(humanSelection);
});
paperBtn.addEventListener("click", (e) => {
    humanSelection = 1;
    playRound(humanSelection);
});
scissorsBtn.addEventListener("click", (e) => {
    humanSelection = 2;
    playRound(humanSelection);
});

function playGame() {
    if (humanScore == computerScore) {
        para.textContent = "It's a tie! You both scored " + humanScore + " point(s)!";
    } else if (humanScore > computerScore) {
        para.textContent = "You beat the computer " + humanScore + " to " + computerScore + "!";
    } else {
        para.textContent = "Computer wins " + computerScore + " to " + humanScore + "! Better luck next time.";
    }
}

function playRound(humanChoice) {
    let computerChoice = getComputerChoice();
    // array to hold text values for updating the user
    const rps = ["Rock", "Paper", "Scissors"];

    if (humanChoice == computerChoice) {
        para.textContent = "Tie! No points awarded this round. Human Score: " + humanScore + " Computer Score: " + computerScore;
    } else if ((humanChoice == 0 && computerChoice == 2) ||
        (humanChoice == 1 && computerChoice == 0) ||
        (humanChoice == 2 && computerChoice == 1)) {
        humanScore++;
        para.textContent = "Human wins this round! " + rps[humanChoice] + " beats " + rps[computerChoice] + "! Human Score: " + humanScore + " Computer Score: " + computerScore;
    } else {
        computerScore++;
        para.textContent = "Computer wins this round! " + rps[computerChoice] + " beats " + rps[humanChoice] + "! Human Score: " + humanScore + " Computer Score: " + computerScore;
    }
    results.appendChild(para);

    if (humanScore == 5) {
        para.textContent = "You Win!";
        humanScore = 0;
        computerScore = 0;
        results.appendChild(para);
    } else if (computerScore == 5) {
        para.textContent = "Computer Wins!";
        humanScore = 0;
        computerScore = 0;
        results.appendChild(para);
    }
}

function getComputerChoice() {
    let computerChoice = Math.floor(Math.random() * 10) % 3;
    return computerChoice;
}