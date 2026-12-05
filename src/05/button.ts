export function press(value: number, button: string): number {
  const trimmed = button.slice(1, -1);

  if (trimmed === "bksp") {
    const str = value.toString();
    return Number(str.slice(0, -1));
  } else if (trimmed === "oct") {
    return Number(value.toString(8));
  } else if (trimmed.includes("->")) {
    const str = value.toString();
    const [a, b] = trimmed.split("->");
    return Number(str.replaceAll(a, b));
  } else if (trimmed.startsWith("/")) {
    const A = Number(trimmed.slice(1));
    return Math.floor(value / A);
  } else if (trimmed.startsWith("*")) {
    const A = Number(trimmed.slice(1));
    return value * A;
  } else {
    return Number(value + trimmed);
  }
}
