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
    this.angle = ut.random(0, Math.PI);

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
  }
}
