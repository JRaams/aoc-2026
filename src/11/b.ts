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
        .split(" ");

      let op: Operation;
      if (opSymbol === "+") {
        op = { type: "add", x: Number(v2) };
      } else {
        op = { type: "sub", x: Number(v1) };
      }

      let condition: Condition | undefined;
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

type Interval = { min: number; max: number };

function mergeIntervals(intervals: Interval[]): Interval[] {
  const sorted = intervals.sort((a, b) => a.min - b.min);
  const merged: Interval[] = [];

  for (const { min, max } of sorted) {
    const last = merged.at(-1);

    if (last === undefined || min > last.max + 1) {
      merged.push({ min, max });
    } else {
      last.max = Math.max(last.max, max);
    }
  }

  return merged;
}

function calculateTotalPossibilities(
  exprs: Instruction[],
  targetValue: number,
): number {
  let intervals: Interval[] = [{ min: targetValue, max: targetValue }];

  for (let i = 0; i < exprs.length; i++) {
    const nextIntervals: Interval[] = [];
    const { op, condition } = exprs[i];
    const { type, x } = op;

    for (const { min, max } of intervals) {
      // Path 1: instruction was executed
      const executed: Interval =
        type === "add"
          ? { min: min - x, max: max - x }
          : { min: x - max, max: x - min };

      if (condition?.lt) {
        executed.max = Math.min(executed.max, condition.y - 1);
      } else if (condition) {
        executed.min = Math.max(executed.min, condition.y + 1);
      }

      if (executed.min <= executed.max) {
        nextIntervals.push(executed);
      }

      // Path 2: conditional instruction was skipped
      if (condition) {
        const skipped: Interval = condition.lt
          ? { min: Math.max(min, condition.y), max }
          : { min, max: Math.min(max, condition.y) };

        if (skipped.min <= skipped.max) {
          nextIntervals.push(skipped);
        }
      }
    }

    intervals = mergeIntervals(nextIntervals);
  }

  let total = 0;

  intervals.forEach(({ min, max }) => {
    const diff = max - min + 1;
    total += diff;
  });

  return total;
}

const exprs = parse(txt);

exprs.reverse();

const result = calculateTotalPossibilities(exprs, 2026);

console.log(result);
