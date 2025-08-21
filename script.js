'use strict';
/*
document.querySelector('.message') this will select the element (class='message')
.textContent will provide the text content
console.log(document.querySelector('.message').textContent);
document.querySelector('.message').textContent = '🎉 Correct Number!';
document.querySelector('.number').textContent = 13;//the secret number
document.querySelector('.score').textContent = 10;
console.log(document.querySelector('.guess').value = 3);
*/
function setMessage(message) {
  document.querySelector('.message').textContent = message;
}
let score = 20;
let secretNumber = Math.trunc(Math.random() * 20) + 1;
let highscore = 0;
document.querySelector('.highscore').textContent = highscore;
document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  if (!guess)
    // this is when there is no guess its going to be empty= undefined = falsy value, and since our range of numbers is 1-20 0 wont be a big problem
    setMessage('Enter a number!');
  else if (score < 1) setMessage('You lost!');
  else if (guess === secretNumber) {
    setMessage('Correct guess!');
    document.querySelector('.score').textContent = score;
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';
    document.querySelector('.number').textContent = secretNumber;
    if (highscore < score) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
  } else if (guess !== secretNumber) {
    setMessage(guess > secretNumber ? 'Too high' : 'Too low');
    score--;
    document.querySelector('.score').textContent = score;
  }
});
document.querySelector('.again').addEventListener('click', function () {
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('body').style.backgroundColor = '#222';
  score = 20;
  document.querySelector('.score').textContent = score;
  document.querySelector('.number').textContent = '?';
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  setMessage('Start guessing...');
  document.querySelector('.guess').value = '';
});
