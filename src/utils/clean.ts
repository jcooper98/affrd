export function removeUndefinedDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    const arr = (value as unknown[])
      .map((v) => removeUndefinedDeep(v))
      .filter((v) => v !== undefined);
    return arr as unknown as T;
  }
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, v]) => v !== undefined)
      .map(([k, v]) => [k, removeUndefinedDeep(v)] as const);
    return Object.fromEntries(entries) as unknown as T;
  }
  return value;
}


