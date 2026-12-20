import { createContext, useContext, useEffect } from "react";
import { Outlet, useParams } from "react-router-dom";
import { LANGUAGES, DEFAULT_LANG, LANG_CODES, getLanguageMeta } from "./languages.js";

const LangContext = createContext(DEFAULT_LANG);

/**
 * Langue active de la page courante (ex: "fr", "en", "es", "pt", "ar").
 * À appeler depuis n'importe quel composant rendu sous <LangLayout/>.
 */
export function useLang() {
  return useContext(LangContext);
}

/**
 * Enveloppe chaque arbre de routes (routes françaises à la racine, et
 * routes "/:lang" pour les autres langues). Lit le paramètre d'URL `lang`
 * s'il existe, retombe sur le français sinon ou si le code est inconnu,
 * fournit la langue via le contexte à toute la page, et pose `lang`/`dir`
 * sur <html> (accessibilité, SEO, et déclenche les styles RTL pour l'arabe).
 */
export function LangLayout() {
  const { lang: langParam } = useParams();
  const lang = LANG_CODES.includes(langParam) ? langParam : DEFAULT_LANG;
  const meta = getLanguageMeta(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
  }, [lang, meta.dir]);

  return (
    <LangContext.Provider value={lang}>
      <Outlet />
    </LangContext.Provider>
  );
}

export { LANGUAGES };
