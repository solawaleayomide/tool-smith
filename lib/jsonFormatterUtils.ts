export function formatJson(input: string) {
  return JSON.stringify(JSON.parse(input), null, 2);
}

export function minifyJson(input: string) {
  return JSON.stringify(JSON.parse(input));
}
