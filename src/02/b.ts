const txt = await Bun.stdin.text();

const colors = ["r", "o", "y", "g", "b", "v"];
const chars = txt.trim();

let max = 0;

for (let j = 0; j < chars.length; j++) {
  const i = colors.findIndex((x) => x === chars[j]);
  max = Math.max(max, i);
}

console.log(6 * chars.length - max);
