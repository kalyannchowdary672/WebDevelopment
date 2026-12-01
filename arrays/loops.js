let cards = [6, 7, 8]
for(i = 0; i < cards.length; i++){
    //console.log(cards[i])
}

let sentence = [ "hello" , "my" , "is" , "kalyan"]
let greetingEl = document.getElementById("greeting-el")

for(i = 0; i < sentence.length; i++) {
    greetingEl.textContent  += sentence[i] + " "
}
