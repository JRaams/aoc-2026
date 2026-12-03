const txt = await Bun.stdin.text();

const grid = txt.trim().split("\n");

const trees: [number, number][] = [];

for (let y = 0; y < grid.length; y++) {
  for (let x = 0; x < grid[y].length; x++) {
    if (grid[y][x] === "#") {
      trees.push([y, x]);
    }
  }
}

let squares = 0;

for (let i = 0; i < trees.length - 1; i++) {
  for (let j = i + 1; j < trees.length; j++) {
    const [y1, x1] = trees[i];
    const [y2, x2] = trees[j];

    if (x1 >= x2) continue;

    const [dy, dx] = [y2 - y1, x2 - x1];

    if (dy !== 0 && dx !== 0) continue;

    const [y3, x3] = [y2 + dx, x2 - dy];
    const [y4, x4] = [y1 + dx, x1 - dy];

    if (grid[y3]?.[x3] !== "#" || grid[y4]?.[x4] !== "#") continue;

    squares++;
  }
}

console.log(squares);
