const txt = await Bun.stdin.text();

const grid = txt
  .trim()
  .split("\n")
  .map((x) => x.trim().split(""));

const height = grid.length;
const width = grid[0].length;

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

function findCandidates(y: number, x: number): string[] {
  return candidates.filter((tile) =>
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
  );
}

function tryConstruct(): boolean {
  let madeChange = false;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const c = grid[y][x];
      if (c !== ".") continue;

      const options = findCandidates(y, x);

      if (options.length === 1) {
        grid[y][x] = options[0];
        madeChange = true;
      }
    }
  }

  return madeChange;
}

function printTime(): number {
  const cost: Record<string, number> = {
    "|": 2,
    "-": 3,
    F: 5,
    "7": 7,
    L: 11,
    J: 13,
  };

  let totalTime = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const c = grid[y][x];

      const time = cost[c] ?? 0;

      const factor = y + 1 + x * 1000;

      totalTime += time * factor;
    }
  }

  return totalTime;
}

while (tryConstruct()) {}

console.log(printTime());
