const txt = await Bun.stdin.text();

type Graph = Map<string, Set<string>>;

function parse(txt: string) {
  const graph: Graph = new Map();

  function connect(a: string, b: string) {
    if (!graph.has(a)) graph.set(a, new Set());
    graph.get(a)!.add(b);
  }

  const lines = txt.trim().split("\n");

  for (const line of lines) {
    const [id, list] = line.split("-");
    const lights = list.split(",");

    for (const l of lights) {
      connect(id, l);
      connect(l, id);
    }
  }

  const cornerIds = graph
    .entries()
    .toArray()
    .filter((x) => x[1].size === 2)
    .map((x) => x[0]);

  return { graph, cornerIds };
}

function bfs(graph: Graph, starts: string[]): Map<string, number> {
  const queue: [string, number][] = [];
  const dists = new Map<string, number>();

  for (const start of starts) {
    queue.push([start, 0]);
    dists.set(start, 0);
  }

  while (queue.length > 0) {
    const [id, dist] = queue.shift()!;

    for (const nb of graph.get(id)!) {
      if (!dists.has(nb)) {
        dists.set(nb, dist + 1);
        queue.push([nb, dist + 1]);
      }
    }
  }

  return dists;
}

const { graph, cornerIds } = parse(txt);

const WIDTH = Math.sqrt(graph.size) - 1;

for (const [id, dist] of bfs(graph, cornerIds)) {
  if (dist === WIDTH) {
    console.log("a:", id);
    break;
  }
}

// const TARGET = "7";
// const REFERENCES: [string, number, number][] = [
//   ["1", 11, 20],
//   ["2", 10, 22],
//   ["3", 12, 20],
// ];

const TARGET = "2026";
const REFERENCES: [string, number, number][] = [
  ["1", 47, 30],
  ["2", 29, 59],
  ["3", 56, 35],
];

const dists = new Map(cornerIds.map((id) => [id, bfs(graph, [id])]));

function gridCoordsFromCorners(
  cornerA: string,
  cornerB: string,
  id: string,
): [number, number] {
  const distA = dists.get(cornerA)!.get(id)!;
  const distB = dists.get(cornerB)!.get(id)!;

  return [(distA - distB + WIDTH) / 2, (distA + distB - WIDTH) / 2];
}

for (const a of cornerIds) {
  for (const b of cornerIds) {
    if (a === b) continue;

    const offsets = REFERENCES.map(([id, x, y]) => {
      const [localX, localY] = gridCoordsFromCorners(a, b, id);
      return [x - localX, y - localY] as const;
    });

    const [offsetX, offsetY] = offsets[0];
    if (offsets.some(([x, y]) => x !== offsetX || y !== offsetY)) continue;

    const [x, y] = gridCoordsFromCorners(a, b, TARGET);
    const result = [x + offsetX, y + offsetY].join(",");
    console.log("b:", result);
  }
}
