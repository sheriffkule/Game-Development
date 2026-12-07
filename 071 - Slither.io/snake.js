class Snake {
  constructor(ctx, name, id) {
    this.ctx = ctx;
    this.name = name;
    this.id = id;
    this.score = 0;
    this.force = 5;
    this.state = 0;
    this.headType = ut.random(0, 2);

    this.pos = new Point(game.screenSize.x / 2, game.screenSize.y / 2);
    this.velocity = new Point(0, 0);
    this.angle = ut.random(0, Math.PI * 2);

    this.length = 10;
    this.maxSize = 12;
    this.size = 7;

    // color
    this.mainColor = ut.randomColor();
    this.midColor = ut.color(this.mainColor, 0.33);
    this.supportColor = ut.color(this.midColor, 0.33);

    this.arr = [];
    this.arr.push(new Point(game.screenSize.x / 2, game.screenSize.y / 2));
    for (let i = 1; i < this.length; i++) {
      this.arr.push(new Point(this.arr[i - 1].x, this.arr[i - 1].y));
    }
  }

  drawHeadTwoEyeBranch() {
    let x = this.arr[0].x;
    let y = this.arr[0].y;

    let d = this.size * 1.9;
    let p1 = new Point(x + d * Math.cos(this.angle), y + d * Math.sin(this.angle));
    p1 = ut.rotate(p1, this.arr[0], Math.PI / 6);
    let p2 = ut.rotate(new Point(p1.x, p1.y), this.arr[0], -Math.PI / 3);

    // eye1, muscle
    this.ctx.fillStyle = this.mainColor;
    this.ctx.beginPath();
    this.ctx.arc(p1.x, p1.y, this.size / 2 + 2, 0, Math.PI * 2);
    this.ctx.fill();

    // Eye
    this.ctx.fillStyle = 'whitesmoke';
    this.ctx.beginPath();
    this.ctx.arc(p1.x, p1.y, this.size / 2, 0, Math.PI * 2);
    this.ctx.fill();

    // retina
    this.ctx.fillStyle = 'black';
    this.ctx.beginPath();
    this.ctx.arc(p1.x + Math.cos(this.angle), p1.y + Math.sin(this.angle), this.size / 4, 0, Math.PI * 2);
    this.ctx.fill();

    // eye2, muscle
    this.ctx.fillStyle = this.mainColor;
    this.ctx.beginPath();
    this.ctx.arc(p2.x, p2.y, this.size / 2 + 2, 0, Math.PI * 2);
    this.ctx.fill();

    // Eye
    this.ctx.fillStyle = 'whitesmoke';
    this.ctx.beginPath();
    this.ctx.arc(p2.x, p2.y, this.size / 2, 0, Math.PI * 2);
    this.ctx.fill();

    // retina
    this.ctx.fillStyle = 'black';
    this.ctx.beginPath();
    this.ctx.arc(p2.x + Math.cos(this.angle), p2.y + Math.sin(this.angle), this.size / 4, 0, Math.PI * 2);
    this.ctx.fill();

    // Head
    let grd = this.ctx.createRadialGradient(x, y, 2, x + 4, y + 4, 10);
    grd.addColorStop(0, this.supportColor);
    grd.addColorStop(1, this.midColor);
    this.ctx.fillStyle = grd;
    this.ctx.beginPath();
    this.ctx.arc(x, y, this.size + 1, 0, Math.PI * 2);
    this.ctx.fill();

    // Name
    this.ctx.fillStyle = 'whitesmoke';
    this.ctx.font = '10px Arial';
    this.ctx.fillText(this.name, x - 10, y - 10);
  }

  drawHeadTwoEye() {
    let x = this.arr[0].x;
    let y = this.arr[0].y;

    // head
    this.ctx.fillStyle = this.mainColor;
    this.ctx.beginPath();
    this.ctx.arc(x, y, this.size + 1, 0, Math.PI * 2);
    this.ctx.fill();

    // Eye 1
    let d = this.size / 2;
    let p1 = new Point(x + d * Math.cos(this.angle), y + d * Math.sin(this.angle));
    p1 = ut.rotate(p1, this.arr[0], (-20 * Math.PI) / 180);

    // Eye
    this.ctx.fillStyle = 'whitesmoke';
    this.ctx.beginPath();
    this.ctx.arc(p1.x, p1.y, this.size / 2, 0, Math.PI * 2);
    this.ctx.fill();

    // Retina
    this.ctx.fillStyle = 'black';
    this.ctx.beginPath();
    this.ctx.arc(p1.x + Math.cos(this.angle), p1.y + Math.sin(this.angle), this.size / 4, 0, Math.PI * 2);
    this.ctx.fill();

    // Eye 2
    let p2 = ut.rotate(p1, this.arr[0], (40 * Math.PI) / 180);

    // Eye
    this.ctx.fillStyle = 'whitesmoke';
    this.ctx.beginPath();
    this.ctx.arc(p2.x, p2.y, this.size / 2, 0, Math.PI * 2);
    this.ctx.fill();

    // retina
    this.ctx.fillStyle = 'black';
    this.ctx.beginPath();
    this.ctx.arc(p2.x + Math.cos(this.angle), p2.y + Math.sin(this.angle), this.size / 4, 0, Math.PI * 2);
    this.ctx.fill();

    // Name
    this.ctx.fillStyle = 'whitesmoke';
    this.ctx.font = '10px Arial';
    this.ctx.fillText(this.name, x - 5, y - 10);
  }

  drawHeadOneEye() {
    let x = this.arr[0].x;
    let y = this.arr[0].y;

    // Head
    this.ctx.fillStyle = this.mainColor;
    this.ctx.beginPath();
    this.ctx.arc(x, y, this.size + 2, 0, Math.PI * 2);
    this.ctx.fill();

    // Face
    this.ctx.fillStyle = 'whitesmoke';
    this.ctx.beginPath();
    this.ctx.arc(x, y, this.size, 0, Math.PI * 2);
    this.ctx.fill();

    // Eye
    let d = 2;
    this.ctx.fillStyle = 'black';
    this.ctx.beginPath();
    this.ctx.arc(x + d * Math.cos(this.angle), y + d * Math.sin(this.angle), this.size / 4, 0, Math.PI * 2);
    this.ctx.fill();

    // Retina
    let d1 = 3;
    this.ctx.fillStyle = 'white';
    this.ctx.beginPath();
    this.ctx.arc(x + d1 * Math.cos(this.angle), y + d1 * Math.sin(this.angle), this.size / 4, 0, Math.PI * 2);
    this.ctx.fill();

    // Name
    this.ctx.fillStyle = 'whitesmoke';
    this.ctx.font = '10px Arial';
    this.ctx.fillText(this.name, x - 5, y - 10);
  }

  drawBody(x, y, i) {
    let grd = this.ctx.createRadialGradient(x, y, 2, x + 4, y + 4, this.size);
    grd.addColorStop(0, this.supportColor);
    grd.addColorStop(1, this.midColor);

    let radius = this.size - (i + 0.01);
    if (radius < 0) radius = 1;

    this.ctx.beginPath();
    this.ctx.fillStyle = this.mainColor;
    this.ctx.arc(x, y, radius + 1, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.fillStyle = grd;
    this.ctx.beginPath();
    this.ctx.arc(x, y, radius, 0, Math.PI * 2);
    this.ctx.fill();
  }

  move() {
    this.velocity.x = this.force * Math.cos(this.angle);
    this.velocity.y = this.force * Math.sin(this.angle);

    // Magic
    let d = this.size / 2;
    for (let i = this.length - 1; i > 0; i--) {
      this.arr[i].x = this.arr[i - 1].x;
      this.arr[i].y = this.arr[i - 1].y;
      this.drawBody(this.arr[i].x, this.arr[i].y, i);
    }

    this.arr[0].x += this.velocity.x;
    this.arr[0].y += this.velocity.y;

    this.pos.x += this.velocity.x;
    this.pos.y += this.velocity.y;

    if (this.headType == 0) this.drawHeadOneEye();
    else if (this.headType == 1) this.drawHeadTwoEye();
    else if (this.headType == 2) this.drawHeadTwoEyeBranch();

    this.checkCollisionFood();
    this.checkCollisionSnake();
    this.checkBoundary();
  }

  checkBoundary() {
    // left
    if (this.arr[0].x < game.world.x) {
      this.pos.x = game.world.x + this.size * 2;
      this.velocity.x *= -1;
      this.angle = Math.PI - this.angle;
    }
    // Right
    else if (this.arr[0].x > game.world.x + game.worldSize.x) {
      this.pos.x = game.world.x + game.worldSize.x - this.size * 2;
      this.velocity.x *= -1;
      this.angle = Math.PI - this.angle;
    }
    // Up
    else if (this.arr[0].y < game.world.y) {
      this.pos.y = game.world.y + this.size * 2;
      this.velocity.y *= -1;
      this.angle = -this.angle;
    }
    // Down
    else if (this.arr[0].y > game.world.y + game.worldSize.y) {
      this.pos.y = game.world.y + game.worldSize.y - this.size * 2;
      this.velocity.y *= -1;
      this.angle = -this.angle;
    }
  }

  // Check snake and food collision
  checkCollisionFood() {
    let x = this.arr[0].x;
    let y = this.arr[0].y;
    for (let i = game.foods.length - 1; i >= 0; i--) {
      let food = game.foods[i];
      if (ut.cirCollission(x, y, this.size + 3, food.pos.x, food.pos.y, food.size)) {
        food.die();
        this.addScore();
        this.incSize();
      }
    }
  }

  checkCollissionFood() {
    this.checkCollisionFood();
  }

  checkCollisionSnake() {
    let x = this.arr[0].x;
    let y = this.arr[0].y;
    for (let i = 0; i < game.snakes.length; i++) {
      let s = game.snakes[i];
      if (s !== this) {
        for (let j = 0; j < game.snakes[i].arr.length; j += 2) {
          if (ut.cirCollission(x, y, this.size, s.arr[j].x, s.arr[j].y, s.size)) {
            this.die();
          }
        }
      }
    }
  }

  addScore() {
    this.length++;
    this.score += 10;
    this.arr.push(new Point(-100, -100));
  }

  incSize() {
    if (this.length % 30 == 0) this.size++;
    if (this.size > this.maxSize) this.size = this.maxSize;
  }

  changeAngle(angle) {
    this.angle = angle;
  }

  die() {
    if (this.state !== 0) return;
    this.state = 1;
    for (let i = 0; i < this.arr.length; i += 3) {
      game.foods.push(new Food(game.ctxFood, this.arr[i].x, this.arr[i].y));
    }
    let index = game.snakes.indexOf(this);
    if (index !== -1) game.snakes.splice(index, 1);
  }
}
