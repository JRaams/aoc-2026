import { press } from "./button";

const txt = await Bun.stdin.text();
const buttons = txt.trim().split(" ");

const queue: [number, number][] = [[0, 0]];
const unique = new Set<number>();

while (queue.length > 0) {
  const [value, presses] = queue.shift()!;

  unique.add(value);

  if (presses === 3) continue;

  for (const button of buttons) {
    queue.push([press(value, button), presses + 1]);
  }
}

const sum = unique.values().reduce((a, b) => a + b, 0);

console.log(sum);
