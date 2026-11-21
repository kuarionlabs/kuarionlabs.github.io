import { createContext, useContext } from "react";
import type { Copy, Lang } from "./copy";

export interface LangState {
  lang: Lang;
  t: Copy;
  setLang: (lang: Lang) => void;
}

export const LangContext = createContext<LangState | null>(null);

export function useLang(): LangState {
  const state = useContext(LangContext);
  if (!state) throw new Error("useLang precisa estar dentro do LangProvider");
  return state;
}
