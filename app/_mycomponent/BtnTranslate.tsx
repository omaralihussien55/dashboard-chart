"use client"

import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "@/redux/hooks"
import { changeLang } from "@/redux/slices/langSlice"
import { RootState } from "@/redux/store"
import { useTranslation } from "react-i18next"

export default function BtnTranslate() {
  const { t, i18n } = useTranslation("common")
  const dispatch = useAppDispatch()
  const { lang } = useAppSelector((state: RootState) => state.lang)

  // ✅ أول ما الكومبوننت يشتغل يقرأ من localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem("lang") as "en" | "ar" | null
    if (savedLang && savedLang !== lang) {
      dispatch(changeLang(savedLang))
      i18n.changeLanguage(savedLang)
      document.documentElement.lang = savedLang
      document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr"
    }
  }, [])

  const toggleLang = () => {
    const newLang = lang === "en" ? "ar" : "en"

    // ✅ خزّن اللغة الجديدة
    localStorage.setItem("lang", newLang)

    // ✅ حدث Redux + i18n + الاتجاه
    dispatch(changeLang(newLang))
    i18n.changeLanguage(newLang)
    document.documentElement.lang = newLang
    document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr"
  }

  return (
    <div className="flex gap-2 mt-4">
      <button
        onClick={toggleLang}
        className="px-3 py-1 bg-green-500 text-white rounded"
      >
        {t("lang")}
      </button>
    </div>
  )
}
