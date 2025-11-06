let randomNumber= String(Math.random()*100+1).charCodeAt(2)
console.log(randomNumber);

const submit= document.querySelector('#subt')
const userInput= document.querySelector('#guessField')
const guessSlot= document.querySelector('.guesses')
const remaining = document.querySelector('.lastResult')
const lowOrHi= document.querySelector('.lowOrHi')
const startOver=document.querySelector('.resultParas')

const p=document.createElement('p')

let prevGuess=[]
let numGuess=1

let playGame=true
if (playGame) {
 submit.addEventListener('click', function (e) {
    e.preventDefault()
   const guess =userInput.value
   validateGuess(guess)
 })
}

function validateGuess (guess) {
     if(isNaN(guess)){
        alert('please enter a valid number')
     }else if (guess<0) {
        alert('please enter a number greater than 0')
     }else if(guess>100){
        alert('enter a number smaller than 100')
     }else{
        prevGuess.push(guess)
        if (numGuess===11) {
            displayGuess(guess)
            displayMessage(`Game Over. Random number was ${randomNumber}`)
            endGame()
        }else{
            displayGuess(guess)
            checkGuess(guess)
        }
     }
}

function checkGuess(guess) {
    if(guess==randomNumber){
    alert('you guessed it right')
    endGame()
  }else if (guess>randomNumber) {
    displayMessage('kalpna murkh 🤡')
  }else if (guess<randomNumber) {
    displayMessage('kalpna ulu hai 🤡')
  }
}

function displayGuess(guess) {
   userInput.value= ""
   guessSlot.innerHTML += `${guess} , `
   numGuess++
   remaining.innerHTML=`${12-numGuess}`
}
function displayMessage(massage) {
    lowOrHi.innerHTML=`<h2>${massage}</h2>`
}

function endGame() {
    userInput.value= ""
    userInput.setAttribute('disabled' ,'')
    p.classList.add('button')
    p.innerHTML=`<h2 id="newGame">Start a new game</h2>`
    startOver.appendChild(p)
    playGame=false
    newGame()

}

function newGame() {
    const newGameButton=document.querySelector('#newGame')
    newGameButton.addEventListener('click',function (e) {
     randomNumber= String(Math.random()*100+1).charCodeAt(2)
     prevGuess
     numGuess=1
     guessSlot.innerHTML=''
     remaining.innerHTML=`${12-numGuess}`
     userInput.removeAttribute('disabled')
     startOver.removeChild(p)
     playGame=true
    })
}



