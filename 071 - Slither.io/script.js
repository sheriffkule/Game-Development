let canvas = document.getElementById('canvasSnake');
let ctxSnake = document.getElementById('canvasSnake').getContext('2d');
let ctxFood = document.getElementById('canvasFood').getContext('2d');
let ctxHex = document.getElementById('canvasHex').getContext('2d');
let ut = new Util();
let mouseDown = false;
let cursor = new Point(0, 0);
let game = new Game(ctxSnake, ctxFood, ctxHex);

canvas.onmousemove = function (e) {
  if (mouseDown) {
    cursor = ut.getMousePos(canvas, e);
    let ang = ut.getAngle(game, snakes[0].arr[0], cursor);
    game.snakes[0].changeAngle(ang);
  }
};

canvas.onmousedown = function () {
  mouseDown = true;
};

canvas.onmouseup = function () {
  mouseDown = false;
};

function start() {
  game.init();
  update();
}

let updateId;
let previousDelta = 0;
let fpsLimit = 20;

function update(currentDelta) {
  updateId = requestAnimationFrame(update);
  let delta = currentDelta - previousDelta;
  if (fpsLimit && delta < 1000 / fpsLimit) return;
  previousDelta = currentDelta;

  // Clear all
  ctxFood.clearRect(0, 0, game.screenSize.x, game.screenSize.y);
  ctxSnake.clearRect(0, 0, game.screenSize.x, game.screenSize.y);
  ctxHex.clearRect(0, 0, game.screenSize.x, game.screenSize.y);

  // Draw all
  game.draw();
}

start();
