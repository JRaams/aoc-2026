const txt = await Bun.stdin.text();

function parse(input: string) {
  const parts = input
    .trim()
    .split("\n")
    .map((x) => x.split(": ")[1]);

  return {
    seed: parts[0],
    start: Number(parts[1]) - 1,
    length: Number(parts[2]),
  };
}

const { seed, start, length } = parse(txt);

const L0 = seed.length;

function charAt(index: number): string {
  let step = Math.ceil((-1 + Math.sqrt(1 + 8 * (index - L0))) / 2);

  while (index >= L0) {
    const Ln = L0 + tri(step);
    const LnMinus1 = L0 + tri(step - 1);

    if (index >= LnMinus1) {
      index = step - 1 + (Ln - 1 - index);
    }
    step--;
  }

  return seed[index];
}

function tri(n: number): number {
  return (n * (n + 1)) / 2;
}

let password = "";
for (let i = 0; i < length; i++) {
  password += charAt(start + i + 100000000000000);
}

console.log(password);
