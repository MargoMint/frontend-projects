export default function parseOptions(
  input: string,
): { title: string; weight: number }[] {
  return input
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line)
    .map((line) => {
      const match = line.match(/^(.+),\s*(\d+)$/);
      if (!match) return null;

      const [, title, weightString] = match;
      const weight = Number(weightString);

      return { title, weight };
    })
    .filter(
      (option): option is { title: string; weight: number } => option !== null,
    );
}
