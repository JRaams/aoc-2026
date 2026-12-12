const txt = await Bun.stdin.text();

type Operation = { type: "add"; x: number } | { type: "sub"; x: number };
type Condition = { y: number; lt: boolean };
type Instruction = { op: Operation; condition?: Condition };

function parse(input: string): Instruction[] {
  return input
    .trim()
    .split("\n")
    .map((line) => {
      const [v1, opSymbol, v2, condSymbol, , ltSymbol, condVal] = line
        .slice(6)
        .trim()
        .split(/\s+/);

      let op: Operation;
      if (opSymbol === "+") {
        op = { type: "add", x: Number(v2) };
      } else {
        op = { type: "sub", x: Number(v1) };
      }

      let condition: Condition | undefined = undefined;
      if (condSymbol === "if") {
        condition = { lt: ltSymbol === "<", y: Number(condVal) };
      }

      const instruction: Instruction = {
        op,
        condition,
      };

      return instruction;
    });
}

const exprs = parse(txt);

let acc = 2026;

for (const { op, condition } of exprs) {
  if (condition) {
    const { lt, y } = condition;

    if (lt && acc >= y) continue;
    if (!lt && acc <= y) continue;
  }

  const { type, x } = op;

  if (type == "add") {
    acc = acc + x;
  } else {
    acc = x - acc;
  }
}

console.log(acc);
