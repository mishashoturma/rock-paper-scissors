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

console.log(getComputerChoice())

function getHumanChoice() {
    const choice = prompt("Write your choice").toLowerCase()
    if (choice === "paper") {
        return paper;
    } else if (choice === 'rock') {
        return rock;
    } else {
        return scissors
    }
}

console.log(getHumanChoice())
