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

let gen = seed;

for (let step = 1; gen.length < start + length; step++) {
  const start = step - 1;
  const end = start * 2;

  for (let x = end; x >= start; x--) {
    gen += gen[x];
  }
}

const password = gen.slice(start, start + length);

console.log(password);
