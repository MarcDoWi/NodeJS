    // 1. The human can input a value between rock, paper or scissors.
    // 2. The computer will choose randomly between rock, paper or scissors.
    // 3. According on human and computer choices, one of them will win or they will draw.
    // 4. A message with the result of the match will appear on the console.

    function getComputerChoice() {
        return Math.floor(Math.random() * 3)
    }

    function isUserWinner(userChoice, computerChoiceAsString) {
        if (userChoice === "rock") {
            if (computerChoiceAsString === "paper") {
                return false
            } else {
                return true
            }
        } else if (userChoice === "paper") {
            if (computerChoiceAsString === "rock") {
                return true
            } else {
                return false
            }
        } else {
            if (computerChoiceAsString === "rock") {
                return false
            } else {
                return true
            }
        }
    }

    let userChoice
    do {
        userChoice = prompt('Input a value between "rock", "paper" or "scissors"')
    } while (userChoice !== "rock" && userChoice !=="paper" && userChoice !== "scissors")

    const numericComputerChoice = getComputerChoice()
    let computerChoiceAsString
    if (numericComputerChoice === 0) {
        computerChoiceAsString = "rock"
    } else if (numericComputerChoice === 1) {
        computerChoiceAsString = "paper"
    } else if (numericComputerChoice === 2){
        computerChoiceAsString = "scissors"
    } else {
        computerChoiceAsString = "error"
        alert(`${numericComputerChoice} is not a valid number`)
    }

    // Definiremos un valor para cada posible resultado de getComputerChoice
    if (userChoice === computerChoiceAsString) {
        console.log(`User chose ${userChoice} and Computer chose ${computerChoiceAsString} its a draw!`)
    } else {
        if (isUserWinner(userChoice, computerChoiceAsString)){
            console.log(`User Won! user chose ${userChoice} and computer chose ${computerChoiceAsString}`)
        } else {
            console.log(`User Lost! user chose ${userChoice} and computer chose ${computerChoiceAsString}`)
        }
    }
    