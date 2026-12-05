document.querySelectorAll('input[type="range"]').forEach((input) => {
  const updateTrack = () => {
    const min = parseFloat(input.min) || 0;
    const max = parseFloat(input.max) || 100;
    const value = parseFloat(input.value);
    const ratio = Math.min(Math.max((value - min) / (max - min), 0), 1);
    const val = ratio * 100;

    input.style.backgroundImage = `linear-gradient(to right, var(--primary) 0%, var(--success) ${val}%,
    var(--surface) ${val}%, var(--surface) 100%)`;
  };
  input.addEventListener('input', updateTrack);
  updateTrack();
});

(function () {
  // --helpers
  const $ = (id) => document.getElementById(id);
  const canvas = $('maze');
  const ctx = canvas.getContext('2d');
  let cols = +$('cols').value;
  let rows = +$('rows').value;
  let cell = +$('cellSize').value;

  const colsLabel = $('colsLabel');
  const rowsLabel = $('rowsLabel');
  const cellLabel = $('cellLabel');
  const timerEl = $('timer');
  const movesEl = $('moves');

  let grid;
  let stack;
  let current;
  let player = { x: 0, y: 0 };
  let goal = { x: 0, y: 0 };
  let startedAt = null;
  let moves = 0;
  let running = false;

  function Cell(i, j) {
    this.i = i;
    this.j = j;
    // walls: top right bottom left
    this.walls = [true, true, true, true];
    this.visited = false;
  }

  function index(i, j) {
    if (i < 0 || j < 0 || i >= cols || j >= rows) return -1;
    return j * cols + i;
  }

  function neighbors(currentCell) {
    const result = [];
    const candidates = [
      { i: currentCell.i - 1, j: currentCell.j, wall: 3, opposite: 1 },
      { i: currentCell.i + 1, j: currentCell.j, wall: 1, opposite: 3 },
      { i: currentCell.i, j: currentCell.j - 1, wall: 0, opposite: 2 },
      { i: currentCell.i, j: currentCell.j + 1, wall: 2, opposite: 0 }
    ];

    for (const candidate of candidates) {
      const neighborIndex = index(candidate.i, candidate.j);
      if (neighborIndex !== -1) {
        const neighbor = grid[neighborIndex];
        if (!neighbor.visited) {
          result.push({ cell: neighbor, wall: candidate.wall, opposite: candidate.opposite });
        }
      }
    }

    return result;
  }

  function removeWalls(a, neighbor) {
    a.walls[neighbor.wall] = false;
    neighbor.cell.walls[neighbor.opposite] = false;
  }

  function generate() {
    grid = [];
    stack = [];
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        grid.push(new Cell(i, j));
      }
    }

    current = grid[0];
    current.visited = true;
    // iterative recursive backtracker
    do {
      const nxt = neighbors(current);
      if (nxt.length > 0) {
        const next = nxt[Math.floor(Math.random() * nxt.length)];
        stack.push(current);
        removeWalls(current, next);
        current = next.cell;
        current.visited = true;
      } else if (stack.length > 0) {
        current = stack.pop();
      } else break;
    } while (true);

    // Set player start and goal
    player.x = 0;
    player.y = 0;
    goal.x = cols - 1;
    goal.y = rows - 1;
    moves = 0;
    movesEl.textContent = moves;
    startedAt = null;
    timerEl.textContent = '0.00';
    running = false;
    draw();
  }

  function draw() {
    if (!grid || !grid.length) {
      return;
    }

    canvas.width = cols * cell;
    canvas.height = rows * cell;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--canvas') || '#071025';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.lineWidth = Math.max(1, Math.floor(cell / 10));
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--wall');

    // draw walls
    for (const c of grid) {
      const x = c.i * cell;
      const y = c.j * cell;
      ctx.beginPath();
      if (c.walls[0]) {
        ctx.moveTo(x, y);
        ctx.lineTo(x + cell, y);
      }
      if (c.walls[1]) {
        ctx.moveTo(x + cell, y);
        ctx.lineTo(x + cell, y + cell);
      }
      if (c.walls[2]) {
        ctx.moveTo(x + cell, y + cell);
        ctx.lineTo(x, y + cell);
      }
      if (c.walls[3]) {
        ctx.moveTo(x, y + cell);
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Draw goal
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--goal');
    ctx.fillRect(goal.x * cell + cell * 0.18, goal.y * cell + cell * 0.18, cell * 0.64, cell * 0.64);

    // Draw player
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--player');
    ctx.fillRect(player.x * cell + cell * 0.22, player.y * cell + cell * 0.22, cell * 0.56, cell * 0.56);
  }

  function canMove(dx, dy) {
    const i = player.x;
    const j = player.y;
    const c = grid[index(i, j)];
    if (dx == 1 && c.walls[1]) return false; // right
    if (dx == -1 && c.walls[3]) return false; // left
    if (dy == 1 && c.walls[2]) return false; // down
    if (dy == -1 && c.walls[0]) return false; // up
    const ni = i + dx;
    const nj = j + dy;
    if (index(ni, nj) === -1) return false;
    return true;
  }

  function move(dx, dy) {
    if (!canMove(dx, dy)) return;
    player.x += dx;
    player.y += dy;
    moves++;
    movesEl.textContent = moves;
    if (!startedAt) {
      startedAt = performance.now();
      running = true;
      requestAnimationFrame(tick);
    }
    draw();
    if (player.x === goal.x && player.y === goal.y) {
      running = false;
      const elapsed = ((performance.now() - startedAt) / 1000).toFixed(2);
      setTimeout(() => {
        alert(`You reached the goal! Time: ${elapsed}s - Moves: ${moves}`);
        generate();
      }, 80);
    }
  }

  function tick() {
    if (!running) return;
    const elapsed = ((performance.now() - startedAt) / 1000).toFixed(2);
    timerEl.textContent = elapsed;
    requestAnimationFrame(tick);
  }

  // Keyboard controls
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    let dx = 0;
    let dy = 0;

    if (k === 'arrowup' || k === 'w' || k === 'i') dy = -1; // up
    else if (k === 'arrowdown' || k === 's' || k === 'k') dy = 1; // down
    else if (k === 'arrowleft' || k === 'a' || k === 'j') dx = -1; // left
    else if (k === 'arrowright' || k === 'd' || k === 'l') dx = 1; // right
    else return;

    e.preventDefault();
    move(dx, dy);
  });

  // UI bindings
  $('regen').addEventListener('click', () => {
    cols = +$('cols').value;
    rows = +$('rows').value;
    cell = +$('cellSize').value;
    colsLabel.textContent = cols;
    rowsLabel.textContent = rows;
    cellLabel.textContent = cell;
    generate();
  });

  $('reset').addEventListener('click', () => {
    player.x = 0;
    player.y = 0;
    moves = 0;
    movesEl.textContent = moves;
    startedAt = null;
    running = false;
    timerEl.textContent = '0.00';
    draw();
  });

  $('cols').addEventListener('input', (e) => {
    colsLabel.textContent = e.target.value;
  });

  $('rows').addEventListener('input', (e) => {
    rowsLabel.textContent = e.target.value;
  });

  $('cellSize').addEventListener('input', (e) => {
    cellLabel.textContent = e.target.value;
  });

  generate();
})();
