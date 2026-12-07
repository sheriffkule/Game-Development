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
}
