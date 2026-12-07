class Food {
  constructor(ctx, x, y) {
    this.ctx = ctx;
    this.pos = new Point(x, y);
    if (typeof y !== 'number') this.pos.y = ut.random(50, game.screenSize.y - 50);
    this.sizeMin = 2;
    this.sizeMax = 6;
    this.mainColor = ut.randomColor();
    this.supportColor = ut.color(this.mainColor, 0.5);
    this.size = ut.random(this.sizeMin, this.sizeMax);
  }

  draw(player) {
    this.pos.x -= player.velocity.x;
    this.pos.y -= player.velocity.y;

    this.ctx.globalAlpha = 0.5;
    this.ctx.fillStyle = this.mainColor;
    this.ctx.beginPath();
    this.ctx.arc(parseInt(this.pos.x), parseInt(this.pos.y), this.size, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.globalAlpha = 1;
    this.ctx.fillStyle = this.supportColor;
    this.ctx.beginPath();
    this.ctx.arc(parseInt(this.pos.x), parseInt(this.pos.y), this.size / 2, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.fillStyle = 'whitesmoke';
    this.ctx.font = '10px Arial';
    this.ctx.fillText(parseInt(this.pos.x) + ',' + parseInt(this.pos.y), this.pos.x, this.pos.y - 10);
  }

  die() {
    this.state = 1;
    let index = game.foods.indexOf(this);
    if (index !== -1) game.foods.splice(index, 1);
  }
}
