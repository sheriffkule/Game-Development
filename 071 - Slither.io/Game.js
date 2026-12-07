class Game {
  constructor(ctxSnake, ctxFood, ctxHex) {
    this.ctxSnake = ctxSnake;
    this.ctxFood = ctxFood;
    this.ctxHex = ctxHex;
    this.worldSize = new Point(4000, 2000);
    this.screenSize = new Point(800, 400);
    this.world = new Point(-1200, -600);
    this.snakes = [];
    this.food = [];
    this.foods = this.food;
    this.bricks = [];
  }

  init() {
    for (let snake of this.snakes) {
      if (snake.timer) clearInterval(snake.timer);
    }

    this.snakes = [];
    this.food = [];
    this.foods = this.food;
    this.bricks = [];
    this.world = new Point(-1200, -600);

    this.snake = new Snake(this.ctxSnake, 'Gicule', 0);
    this.snakes.push(this.snake);
    for (let i = 0; i < 10; i++) {
      this.addSnake(ut.randomName(), 100);
    }
    this.generateFoods(1000);
    this.generateBricks();
  }

  draw() {
    if (!this.snake || this.snake.state !== 0) return;

    // Draw world
    this.drawWorld();

    // Draw bricks
    this.drawBricks();

    // Move yourself
    this.snake.move();
    if (this.snake.state !== 0) return;

    // Move other snakes
    for (let i = 1; i < this.snakes.length; i++) {
      if (this.snakes[i].state === 0) this.snakes[i].move(this.snakes[0]);
    }

    // Draw food
    for (let i = 0; i < this.food.length; i++) {
      this.food[i].draw(this.snakes[0]);
    }

    // Draw score
    this.drawScore();

    // Draw map
    this.drawMap();
  }

  drawWorld() {
    this.ctxHex.fillStyle = 'white';
    this.ctxHex.fillRect(this.world.x - 2, this.world.y - 2, this.worldSize.x + 4, this.worldSize.y + 4);

    this.ctxHex.fillStyle = '#17202a';
    this.ctxHex.fillRect(this.world.x, this.world.y, this.worldSize.x, this.worldSize.y);

    this.world.x -= this.snakes[0].velocity.x;
    this.world.y -= this.snakes[0].velocity.y;
  }

  drawScore() {
    let start = new Point(20, 20);
    for (let i = 0; i < this.snakes.length; i++) {
      this.ctxSnake.fillStyle = this.snakes[i].mainColor;
      this.ctxSnake.font = 'bold 16px Arial';
      this.ctxSnake.fillText(this.snakes[i].name + ':' + this.snakes[i].score, start.x - 5, start.y + i * 15);
    }
  }

  drawMap() {
    this.ctxSnake.globalAlpha = 0.5;

    let mapSize = new Point(100, 50);
    let start = new Point(20, this.screenSize.y - mapSize.y - 10);
    this.ctxSnake.fillStyle = 'white';
    this.ctxSnake.fillRect(start.x, start.y, mapSize.x, mapSize.y);
    this.ctxSnake.fill();

    this.ctxSnake.globalAlpha = 1;

    // Draw all player in map
    for (let i = 0; i < this.snakes.length; i++) {
      let playerInMap = new Point(
        start.x + (mapSize.x / this.worldSize.x) * (this.snakes[i].pos.x - this.world.x),
        start.y + (mapSize.y / this.worldSize.y) * (this.snakes[i].pos.y - this.world.y),
      );

      this.ctxSnake.fillStyle = this.snakes[i].mainColor;
      this.ctxSnake.beginPath();
      this.ctxSnake.arc(playerInMap.x, playerInMap.y, 2, 0, Math.PI * 2);
      this.ctxSnake.fill();
    }
  }

  drawBricks() {
    let size = 50;
    for (let i = 0; i < this.bricks.length; i++) {
      ut.drawHexagon(this.ctxHex, 22, this.bricks[i].x + size / 2, this.bricks[i].y + size / 2);
      this.bricks[i].x -= this.snakes[0].velocity.x;
      this.bricks[i].y -= this.snakes[0].velocity.y;

      this.ctxHex.fillStyle = '#2c3e50';
      this.ctxHex.fillRect(this.bricks[i].x + 5, this.bricks[i].y + 5, 40, 40);

      // left
      if (this.bricks[i].x + size < 0) this.bricks[i].x = this.screenSize.x;
      // right
      else if (this.bricks[i].x > this.screenSize.x) this.bricks[i].x = -size;
      // up
      else if (this.bricks[i].y + size < 0) this.bricks[i].y = this.screenSize.y;
      // down
      else if (this.bricks[i].y > this.screenSize.y) this.bricks[i].y = -size;
    }
  }

  addSnake(name, id) {
    this.snakes.push(new SnakeAi(this.ctxSnake, name, id));
  }

  generateFoods(n) {
    for (let i = 0; i < n; i++) {
      this.food.push(
        new Food(
          this.ctxFood,
          ut.random(this.world.x + 50, this.world.x + this.worldSize.x - 50),
          ut.random(this.world.y + 50, this.world.y + this.worldSize.y - 50),
        ),
      );
    }
  }

  generateBricks() {
    let size = 50;
    let inRows = this.screenSize.x / size + 2;
    let inCols = this.screenSize.y / size + 2;
    let start = new Point(-size, -size);
    for (let i = 0; i < inRows; i++) {
      for (let j = 0; j < inCols; j++) {
        let point = new Point(start.x + i * size, start.y + j * size);
        this.bricks.push(point);
      }
    }
  }
}
