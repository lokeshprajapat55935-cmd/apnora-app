import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"

import en from "@/locales/en/common.json"
import hi from "@/locales/hi/common.json"
import hinglish from "@/locales/hinglish/common.json"

const resources = {
  en: { common: en },
  hi: { common: hi },
  hinglish: { common: hinglish },
}

const savedLang =
  typeof window !== "undefined" ? localStorage.getItem("apnora-lang") : null

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    resources,
    ...(savedLang ? { lng: savedLang } : {}),
    fallbackLng: "en",
    defaultNS: "common",
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
      lookupLocalStorage: "apnora-lang",
    },
  })

export default i18n
