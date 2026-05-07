export function getUniqueTitle(
  title: string,
  existingTitles: Set<string>,
): string {
  if (!existingTitles.has(title)) return title;

  let counter = 1;
  while (existingTitles.has(`${title} (${counter})`)) {
    counter++;
  }

  return `${title} (${counter})`;
}
