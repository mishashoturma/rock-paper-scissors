const rock = "Rock";
const paper = "Paper";
const scissors = "Scissors";

let humanScore = 0
let computerScore = 0


function getComputerChoice() {
    const value = Math.floor(Math.random() * 3);
    if ( value === 0 ) {
        return rock;
    } else if ( value === 1 ) {
        return paper;
    } else {
        return scissors;
    }
}

function getHumanChoice() {
    const choice = prompt("Write your choice").toLowerCase()
    if (choice === "paper") {
        return paper;
    } else if (choice === 'rock') {
        return rock;
    } else {
        return scissors;
    }
}

function playRound(humanChoice, computerChoiсe) {
    if (humanChoice === computerChoiсe) {
        console.log("It's a tie!");

    } else if (
        (humanChoice === "Rock" && computerChoiсe === "Scissors") ||
        (humanChoice === "Paper" && computerChoiсe === "Rock") ||
        (humanChoice === "Scissors" && computerChoiсe === "Paper")
    ) {
        humanScore += 1;

        const verb = humanChoice === "Scissors" ? "beat" : "beats";
        console.log(`You win! ${humanChoice} ${verb} ${computerChoiсe}.`);

    } else {
        computerScore += 1;

        const verb = computerChoiсe === "Scissors" ? "beat" : "beats";
        console.log(`You lose! ${computerChoiсe} ${verb} ${humanChoice}.`);
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);