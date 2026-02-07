import React from "react"
import type { Metadata, Viewport } from "next"
import { DM_Sans, DM_Serif_Display, Cairo } from "next/font/google"

import "./globals.css"
import { storeConfig } from "@/lib/store-config"
import { LanguageProvider } from "@/lib/language-context"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
})

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
})

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
})

export const metadata: Metadata = {
  title: {
    default: `${storeConfig.name.ar} | ${storeConfig.name.en}`,
    template: `%s | ${storeConfig.name.ar}`,
  },
  description: storeConfig.description.ar,
}

export const viewport: Viewport = {
  themeColor: "#2d6a4f",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body
        className={`
          ${dmSans.variable}
          ${dmSerif.variable}
          ${cairo.variable}
          font-sans
          antialiased
        `}
      >
        <LanguageProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  )
}
