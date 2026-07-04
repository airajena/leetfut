







const COUNTRY: Record<string, string> = {
  "united states": "us", "united states of america": "us", usa: "us", america: "us",
  "united kingdom": "gb", uk: "gb", britain: "gb", "great britain": "gb",
  england: "eng", scotland: "sct", wales: "wls", "northern ireland": "nir",
  canada: "ca", germany: "de", france: "fr", india: "in",
  china: "cn", japan: "jp", brazil: "br", russia: "ru", "russian federation": "ru",
  netherlands: "nl", spain: "es", italy: "it", australia: "au", sweden: "se", poland: "pl",
  ukraine: "ua", singapore: "sg", "south korea": "kr", korea: "kr", "republic of korea": "kr",
  switzerland: "ch", finland: "fi", norway: "no", denmark: "dk", ireland: "ie", austria: "at",
  belgium: "be", portugal: "pt", argentina: "ar", mexico: "mx",
  "czech republic": "cz", czechia: "cz", romania: "ro", greece: "gr", turkey: "tr", "türkiye": "tr",
  israel: "il", indonesia: "id", "new zealand": "nz", "south africa": "za", nigeria: "ng", egypt: "eg",
  pakistan: "pk", bangladesh: "bd", vietnam: "vn", "viet nam": "vn", thailand: "th", philippines: "ph",
  malaysia: "my", "hong kong": "hk", taiwan: "tw", colombia: "co", chile: "cl", peru: "pe", venezuela: "ve",
  hungary: "hu", bulgaria: "bg", serbia: "rs", croatia: "hr", slovakia: "sk", slovenia: "si",
  lithuania: "lt", latvia: "lv", estonia: "ee", iceland: "is", luxembourg: "lu", belarus: "by",
  kazakhstan: "kz", "saudi arabia": "sa", "united arab emirates": "ae", uae: "ae", qatar: "qa",
  iran: "ir", iraq: "iq", morocco: "ma", kenya: "ke", ghana: "gh", ethiopia: "et", tunisia: "tn",
  algeria: "dz", "sri lanka": "lk", nepal: "np", cambodia: "kh", myanmar: "mm", ecuador: "ec",
  uruguay: "uy", "costa rica": "cr", cuba: "cu", "dominican republic": "do", guatemala: "gt",
  bolivia: "bo", paraguay: "py", armenia: "am", azerbaijan: "az", cyprus: "cy", malta: "mt", moldova: "md",
};

export function countryFromName(name: string | null | undefined): string | null {
  if (!name) return null;
  const clean = name.toLowerCase().trim();
  return COUNTRY[clean] ?? null;
}




export function countryForLogin(countryName: string | null | undefined): string | null {
  return countryFromName(countryName);
}
