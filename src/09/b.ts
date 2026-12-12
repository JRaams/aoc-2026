const txt = await Bun.stdin.text();

type Grid = string[][];

const input: Grid = txt
  .trim()
  .split("\n")
  .map((x) => x.trim().split(""));

const openings: Record<string, string[]> = {
  "|": ["top", "bottom"],
  "-": ["left", "right"],
  F: ["right", "bottom"],
  "7": ["left", "bottom"],
  L: ["top", "right"],
  J: ["top", "left"],
};

const candidates = Object.keys(openings);

const directions = [
  { dir: "top", opposite: "bottom", dy: -1, dx: 0 },
  { dir: "right", opposite: "left", dy: 0, dx: 1 },
  { dir: "bottom", opposite: "top", dy: 1, dx: 0 },
  { dir: "left", opposite: "right", dy: 0, dx: -1 },
];

function findCandidates(grid: Grid, y: number, x: number): string[] {
  return candidates
    .filter((tile) =>
      directions.every(({ dir, opposite, dy, dx }) => {
        const ny = y + dy;
        const nx = x + dx;
        const ntile = grid[ny]?.[nx];

        const connects = openings[tile].includes(dir);

        if (ntile === undefined || ntile === "#") {
          return !connects;
        }

        if (ntile === ".") return true;

        return connects === openings[ntile].includes(opposite);
      }),
    )
    .filter((tile) => keepsSingleLoop(grid, y, x, tile));
}

function findPathEnd(grid: Grid, y: number, x: number, dir: string): string {
  const start = `${y},${x}`;
  const { dy, dx } = directions.find((d) => d.dir === dir)!;

  const queue = [[y + dy, x + dx]];
  const seen = new Set([start]);

  while (queue.length > 0) {
    const [cy, cx] = queue.shift()!;

    const key = `${cy},${cx}`;
    if (seen.has(key)) continue;
    seen.add(key);

    if (grid[cy][cx] === ".") return key;

    for (const d of directions) {
      if (openings[grid[cy][cx]].includes(d.dir)) {
        queue.push([cy + d.dy, cx + d.dx]);
      }
    }
  }

  return start;
}

function keepsSingleLoop(
  grid: Grid,
  y: number,
  x: number,
  tile: string,
): boolean {
  const [endA, endB] = openings[tile].map((dir) =>
    findPathEnd(grid, y, x, dir),
  );
  if (endA !== endB) return true;

  // The loop contains this cell, plus the shared "." end unless it closes on itself.
  const loopGaps = endA === `${y},${x}` ? 1 : 2;
  const remainingGaps = grid.flat().filter((c) => c === ".").length;

  return remainingGaps <= loopGaps;
}

function deduce(grid: Grid): Grid {
  let changed = true;
  while (changed) {
    changed = false;

    for (let y = 0; y < grid.length; y++)
      for (let x = 0; x < grid[0].length; x++) {
        if (grid[y][x] !== ".") continue;

        const options = findCandidates(grid, y, x);

        if (options.length === 1) {
          grid[y][x] = options[0];
          changed = true;
        }
      }
  }

  if (grid.flat().includes(".")) {
    throw new Error("couldn't deduce every trace");
  }

  return grid;
}

function printTime(grid: Grid): number {
  const cost: Record<string, number> = {
    "|": 2,
    "-": 3,
    F: 5,
    "7": 7,
    L: 11,
    J: 13,
  };

  let totalTime = 0;

  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[0].length; x++) {
      const c = grid[y][x];

      const time = cost[c] ?? 0;

      const factor = y + 1 + x * 1000;

      totalTime += time * factor;
    }
  }

  return totalTime;
}

const repaired = deduce(input);

const result = printTime(repaired);

console.log(result);
