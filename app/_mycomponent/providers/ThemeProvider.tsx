"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider, type ThemeProviderProps } from "next-themes"
import { I18nextProviders } from "./I18nProvider"
import StoreProvider from "./StoreReduxProvider"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return   <StoreProvider >
  <NextThemesProvider {...props}>
    <I18nextProviders>
             {children}
    </I18nextProviders>
    </NextThemesProvider>
  </StoreProvider>
}
