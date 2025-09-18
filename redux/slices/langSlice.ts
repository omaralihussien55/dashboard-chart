// store/slices/langSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit"

type LangState = {
  lang: "en" | "ar"
  dir: "ltr" | "rtl"
}

const initialState: LangState = {
  lang: "en",
  dir: "ltr",
}

const langSlice = createSlice({
  name: "lang",
  initialState,
  reducers: {
    changeLang: (state, action: PayloadAction<"en" | "ar">) => {
      state.lang = action.payload
      state.dir = action.payload === "ar" ? "rtl" : "ltr"
    },
  },
})

export const { changeLang } = langSlice.actions
export default langSlice.reducer
