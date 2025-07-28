function getComputerChoice() {
    let num = Math.floor(Math.random() * 3 + 1);
    if (num === 1) {
        return 'rock';
    } else if (num === 2) {
        return 'paper';
    } else {
        return 'scissors';
    };
}

function getHumanChoice() {
    return prompt('Enter your choice');
}

function playGame() {

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if ((humanChoice === 'paper' && computerChoice === 'rock') ||
        (humanChoice === 'scissors' && computerChoice === 'paper') ||
        (humanChoice === 'rock' && computerChoice === 'scissors')) {
        humanScore++;
        console.log(`You won this round! ${humanChoice} beats ${computerChoice}.`)
    } else if (humanChoice === computerChoice) {
        console.log(`This round is a draw! You both picked ${humanChoice}.`)
    } else {
        computerScore++;
        console.log(`You lost this round! ${computerChoice} beats ${humanChoice}.`)
    }
}

function displayRound() {
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
playRound(humanSelection, computerSelection);
console.log(`Current score is: ${humanScore} | ${computerScore}`);
}

displayRound();
displayRound();
displayRound();
displayRound();
displayRound();

if (humanScore > computerScore) {
    console.log(`You won the game! You were ahead of computer by ${humanScore - computerScore} rounds.`);
} else if (humanScore === computerScore) {
    console.log('This game is a draw! your score is even.')
} else {
    console.log(`You lost the game! You were behind the computer by ${computerScore - humanScore} rounds.`)
}

}

playGame();