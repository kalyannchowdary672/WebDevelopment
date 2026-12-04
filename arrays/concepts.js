//                                                 push pop functions in javaScript
let cards = [23 , 45]
cards.push(25)

let message = [
    "How are you ?",
    "nice to meet you",
    "you're welcome"
]

let newMessage = "same here"

message.push(newMessage)
message.pop(newMessage)
// console.log(message)


//                                                     Generate random numbers

let randomNumber = Math.random() * 6

// console.log(randomNumber)

let floored = Math.floor(Math.random() * 6) + 1

// console.log(floored)

function rollDice(){
    let randomNUmber = Math.floor(Math.random() * 6) + 1
    return randomNUmber
}

console.log(rollDice())
