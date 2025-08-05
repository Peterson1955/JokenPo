const result = document.querySelector('.result')
const humanScore = document.querySelector('#human-score')
const machineScore = document.querySelector('#machine-score')


let humanScoreNumber = 0
let machineScoreNumber = 0

const playHuman = (humanChoice) => {
    console.log(humanChoice)

    playTheGame(humanChoice, playMachine())

}

const playMachine = ( ) => {
    const choices = ['rock', 'paper', 'scissors']
    const radomNumber = Math.floor(Math.random() * 3)
    
    return choices[radomNumber]
}

const playTheGame = (human, machine) => {
    
    console.log('Humano:' + human + 'Maquina:' + machine)

    if(human === machine) {
        result.innerHTML = 'Deu Empate'

    } else if (
     (human === 'rock' && machine === 'scissors' )||
     (human === 'scissors' && machine === 'paper') ||
     (human === 'paper' && machine === 'rock')
    ){
        humanScoreNumber++
        humanScore.innerHTML = humanScoreNumber
        result.innerHTML = 'Você Ganhou'

    } else {
        
        machineScoreNumber++
        machineScore.innerHTML = machineScoreNumber
        result.innerHTML = 'Voce Perdeu para Máquina !'
    }
}

