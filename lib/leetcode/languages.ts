import { LANGUAGE_SLUGS, languageLogoUrl, type LanguageLogo } from "../github/languages";






const ALIASES: Record<string, string> = {
  python3: "python",
  "c++": "cpp",
  golang: "go",
};

const NON_LOGO = new Set(["mysql", "mssql", "oracle", "postgresql", "database"]);

function normalize(name: string): string {
  const key = name.toLowerCase();
  return ALIASES[key] ?? key;
}

export function logoSlugFor(name: string): string | null {
  const norm = normalize(name);
  if (NON_LOGO.has(norm)) return null;
  return LANGUAGE_SLUGS[norm] ?? null;
}



export function topLanguageLogo(rankedNames: string[]): LanguageLogo | null {
  const top = rankedNames[0];
  const slug = top ? logoSlugFor(top) : null;
  return slug ? { name: top, slug } : null;
}

export { languageLogoUrl };
