import { findDists, parseRegion } from "./robots";

const txt = await Bun.stdin.text();

const regions = txt.trim().split("\n\n").map(parseRegion);

let product = 1;

for (const region of regions) {
  const robots = region.robots;
  const dists = findDists(region);

  let sum = 0;
  for (const [y, x] of robots) {
    sum += dists[y][x];
  }

  product *= sum;
}

console.log(product);
