// Small deterministic string hash (djb2) — used only to derive a stable
// localStorage key for a generated plan's checklist state, not for security.
export function hashString(input: string): string {
  let hash = 5381;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 33) ^ input.charCodeAt(i);
  }
  return (hash >>> 0).toString(36);
}
