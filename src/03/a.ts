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

const squares = new Set<string>();

for (let i = 0; i < trees.length - 1; i++) {
  for (let j = i + 1; j < trees.length; j++) {
    const [y1, x1] = trees[i];
    const [y2, x2] = trees[j];

    const dy = y2 - y1;
    const dx = x2 - x1;

    if (dy !== 0 && dx !== 0) continue;

    const [y3, x3] = [y2 + dx, x2 + dy];
    const [y4, x4] = [y1 + dx, x1 + dy];

    const c3 = grid[y3]?.[x3];
    const c4 = grid[y4]?.[x4];

    if (c3 === "#" && c4 === "#") {
      const key = [
        [y1, x1].toString(),
        [y2, x2].toString(),
        [y3, x3].toString(),
        [y4, x4].toString(),
      ]
        .sort()
        .join(",");

      squares.add(key);
      // console.log([y1, x1], [y2, x2], [y3, x3], [y4, x4], dy, dx, key);
    }
  }
}

console.log(squares.size);
