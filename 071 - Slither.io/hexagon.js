class Hexagon {
  constructor(ctx, x, y) {
    this.x = x;
    this.y = y;
    this.ctx = ctx;
    this.size = 20;
    this.fillStyle = 'gray';
    this.strokeStyle = 'black';
    this.lineWidth = 2;
    this.points = [];
    let angle = (60 * Math.PI) / 180;

    let myGradient = this.ctx.createLinearGradient(
      this.x - this.size,
      this.y - this.size,
      this.size,
      this.size,
    );
    myGradient.addColorStop(0, 'black');
    myGradient.addColorStop(1, 'white');
    this.fillStyle = myGradient;

    this.initialPoint = new Point(x + this.size * Math.cos(0), y + this.size * Math.sin(0));
    for (let i = 0; i < 7; i++) {
      let p = x + this.size * Math.cos((i * 2 * Math.PI) / 6);
      let q = y + this.size * Math.sin((i * 2 * Math.PI) / 6);
      let point = new Point(p, q);
      point = ut.rotate(point, new Point(x, y), angle);
      this.points.push(point);
    }
  }

  draw() {
    this.ctx.strokeStyle = this.strokeStyle;
    this.ctx.fillStyle = this.fillStyle;

    this.ctx.shadowBlur = 10;
    this.ctx.shadowColor = 'black';

    // Fill
    this.ctx.beginPath();
    this.ctx.moveTo(this.initialPoint.x, this.initialPoint.y);
    for (let i = 0; i < 7; i++) {
      this.ctx.lineTo(this.points[i].x, this.points[i].y);
    }
    this.ctx.closePath();
    this.ctx.fill();

    // Stroke
    this.ctx.beginPath();
    this.ctx.moveTo(this.initialPoint.x, this.initialPoint.y);
    for (let i = 0; i < 7; i++) {
      this.ctx.lineTo(this.points[i].x, this.points[i].y);
    }
    this.ctx.closePath();
    this.ctx.lineWidth = 3;
    this.ctx.stroke();
  }
}
