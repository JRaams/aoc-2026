const txt = await Bun.stdin.text();

type Instruction =
  | { type: "at"; x: number; y: number }
  | { type: "from"; dx: number; dy: number; ref: string }
  | { type: "between"; refA: string; refB: string };

type Instructions = Map<string, Instruction>;

function parse(input: string): Instructions {
  const registry: Instructions = new Map();
  const lines = input.trim().split("\n");

  for (const line of lines) {
    const [subject, ...rest] = line.split(" is ");
    const description = rest.join(" is ");

    // "X is at 123,456"
    if (description.startsWith("at")) {
      const [x, y] = description.replace("at ", "").split(",").map(Number);
      registry.set(subject, { type: "at", x, y });
      continue;
    }

    // "Y is -2,+8 from X"
    if (description.includes("from")) {
      const [offset, ref] = description.split(" from ");
      const [dx, dy] = offset.split(",").map(Number);
      registry.set(subject, { type: "from", dx, dy, ref });
      continue;
    }

    // "Z is between X and Y"
    if (description.startsWith("between")) {
      const [refA, refB] = description.replace("between ", "").split(" and ");
      registry.set(subject, { type: "between", refA, refB });
    }
  }

  return registry;
}

type Coordinate = { x: number; y: number };

function resolve(name: string, instructions: Instructions): Coordinate {
  const instruction = instructions.get(name);
  if (!instruction) throw new Error(`Location ${name} is undefined`);

  let result: Coordinate;

  switch (instruction.type) {
    case "at": {
      result = { x: instruction.x, y: instruction.y };
      break;
    }

    case "from": {
      const base = resolve(instruction.ref, instructions);
      result = {
        x: base.x + instruction.dx,
        y: base.y + instruction.dy,
      };
      break;
    }

    case "between": {
      const a = resolve(instruction.refA, instructions);
      const b = resolve(instruction.refB, instructions);
      result = {
        x: (a.x + b.x) / 2,
        y: (a.y + b.y) / 2,
      };
      break;
    }
  }

  return result;
}

const instructions = parse(txt);

const shovel = resolve("SHOVEL", instructions);

console.log(shovel.x + "," + shovel.y);
