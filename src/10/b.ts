import { MinPriorityQueue } from "@datastructures-js/priority-queue";
import {
  DIRS,
  findDists,
  fromIdx,
  parseRegion,
  toIdx,
  type Region,
  type State,
} from "./robots";

function minSyncSteps(region: Region): number {
  const { grid, robots } = region;
  const dists = findDists(region);
  const width = grid[0].length;

  const heuristic = (state: State) =>
    state.reduce((max, idx) => {
      const [y, x] = fromIdx(idx, width);
      return Math.max(max, dists[y][x]);
    }, 0);

  const isDone = (state: State) =>
    state.every((idx) => {
      const [y, x] = fromIdx(idx, width);
      return grid[y][x] === "S";
    });

  const pq = new MinPriorityQueue<{
    state: State;
    steps: number;
    priority: number;
  }>((node) => node.priority);
  const seen = new Map<string, number>();

  const start: State = robots.map((cell) => toIdx(cell, width)).sort();
  pq.enqueue({ state: start, steps: 0, priority: heuristic(start) });
  seen.set(start.join(","), 0);

  while (!pq.isEmpty()) {
    const { state, steps } = pq.dequeue()!;
    if (isDone(state)) return steps;

    for (const [dy, dx] of DIRS) {
      const nextState = state
        .map((idx) => {
          const [y, x] = fromIdx(idx, width);
          const ny = y + dy;
          const nx = x + dx;
          const nextIdx = ny * width + nx;

          if (grid[ny]?.[nx] === undefined || grid[ny][nx] === "#") {
            return idx;
          } else {
            return nextIdx;
          }
        })
        .sort();

      const key = nextState.join(",");
      const nextSteps = steps + 1;
      const prev = seen.get(key);

      if (prev === undefined || prev > nextSteps) {
        seen.set(key, nextSteps);
        pq.enqueue({
          state: nextState,
          steps: nextSteps,
          priority: nextSteps + heuristic(nextState),
        });
      }
    }
  }

  throw new Error("No path found");
}

const txt = await Bun.stdin.text();

const regions = txt.trim().split("\n\n").map(parseRegion);

const product = regions.reduce((a, b) => a * minSyncSteps(b), 1);

console.log(product);
