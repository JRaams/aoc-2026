import { MinHeap } from "@datastructures-js/heap";

const [NORTH, EAST, SOUTH, WEST] = [0, 1, 2, 3];
const DOORS = [NORTH, EAST, SOUTH, WEST];
const DIRS = [
  [-1, 0],
  [0, 1],
  [1, 0],
  [0, -1],
];

/** summary[from][to] = steps between two doors of a block (Infinity if not connected). */
type Summary = number[][];

type Node = { y: number; x: number; door: number };

function toKey({ y, x, door }: Node) {
  return `${y},${x},${door}`;
}

/** Summarise a grid of smaller blocks, whose summaries are looked up by name. */
function summarise(grid: string[], parts: Map<string, Summary>): Summary {
  const blocks = grid.map((row) => [...row].map((name) => parts.get(name)!));
  const mid = (grid.length - 1) / 2;

  // The door in the middle of a wall: walk from the centre block to the edge.
  const middleDoor = (wall: number): Node => ({
    y: mid + DIRS[wall][0] * mid,
    x: mid + DIRS[wall][1] * mid,
    door: wall,
  });

  return DOORS.map((from) => {
    const distances = shortestDistances(blocks, middleDoor(from));
    return DOORS.map((to) => distances.get(toKey(middleDoor(to))) ?? Infinity);
  });
}

/** Dijkstra over the doors of a grid of blocks. */
function shortestDistances(
  blocks: Summary[][],
  start: Node,
): Map<string, number> {
  const distances = new Map<string, number>();

  const queue = new MinHeap<Node & { distance: number }>((e) => e.distance);
  queue.push({ ...start, distance: 0 });

  while (!queue.isEmpty()) {
    const { y, x, door, distance } = queue.pop()!;

    // The first time a door comes off the queue is its shortest distance.
    const key = toKey({ y, x, door });
    if (distances.has(key)) continue;
    distances.set(key, distance);

    // Walk across this block to one of its other doors.
    for (const other of DOORS) {
      const cost = blocks[y][x][door][other];
      if (cost < Infinity) {
        queue.push({ y, x, door: other, distance: distance + cost });
      }
    }

    // Step through this door into the neighbouring block, if there is one.
    const [DY, DX] = DIRS[door];
    if (blocks[y + DY]?.[x + DX]) {
      queue.push({
        y: y + DY,
        x: x + DX,
        door: (door + 2) % 4,
        distance: distance + 1,
      });
    }
  }

  return distances;
}

function parse(input: string) {
  return input.split("\n\n\n").map((section) => {
    const [roomRaw, recRaw, munRaw] = section.trim().split("\n\n");

    const room = roomRaw[6];
    const recGrid = recRaw.split("\n");
    const munGrid = munRaw.split("\n");

    return { room, recGrid, munGrid };
  });
}

const txt = await Bun.stdin.text();

const rooms = parse(txt);

// 1. The map is too big to search directly.
// 2. Every room, and every block made of rooms, has one usable door in the middle of each wall.
// 3. So any block can be summarised as a 4×4 table of door-to-door distances.
// 4. summarise builds a block's table from its smaller blocks, using Dijkstra over their doors.
// 5. Mundane rooms use the same function: each cell is a tiny block, where floor connects its doors and wall connects nothing.
const FLOOR: Summary = DOORS.map(() => DOORS.map(() => 0));
const WALL: Summary = DOORS.map(() => DOORS.map(() => Infinity));
const cells = new Map([
  [".", FLOOR],
  ["#", WALL],
]);

let summaries = new Map(
  rooms.map((r) => [r.room, summarise(r.munGrid, cells)]),
);

// 6. Each recursive level is built from the one below, 9 times in all (the initial T plus 8 expansions).
for (let i = 0; i <= 8; i++) {
  summaries = new Map(
    rooms.map((r) => [r.room, summarise(r.recGrid, summaries)]),
  );
}

// 7. The answer is the west-to-east distance in room T's final table.
const minSteps = summaries.get("T")![WEST][EAST];

console.log(minSteps);
