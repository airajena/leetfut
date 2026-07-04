import { normalizeCountry } from "./countries";









export function pickFlag(
  override: string | null | undefined,
  leetcode: string | null | undefined,
): string | null {
  return normalizeCountry(override) ?? normalizeCountry(leetcode);
}
