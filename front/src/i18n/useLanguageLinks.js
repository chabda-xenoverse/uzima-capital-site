import { useLocation } from "react-router-dom";
import { LANGUAGES, LANG_CODES } from "./languages.js";
import { localePath } from "./localePath.js";

/**
 * Pour le sélecteur de langue : renvoie, pour chaque langue, le lien vers
 * la MÊME page dans cette langue (ex: depuis "/es/vision", renvoie un lien
 * "/ar/vision" pour l'arabe, "/vision" pour le français).
 */
export function useLanguageLinks() {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);
  const rest =
    segments.length > 0 && LANG_CODES.includes(segments[0])
      ? segments.slice(1)
      : segments;
  const basePath = rest.length ? "/" + rest.join("/") : "/";

  return LANGUAGES.map((language) => ({
    ...language,
    href: localePath(language.code, basePath),
  }));
}
