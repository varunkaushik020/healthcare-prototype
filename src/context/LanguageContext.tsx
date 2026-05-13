import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { LANG_LABELS, STRINGS, type LangCode } from "../i18n/strings";

type LanguageContextValue = {
  lang: LangCode;
  setLang: (code: LangCode) => void;
  heroSub: string;
  langAnnouncement: string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>("en");
  const [langAnnouncement, setLangAnnouncement] = useState("");

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en-US" : lang;
  }, [lang]);

  const setLang = useCallback((code: LangCode) => {
    setLangState(code);
    const label = LANG_LABELS[code];
    setLangAnnouncement(STRINGS[code].langAnnouncement(label));
  }, []);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      heroSub: STRINGS[lang].heroSub,
      langAnnouncement,
    }),
    [lang, setLang, langAnnouncement]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
