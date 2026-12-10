export const DIRS = [
  [-1, 0],
  [0, 1],
  [1, 0],
  [0, -1],
] as const;

export type Cell = readonly [number, number];
export type Grid = string[][];
export type State = readonly number[];
export type Region = {
  grid: Grid;
  robots: Cell[];
  shelters: Cell[];
};
export type Dists = number[][];

export function toIdx([y, x]: Cell, width: number): number {
  return y * width + x;
}
export function fromIdx(idx: number, width: number): Cell {
  return [Math.floor(idx / width), idx % width];
}

export function parseRegion(input: string): Region {
  const grid = input
    .trim()
    .split("\n")
    .map((row) => row.split(""));

  const robots: Cell[] = [];
  const shelters: Cell[] = [];

  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      const c = grid[y][x];
      if (c === "@") robots.push([y, x]);
      if (c === "S") shelters.push([y, x]);
    }
  }

  return { grid, robots, shelters };
}

export function findDists(region: Region): Dists {
  const { grid, shelters } = region;

  const dists: Dists = Array.from({ length: grid.length }, () =>
    Array(grid[0].length).fill(Infinity),
  );

  const queue: [number, number, number][] = [];
  for (const [y, x] of shelters) {
    dists[y][x] = 0;
    queue.push([y, x, 0]);
  }

  while (queue.length > 0) {
    const [y, x, steps] = queue.shift()!;

    for (const [dy, dx] of DIRS) {
      const ny = y + dy;
      const nx = x + dx;
      const nc = grid[ny]?.[nx];

      if (nc === undefined || nc === "#") continue;
      if (dists[ny][nx] !== Infinity) continue;

      dists[ny][nx] = steps;
      queue.push([ny, nx, steps + 1]);
    }
  }

  return dists;
}
