















const CDN_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";







const LOGO_URL_OVERRIDES: Record<string, string> = {
  "c-original": "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/c/c.png",
};



export const LANGUAGE_SLUGS: Record<string, string> = {
  javascript: "javascript-original",
  typescript: "typescript-original",
  python: "python-original",
  java: "java-original",
  c: "c-original",
  "c++": "cplusplus-original",
  cpp: "cplusplus-original",
  "c#": "csharp-original",
  csharp: "csharp-original",
  go: "go-original-wordmark", 
  rust: "rust-original",
  ruby: "ruby-original",
  php: "php-original",
  swift: "swift-original",
  kotlin: "kotlin-original",
  dart: "dart-original",
  scala: "scala-original",
  elixir: "elixir-original",
  haskell: "haskell-original",
  lua: "lua-original",
  r: "r-original",
  shell: "bash-original",
  vue: "vuejs-original",
  svelte: "svelte-original",
  html: "html5-original",
  css: "css3-original",
  scss: "sass-original",
  sass: "sass-original",
  clojure: "clojure-original",
  erlang: "erlang-original",
  perl: "perl-original",
  "objective-c": "objectivec-plain",
  zig: "zig-original",
  julia: "julia-original",
  ocaml: "ocaml-original",
  powershell: "powershell-original",
  dockerfile: "docker-original",
  "jupyter notebook": "jupyter-original",
  crystal: "crystal-original",
  solidity: "solidity-original",
  nim: "nim-original",
};




const NON_HEADLINE = new Set([
  
  "css", "scss", "sass", "less", "stylus", "postcss",
  
  "html", "xml", "svg", "pug", "haml", "ejs", "handlebars", "mustache", "liquid",
  
  "markdown", "mdx", "tex",
  
  "json", "yaml", "toml", "csv", "ini",
  
  "dockerfile", "makefile", "cmake",
]);



export const isHeadlineLanguage = (name: string): boolean => !NON_HEADLINE.has(name.toLowerCase());

export interface LanguageLogo {
  name: string; 
  slug: string; 
}





export function rankLanguages(repos: { language: string | null }[]): string[] {
  const counts = new Map<string, number>();
  for (const { language } of repos) {
    if (!language) continue;
    counts.set(language, (counts.get(language) ?? 0) + 1);
  }
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  return [
    ...sorted.filter(([name]) => isHeadlineLanguage(name)),
    ...sorted.filter(([name]) => !isHeadlineLanguage(name)),
  ].map(([name]) => name);
}


export function logoSlugFor(name: string): string | null {
  return LANGUAGE_SLUGS[name.toLowerCase()] ?? null;
}





export function topLanguageLogo(rankedNames: string[]): LanguageLogo | null {
  const top = rankedNames[0];
  const slug = top ? logoSlugFor(top) : null;
  return slug ? { name: top, slug } : null;
}




export function languageLogoUrl(slug: string): string {
  return LOGO_URL_OVERRIDES[slug] ?? `${CDN_BASE}/${slug.split("-")[0]}/${slug}.svg`;
}
