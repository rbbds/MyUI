/**
 * Merges the texts of a component: defaults, then `labels`, then texts that are a prop of their own, such as
 * `label` (the name of the component). Only defined values override.
 */
export function mergeLabels<T extends object>(defaults: T, labels?: Partial<T>, own?: Partial<T>): T {
  const out = { ...defaults } as T;
  for (const source of [labels, own]) {
    if (!source) continue;
    for (const key of Object.keys(source) as Array<keyof T>) {
      if (source[key] !== undefined) out[key] = source[key] as T[keyof T];
    }
  }
  return out;
}
