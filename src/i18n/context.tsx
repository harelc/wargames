import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { Locale, UIStrings, NationStrings, RelationshipStrings, ScenarioStrings } from "./types";
import * as en from "./en";
import * as he from "./he";

interface I18nContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (l: Locale) => void;
  t: UIStrings;
  nation: (id: string) => NationStrings;
  rel: (source: string, target: string, layer: string) => RelationshipStrings | null;
  scenario: (id: string) => ScenarioStrings | null;
}

const locales: Record<Locale, {
  ui: UIStrings;
  nations: Record<string, NationStrings>;
  relationships: Record<string, RelationshipStrings>;
  scenarios: Record<string, ScenarioStrings>;
}> = { en, he };

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const saved = localStorage.getItem("locale");
    return saved === "he" ? "he" : "en";
  });

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("locale", l);
  }, []);

  const data = locales[locale];
  const dir = locale === "he" ? "rtl" : "ltr";

  const nation = useCallback(
    (id: string): NationStrings =>
      data.nations[id] ?? { name: id, description: "" },
    [data]
  );

  const rel = useCallback(
    (source: string, target: string, layer: string): RelationshipStrings | null => {
      const key = `${source}:${target}:${layer}`;
      return data.relationships[key] ?? null;
    },
    [data]
  );

  const scenario = useCallback(
    (id: string): ScenarioStrings | null => data.scenarios[id] ?? null,
    [data]
  );

  return (
    <I18nContext.Provider value={{ locale, dir, setLocale, t: data.ui, nation, rel, scenario }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
