const txt = await Bun.stdin.text();
const input = txt.trim().split("\n").map(Number);

const counts = new Map<number, number>();

input.forEach((line) => {
  let count = counts.get(line) ?? 0;
  counts.set(line, count + 1);
});

const result = counts
  .entries()
  .toArray()
  .sort((a, b) => b[1] - a[1])
  .slice(0, 3)
  .reduce((a, b) => a * b[0], 1);

console.log(result);
