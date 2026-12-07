import { init, type Arith } from "z3-solver";

const txt = await Bun.stdin.text();

type Instruction =
  | { subject: string; type: "at"; x: number; y: number }
  | { subject: string; type: "from"; dx: number; dy: number; ref: string }
  | { subject: string; type: "between"; refA: string; refB: string };

function parse(input: string): Instruction[] {
  const instructions: Instruction[] = [];
  const lines = input.trim().split("\n");

  for (const line of lines) {
    const [subject, ...rest] = line.split(" is ");
    const description = rest.join(" is ");

    // "X is at 123,456"
    if (description.startsWith("at")) {
      const [x, y] = description.replace("at ", "").split(",").map(Number);
      instructions.push({ subject, type: "at", x, y });
      continue;
    }

    // "Y is -2,+8 from X"
    if (description.includes("from")) {
      const [offset, ref] = description.split(" from ");
      const [dx, dy] = offset.split(",").map(Number);
      instructions.push({ subject, type: "from", dx, dy, ref });
      continue;
    }

    // "Z is between X and Y"
    if (description.startsWith("between")) {
      const [refA, refB] = description.replace("between ", "").split(" and ");
      instructions.push({ subject, type: "between", refA, refB });
    }
  }

  return instructions;
}

async function solveWithZ3(instructions: Instruction[]) {
  // 1. Initialize Z3
  const { Context } = await init();
  const z3 = new Context("main");
  const solver = new z3.Solver();

  // 2. Create Z3 variables
  const locations = new Set<string>();

  for (const instr of instructions) {
    locations.add(instr.subject);

    if (instr.type === "from") {
      locations.add(instr.ref);
    } else if (instr.type === "between") {
      locations.add(instr.refA);
      locations.add(instr.refB);
    }
  }

  const vars: Record<string, { x: Arith; y: Arith }> = {};

  for (const name of locations) {
    const x = z3.Real.const(`${name}_x`);
    const y = z3.Real.const(`${name}_y`);
    vars[name] = { x, y };
  }

  // 3. Translate instructions into constraints
  for (const instr of instructions) {
    const target = vars[instr.subject];

    // X is at 123,456
    if (instr.type === "at") {
      solver.add(target.x.eq(instr.x));
      solver.add(target.y.eq(instr.y));
      continue;
    }

    // Y is -2,+8 from X
    if (instr.type === "from") {
      const ref = vars[instr.ref];
      solver.add(target.x.eq(ref.x.add(instr.dx)));
      solver.add(target.y.eq(ref.y.add(instr.dy)));
      continue;
    }

    // Z is between X and Y
    if (instr.type === "between") {
      const a = vars[instr.refA];
      const b = vars[instr.refB];
      // Constraint: 2 * target == a + b
      solver.add(target.x.mul(2).eq(a.x.add(b.x)));
      solver.add(target.y.mul(2).eq(a.y.add(b.y)));
    }
  }

  // 4. Solve
  const result = await solver.check();

  if (result !== "sat") {
    throw new Error(`Solver result: ${result}. No solution found.`);
  }

  const model = solver.model();

  const xCoord = +model.eval(vars["X"].x).toString();
  const yCoord = +model.eval(vars["X"].y).toString();

  return `${xCoord},${yCoord}`;
}

const instructions = parse(txt);

const result = await solveWithZ3(instructions);

console.log(result);
