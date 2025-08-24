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

const results = document.querySelector('#results');
const score = document.createElement('p');

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if ((humanChoice === 'paper' && computerChoice === 'rock') ||
        (humanChoice === 'scissors' && computerChoice === 'paper') ||
        (humanChoice === 'rock' && computerChoice === 'scissors')) {
        humanScore++;
        results.textContent = `You won this round! ${humanChoice} beats ${computerChoice}.`;
    } else if (humanChoice === computerChoice) {
        results.textContent = `This round is a draw! You both picked ${humanChoice}.`;
    } else {
        computerScore++;
        results.textContent = `You lost this round! ${computerChoice} beats ${humanChoice}.`;
    }
}

let rounds = 0;

const btns = document.querySelectorAll('button');
btns.forEach(btn => {
    btn.addEventListener('click', () => {
        if (rounds < 5) {
            playRound(btn.value, getComputerChoice());
            score.textContent = `Current score is: You: ${humanScore} | Computer: ${computerScore}. You played ${rounds} rounds.`;
            results.appendChild(score);
            rounds++; 
        } else {
            score.textContent = `Game over! Final score is: You: ${humanScore} | Computer: ${computerScore}.`;
            if (humanScore > computerScore) {
                results.textContent = `You won the game! You were ahead of computer by ${humanScore - computerScore} rounds.`
            } else if (humanScore === computerScore) {
                results.textContent = 'This game is a draw! your score is even.'
            } else {
                results.textContent = `You lost the game! You were behind the computer by ${computerScore - humanScore} rounds.`
            }
            results.appendChild(score);
        }
    })
})