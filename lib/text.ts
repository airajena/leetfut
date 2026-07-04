





export function deEmDash(input: string): string {
  let seen = false;
  return input
    .replace(/\s*(—|--)\s*/g, () => {
      if (!seen) {
        seen = true;
        return ": ";
      }
      return ", ";
    })
    .trim();
}
