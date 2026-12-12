import hindi from "./hi.json";

export type Language = "en" | "hi";
const catalogue: Record<string, string> = hindi;
export function normaliseText(value: string) {
  return value.replace(/\s+/g, " ").trim();
}
const english = new Map(
  Object.entries(catalogue).map(([source, translated]) => [translated, source]),
);
const sourceByCase = new Map(
  Object.keys(catalogue).map((source) => [source.toLowerCase(), source]),
);

/** Translate UI copy only; URLs, input values and product screenshots stay intact. */
export function translate(value: string, language: Language): string {
  const key = normaliseText(value);
  if (!key) return value;
  const source =
    english.get(key) ||
    (language === "hi" ? sourceByCase.get(key.toLowerCase()) : undefined) ||
    key;
  let result = language === "hi" ? catalogue[source] : source;
  if (!result && language === "hi") {
    const plan = /^Explore the (.+) plan\.$/.exec(source);
    const address = /^Create (.+\.kemisto\.com)$/.exec(source);
    if (plan)
      result = `${translate(plan[1], language)} प्लान के बारे में जानें।`;
    if (address) result = `${address[1]} के लिए वेबसाइट बनाएँ`;
  }
  if (!result || result === key) return value;
  return `${/^\s/.test(value) ? " " : ""}${result}${/\s$/.test(value) ? " " : ""}`;
}
