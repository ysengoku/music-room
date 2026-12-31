export function fieldLabel(label: string, error?: string) {
  return error ? `${label}, ${error}` : label;
}
