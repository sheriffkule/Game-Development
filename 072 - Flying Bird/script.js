// Variable bank
let moveSpeed = 3; // Changing moving speed of bird
let gravity = 0.5; // Changing gravity
let bird = document.querySelector('bird');
let img = document.getElementById('bird-1');

// Getting bird element properties
let birdProps = bird.getBoundingClientRect();
let background = document.querySelector('.background').getBoundingClientRect();
let scoreVal = document.querySelector('.score_val');
let message = document.querySelector('.message');
let scoreTitle = document.querySelector('.score_title');

// Start Screen
let gameState = 'Start';
img.style.display = 'none';
message.classList.add('messageStyle');

function fly() {
  img.src = 'Bird.png';
  birdDy = -7.6;
}

function flyHandler(e) {
  if (gameState !== 'Play') fly();
}

function startGame() {
  if (gameState !== 'Play') {
    document.querySelectorAll('.pipe_sprite').forEach((e) => {
      e.remove();
    });
    img.style.display = 'block';
    bird.style.top = '40vh';
    bird.style.left = '10vw';
    gameState = 'Play';
    message.innerHTML = '';
    scoreTitle.innerHTML = 'Score : ';
    scoreVal.innerHTML = '0';
    message.classList.remove('messageStyle');
    play();
    createPipe();
  }
}
