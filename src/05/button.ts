export function press(value: number, button: string): number {
  const trimmed = button.slice(1, -1);

  if (trimmed === "bksp") {
    return Math.floor(value / 10);
  }

  if (trimmed === "oct") {
    return Number(value.toString(8));
  }

  if (trimmed.includes("->")) {
    const str = value.toString();
    const [a, b] = trimmed.split("->");
    return Number(str.replaceAll(a, b));
  }

  if (trimmed.startsWith("/")) {
    const A = Number(trimmed.slice(1));
    return Math.floor(value / A);
  }

  if (trimmed.startsWith("*")) {
    const A = Number(trimmed.slice(1));
    return value * A;
  }

  return Number(value + trimmed);
}
