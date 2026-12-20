import { DEFAULT_LANG } from "./languages.js";

/**
 * Construit le chemin d'une page pour une langue donnée. Le français est à
 * la racine (pas de préfixe), les autres langues sont préfixées par leur
 * code (ex: "/es/vision"). `path` doit commencer par "/" (ex: "/", "/vision").
 */
export function localePath(lang, path) {
  if (lang === DEFAULT_LANG) return path;
  return path === "/" ? "/" + lang : "/" + lang + path;
}
