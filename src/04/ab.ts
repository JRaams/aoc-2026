const txt = await Bun.stdin.text();

const input = txt.trim().split("\n");

function seq(line: string): number {
  stepLoop: for (let step = 1; step < line.length; step++) {
    for (let i = 0; i < line.length; i++) {
      let firstNonWildcard = "";

      for (let j = i; j < line.length; j += step) {
        const c = line[j];
        if (c === "?" || c === firstNonWildcard) continue;

        if (!firstNonWildcard) {
          firstNonWildcard = c;
        } else {
          continue stepLoop;
        }
      }
    }

    return step;
  }

  return line.length;
}

const a = input.reduce((a, b) => a + seq(b), 0);
const b = seq(input.join(""));

console.log(a);
console.log(b);
