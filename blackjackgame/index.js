
let cards = [ ]
let sum = 0
let Hasblackjack = false
let isAlive = false
let message = ""
let msgEl = document.getElementById("msg-el")
let sumEl = document.querySelector("#sum-el")
let cardsEl = document.querySelector("#cards-el")

function randomCard(){
 
  let randomNumber = Math.floor(Math.random() * 13) + 1
  if(randomNumber >  10){
    return 10
  }
  else if(randomNumber === 1){
    return 11
  }else{
    return randomNumber
  }
}

function startGame(){
  isAlive = true
  let firstCard = randomCard() 
  let secondCard = randomCard()
  cards = [firstCard,secondCard]
  sum = firstCard + secondCard
  renderGame()
}

function renderGame() {
    sumEl.textContent = "sum:" + sum
    cardsEl.textContent = "cards: "
    for( let i = 0; i < cards.length; i++){
      cardsEl.textContent += cards[i] + " "
    }
  if (sum < 21) {
    message = "Do you want to draw a new card ? "
  } else if (sum === 21) {
    message = "you win the game "
    Hasblackjack = true
  } else {
    message = "you lost the game "
    isAlive = false
  }
  msgEl.textContent = message

}

function newCard(){
    let card = randomCard()
    sum += card
    cards.push(card)
    console.log(cards)
    renderGame()
}

