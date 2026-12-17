const rock = "Rock";
const paper = "Paper";
const scissors = "Scissors";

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
    if (choice === paper.toLowerCase()) {
        return paper;
    } else if (choice === rock.toLowerCase()) {
        return rock;
    } else {
        return scissors;
    }
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log("It's a tie!");

        } else if (
            (humanChoice === rock && computerChoice === scissors) ||
            (humanChoice === paper && computerChoice === rock) ||
            (humanChoice === scissors && computerChoice === paper)
        ) {
            humanScore += 1;

            const verb = humanChoice === scissors ? "beat" : "beats";
            console.log(`You win! ${humanChoice} ${verb} ${computerChoice}.`);

        } else {
            computerScore += 1;

            const verb = computerChoice === scissors ? "beat" : "beats";
            console.log(`You lose! ${computerChoice} ${verb} ${humanChoice}.`);
        }
    }

    for ( let i = 0; i < 5; i++) {
        playRound(getHumanChoice(), getComputerChoice());
    }

    if (humanScore === computerScore) {
        console.log("It's a tie!");
    } else if (humanScore > computerScore) {
        console.log("Congrats! You win.");
    } else {
        console.log("Sorry! You lose.");
    }
}

playGame();