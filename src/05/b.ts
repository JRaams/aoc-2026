import { press } from "./button";

const txt = await Bun.stdin.text();
const buttons = txt.trim().split(" ");

const queue: number[] = [0];
const unique = new Set<number>();

while (queue.length > 0) {
  const value = queue.shift()!;

  if (value >= 10000) continue;

  if (unique.has(value)) continue;
  unique.add(value);

  for (const button of buttons) {
    queue.push(press(value, button));
  }
}

const sum = unique.values().reduce((a, b) => a + b, 0);

console.log(sum);
