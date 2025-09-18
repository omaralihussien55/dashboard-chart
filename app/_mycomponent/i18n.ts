import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"

// ملفات الترجمة
import en from "@/public/locales/en/common.json"
import ar from "@/public/locales/ar/common.json"

if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector) // يكشف لغة المتصفح
    .use(initReactI18next) // يربط React
    .init({
      fallbackLng: "en",
      supportedLngs: ["en", "ar"],
      debug: process.env.NODE_ENV === "development",
      interpolation: {
        escapeValue: false,
      },
      
      resources: {
        en: { common: en },
        ar: { common: ar },
      },
    })
}

export default i18n
