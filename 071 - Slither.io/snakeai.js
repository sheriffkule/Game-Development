class SnakeAi extends Snake {
  constructor(ctx, name, id) {
    super(ctx, name, id);

    this.force = 2;
    this.pos = new Point(ut.random(-6000, 1800), ut.random(-300, 900));
    // this.pos = new Point(ut.random(0, 800), ut.random(0, 400));
    this.length = ut.random(10, 50);

    this.arr = [];
    this.arr.push(new Point(this.pos.x, this.pos.y));
    for (let i = 1; i < this.length; i++) {
      this.arr.push(new Point(this.arr[i - 1].x, this.arr[i - 1].y));
    }

    this.initAiMovement();
  }

  initAiMovement() {
    let self = this;
    let count = 0;
    let units = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
    let unit = 0.5;
    this.timer = setInterval(function () {
      if (count > 20) {
        self.angle += 0;
        unit = units[ut.random(0, units.length - 1)];
      } else if (count > 10) {
        self.angle += unit;
      } else if (count > 0) {
        self.angle -= unit;
      }

      count++;
      count %= 30;
    }, 100);
  }

  move(player) {
    this.velocity.x = this.force * Math.cos(this.angle);
    this.velocity.y = this.force * Math.sin(this.angle);
    for (let i = this.length - 1; i > 0; i--) {
      this.arr[i].x = this.arr[i - 1].x - player.velocity.x;
      this.arr[i].y = this.arr[i - 1].y - player.velocity.y;

      this.drawBody(this.arr[i].x, this.arr[i].y, i);
    }

    // Move head
    this.arr[0].x += this.velocity.x;
    this.arr[0].y += this.velocity.y;

    this.pos.x += this.velocity.x;
    this.pos.y += this.velocity.y;

    // Relative motion with player
    this.arr[0].x -= player.velocity.x;
    this.arr[0].y -= player.velocity.y;

    if (this.headType == 0) this.drawHeadOneEye();
    else if (this.headType == 1) this.drawHeadTwoEye();
    else if (this.headType == 2) this.drawHeadTwoEyeBranch();

    this.ctx.beginPath();
    this.ctx.globalAlpha = 0.5;
    this.ctx.fillStyle = 'white';
    if (this.isDanger) this.ctx.fillStyle = 'red';
    this.ctx.arc(this.pos.x, this.pos.y, this.shield, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.globalAlpha = 1;

    super.checkCollisionFood();
    this.checkCollisionSnake();
    this.checkBoundary();
  }

  checkBoundary() {
    // left
    if (this.arr[0].x < game.world.x) this.arr[0].x = game.world.x + game.worldSize.x;
    // right
    else if (this.arr[0].x > game.world.x + game.worldSize.x) this.arr[0].x = game.world.x;
    // up
    else if (this.arr[0].y < game.world.y) this.arr[0].y = game.world.y + game.worldSize.y;
    // down
    else if (this.arr[0].y > game.world.y + game.worldSize.y) this.arr[0].y = game.world.y;
  }

  die() {
    this.state = 1;
    if (this.timer) clearInterval(this.timer);
    for (let i = 0; i < this.arr.length; i += 3) {
      game.foods.push(new Food(game.ctxFood, this.arr[i].x, this.arr[i].y));
    }
    let index = game.snakes.indexOf(this);
    if (index !== -1) game.snakes.splice(index, 1);
  }

  checkCollisionSnake() {
    let x = this.arr[0].x;
    let y = this.arr[0].y;
    for (let i = 0; i < game.snakes.length; i++) {
      let s = game.snakes[i];
      if (s !== this) {
        for (let j = 0; j < s.arr.length; j++) {
          // Death
          if (ut.cirCollission(x, y, this.size, s.arr[j].x, s.arr[j].y, s.size)) {
            this.die();
          }
        }
      }
    }
  }
}
