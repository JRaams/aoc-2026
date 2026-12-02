const txt = await Bun.stdin.text();

const colors = ["r", "o", "y", "g", "b", "v"];
const chars = "r" + txt.trim();

let total = 0;

for (let j = 1; j < chars.length; j++) {
  const i1 = 6 - colors.findIndex((x) => x === chars[j - 1]);
  const i2 = 6 - colors.findIndex((x) => x === chars[j]);
  const d = i1 > i2 ? i1 - i2 : 6 + i1 - i2;
  total += d;
}

console.log(total);
