import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { IS_CRAWLER } from "../lib/motion";
import { LangContext } from "./context";
import { COPY, type Lang } from "./copy";

const STORAGE_KEY = "kuarion-lang";

function isLang(value: unknown): value is Lang {
  return value === "pt" || value === "en";
}

/**
 * Escolha salva > idioma do navegador (português vira PT, o resto vira inglês dos EUA).
 * Robôs de busca sempre recebem português, o idioma do conteúdo indexado.
 * Nada disso toca na URL.
 */
function detect(): Lang {
  if (IS_CRAWLER) return "pt";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    // armazenamento bloqueado: segue só com o idioma do navegador
  }
  const preferred = navigator.languages?.[0] ?? navigator.language ?? "pt";
  return preferred.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detect);
  const t = COPY[lang];

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // sem armazenamento, vale só nesta visita
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t.meta.description);
  }, [t]);

  const value = useMemo(() => ({ lang, t, setLang }), [lang, t, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}
