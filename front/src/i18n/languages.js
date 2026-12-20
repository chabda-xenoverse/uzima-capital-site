// Langues du site. Alignées sur ce que le vrai site uzimacapital.com propose
// déjà (voir son sélecteur de langue) : français (par défaut, à la racine
// des URLs, sans préfixe), anglais, espagnol, portugais, arabe. Ce sont les
// langues officielles les plus parlées à travers le continent africain
// (Afrique francophone / anglophone / lusophone / hispanophone pour la
// Guinée équatoriale / le Maghreb et le monde arabophone).
export const LANGUAGES = [
  { code: "fr", label: "Français", dir: "ltr" },
  { code: "en", label: "English", dir: "ltr" },
  { code: "es", label: "Español", dir: "ltr" },
  { code: "pt", label: "Português", dir: "ltr" },
  { code: "ar", label: "العربية", dir: "rtl" },
];

export const DEFAULT_LANG = "fr";

export const LANG_CODES = LANGUAGES.map((language) => language.code);

export function getLanguageMeta(code) {
  return LANGUAGES.find((language) => language.code === code) ?? LANGUAGES[0];
}
