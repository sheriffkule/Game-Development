let canvas = document.getElementById('canvasSnake');
let ctxSnake = canvas.getContext('2d');
let ctxFood = document.getElementById('canvasFood').getContext('2d');
let ctxHex = document.getElementById('canvasHex').getContext('2d');
let ut = new Util();
let mouseDown = false;
let cursor = new Point(0, 0);
let game = new Game(ctxSnake, ctxFood, ctxHex);
let gameOverScreen = document.getElementById('game-over');
let finalScore = document.getElementById('final-score');
let restartButton = document.getElementById('restart-button');

canvas.onmousemove = function (e) {
  cursor = ut.getMousePos(canvas, e);
  if (mouseDown && game.snake && game.snake.state === 0) {
    let ang = ut.getAngle(game.snake.arr[0], cursor);
    game.snake.changeAngle(ang);
  }
};

canvas.onmousedown = function () {
  mouseDown = true;
};

canvas.onmouseup = function () {
  mouseDown = false;
};

document.addEventListener('keydown', function (e) {
  const directions = {
    ArrowUp: -Math.PI / 2,
    ArrowRight: 0,
    ArrowDown: Math.PI / 2,
    ArrowLeft: Math.PI,
  };

  if (!Object.prototype.hasOwnProperty.call(directions, e.key)) return;
  e.preventDefault();

  if (game.snake && game.snake.state === 0) {
    game.snake.changeAngle(directions[e.key]);
  }
});

restartButton.addEventListener('click', function () {
  game.init();
  mouseDown = false;
  gameOverScreen.hidden = true;
});

function start() {
  game.init();
  update();
}

let updateId;
let previousDelta = 0;
let fpsLimit = 20;

function update(currentDelta) {
  updateId = requestAnimationFrame(update);
  if (typeof currentDelta !== 'number') currentDelta = previousDelta;
  let delta = currentDelta - previousDelta;
  if (fpsLimit && delta < 1000 / fpsLimit) return;
  previousDelta = currentDelta;

  // Clear all
  ctxFood.clearRect(0, 0, game.screenSize.x, game.screenSize.y);
  ctxSnake.clearRect(0, 0, game.screenSize.x, game.screenSize.y);
  ctxHex.clearRect(0, 0, game.screenSize.x, game.screenSize.y);

  // Draw all
  game.draw();

  if (game.snake && game.snake.state !== 0 && gameOverScreen.hidden) {
    finalScore.textContent = game.snake.score;
    gameOverScreen.hidden = false;
  }
}

start();
