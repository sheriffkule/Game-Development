class Util {
  constructor() {}

  getMousePos(canvas, evt) {
    let rect = canvas.getBoundingClientRect();
    let marginTop = canvas.style.marginTop;
    let border = canvas.style.borderWidth;

    let x = evt.clientX - rect.left;
    let y = evt.clientY - rect.top - marginTop;

    return new Point(x, y);
  }

  random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  randomColor() {
    let colors = [
      '#c0392b',
      '#e74c3c',
      '#9b59b6',
      '#8e44ad',
      '#2980b9',
      '#3498db',
      '#17a589',
      '#138d75',
      '#229954',
      '#28b463',
      '#d4ac0d',
      '#d68910',
      '#ca6f1e',
      '#ba4a00',
    ];
    return colors[this.random(0, colors.length - 1)];
  }

  randomName() {
    let names = [
      'Steve',
      'Sara',
      'Rogger',
      'Jane',
      'Joe',
      'Lucas',
      'Harry',
      'Peter',
      'Alice',
      'John',
      'Mia',
      'Lily',
      'Jack',
      'Jill',
      'David',
      'Claire',
      'Kara',
    ];
    return names[this.random(0, names.length - 1)];
  }

  getDistance(i, f) {
    return Math.abs(Math.sqrt(Math.pow(f.x - i.x, 2) + Math.pow(f.y - i.y, 2)));
  }

  getAngle(p1, p2) {
    let d1 = this.getDistance(p1, new Point(0, canvas.height));
    let d2 = this.getDistance(p2, new Point(0, canvas.height));
    return Math.atan2(p2.y - p1.y, p2.x - p1.x);
  }

  cirCollission(x1, y1, r1, x2, y2, r2) {
    return this.getDistance(new Point(x1, y1), new Point(x2, y2)) < r1 + r2;
  }

  drawHexagon(ctx, size, x, y) {
    let angle = 60;

    ctx.beginPath();
    ctx.moveTo(x + size * Math.cos(0), y + size * Math.sin(0));
    for (let i = 0; i < 7; i++) {
      let p = x + size * Math.cos((i * 2 * Math.PI) / 6);
      let q = y + size * Math.sin((i * 2 * Math.PI) / 6);
      let point = new Point(p, q);
      ctx.lineTo(point.x, point.y);
    }
    ctx.fillStyle = 'black';
    ctx.fill();

    // size -= 1;
    ctx.beginPath();
    ctx.moveTo(x + size * Math.cos(0), y + size * Math.sin(0));
    for (let i = 0; i < 7; i++) {
      let p = x + size * Math.cos((i * 2 * Math.PI) / 6);
      let q = y + size * Math.sin((i * 2 * Math.PI) / 6);
      let point = new Point(p, q);
      point = this.rotate(point, new Point(x, y), angle);
      ctx.lineTo(point.x, point.y);
    }
    ctx.fillStyle = '#2c3e50';
    ctx.fill();
  }

  rotate(p, c, angle) {
    let si = Math.sin(angle);
    let co = Math.cos(angle);

    // Translate point back to origin
    p.x -= c.x;
    p.y -= c.y;

    // Rotate point
    let xNew = p.x * co - p.y * si;
    let yNew = p.x * si + p.y * co;

    // Translate point back
    p.x = xNew + c.x;
    p.y = yNew + c.y;

    return p;
  }

  color(hex, lum) {
    // Validate hex string
    hex = String(hex).replace(/[^0-9a-f]/gi, '');
    if (hex.length < 6) {
      hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }
    lum = lum || 0;

    // Convert to decimal and change luminosity
    let rgb = '#',
      c,
      i;
    for (let i = 0; i < 3; i++) {
      c = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
      c = Math.round(Math.min(Math.max(0, c + c * lum), 255)).toString(16);
      rgb += ('00' + c).slice(-2);
    }

    return rgb;
  }
}
