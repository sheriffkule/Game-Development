// Variable bank
let moveSpeed = 3; // Changing moving speed of bird
let gravity = 0.5; // Changing gravity
let pipeGap = 40; // Change gap between pipes
let bird = document.querySelector('.bird');
let img = document.getElementById('bird-1');
let birdDy;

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
  if (gameState === 'Play') fly();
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
  }
}

function play() {
  birdDy = 0;
  birdProps = bird.getBoundingClientRect();

  function move() {
    if (gameState !== 'Play') return;

    let pipeSprite = document.querySelectorAll('.pipe_sprite');
    pipeSprite.forEach((element) => {
      let pipeSpriteProps = element.getBoundingClientRect();
      birdProps = bird.getBoundingClientRect();

      if (pipeSpriteProps.right <= background.left) {
        element.remove();
      } else {
        if (
          birdProps.left < pipeSpriteProps.left + pipeSpriteProps.width &&
          birdProps.left + birdProps.width > pipeSpriteProps.left &&
          birdProps.top < pipeSpriteProps.top + pipeSpriteProps.height &&
          birdProps.top + birdProps.height > pipeSpriteProps.top
        ) {
          endGame();
          return;
        } else {
          if (
            pipeSpriteProps.right < birdProps.left &&
            pipeSpriteProps.right + moveSpeed >= birdProps.left &&
            element.increaseScore === '1'
          ) {
            const currentScore = Number.parseInt(scoreVal.innerHTML, 10);
            scoreVal.innerHTML = String(Number.isNaN(currentScore) ? 10 : currentScore + 10);
            element.increaseScore = '';
          }
          element.style.left = pipeSpriteProps.left - moveSpeed + 'px';
        }
      }
    });
    requestAnimationFrame(move);
  }
  requestAnimationFrame(move);

  function applyGravity() {
    if (gameState !== 'Play') return;
    birdDy += gravity;

    if (birdProps.top <= 0 || birdProps.bottom >= background.bottom) {
      endGame();
      return;
    }

    bird.style.top = birdProps.top + birdDy + 'px';
    birdProps = bird.getBoundingClientRect();
    requestAnimationFrame(applyGravity);
  }
  requestAnimationFrame(applyGravity);

  let pipeSeparation = 0;

  function createPipe() {
    if (gameState !== 'Play') return;

    if (pipeSeparation >= 110) {
      pipeSeparation = 0;

      let pipePos = Math.floor(Math.random() * 43) + 8; // Change pipe position
      let pipeSpriteInv = document.createElement('div');
      pipeSpriteInv.className = 'pipe_sprite';
      pipeSpriteInv.style.top = pipePos - 70 + 'vh';
      pipeSpriteInv.style.left = '100vw';

      document.body.appendChild(pipeSpriteInv);
      let pipeSprite = document.createElement('div');
      pipeSprite.className = 'pipe_sprite';
      pipeSprite.style.top = pipePos + pipeGap + 'vh';
      pipeSprite.style.left = '100vw';
      pipeSpriteInv.increaseScore = '1';

      document.body.appendChild(pipeSprite);
    }
    pipeSeparation++;
    requestAnimationFrame(createPipe);
  }
  requestAnimationFrame(createPipe);
}

function endGame() {
  gameState = 'End';
  message.innerHTML = `Game Over<br>Your Score is: ${scoreVal.textContent}<br>Press Any Key to Restart.`;

  message.classList.add('messageStyle');
  img.style.display = 'none';
}

function resetGame() {
  document.querySelectorAll('.pipe_sprite').forEach((e) => e.remove());
  bird.style.top = '40vh';
  bird.style.left = '10vw';
  birdDy = 0;
  birdProps = bird.getBoundingClientRect();
  img.style.display = 'none';
  gameState = 'Start';
}

document.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) {
    e.preventDefault();
  }
  if (gameState === 'Start' || gameState === 'End') {
    resetGame();
    startGame();
  }
  if (gameState === 'Play') flyHandler(e);
});

document.addEventListener('mousedown', (e) => {
  if (e.button === 0) {
    if (gameState === 'Start' || gameState === 'End') {
      resetGame();
      startGame();
    }
    if (gameState === 'Play') flyHandler(e);
  }
});

document.addEventListener('touchstart', (e) => {
  e.preventDefault();
  if (gameState === 'Start' || gameState === 'End') {
    resetGame();
    startGame();
  }

  if (gameState === 'Play') flyHandler(e);
});

let lastTouchEnd = 0;
document.addEventListener(
  'touchend',
  (e) => {
    const now = new Date().getTime();
    if (now - lastTouchEnd <= 300) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  },
  false,
);

function adjustPipeGap() {
  if (window.innerWidth <= 600) {
    pipeGap = 8; // Smaller gap for mobile
  } else {
    pipeGap = 40; // Original gap for desktop
  }
}

window.addEventListener('load', adjustPipeGap);
window.addEventListener('resize', adjustPipeGap);
