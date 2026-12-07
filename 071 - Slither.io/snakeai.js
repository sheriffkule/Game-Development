class SnakeAi extends Snake {
  constructor(ctx, name, id) {
    super(ctx, name, id);

    this.force = 2;
    this.pos = new Point(ut.random(-6000, 1800), ut.random(-300, 900));
    // this.pos = new Point(ut.random(0, 800), ut.random(0, 400));
    this.length = ut.random(10, 50);

    this.arr = [];
    this.arr.push(this.pos);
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
}
