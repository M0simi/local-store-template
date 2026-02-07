"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { storeConfig, t } from "@/lib/store-config"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const pathname = usePathname()
  const { locale, toggleLocale } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isEn = locale === "en"

  const navLinks = [
    { href: "/", label: t(storeConfig.ui.home, locale) },
    { href: "/products", label: t(storeConfig.ui.products, locale) },
    { href: "/contact", label: t(storeConfig.ui.contact, locale) },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">
              {t(storeConfig.name, locale).charAt(0)}
            </span>
          </div>
          <span className={`text-xl text-foreground ${isEn ? "font-serif" : "font-sans font-bold"}`}>
            {t(storeConfig.name, locale)}
          </span>
        </Link>

        {/* Desktop Navigation + Language Toggle */}
        <div className="hidden items-center gap-1 md:flex">
          <nav className="flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-4 py-2 text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mx-2 h-5 w-px bg-border" />
          <button
            type="button"
            onClick={toggleLocale}
            className="rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
            aria-label={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}
          >
            {locale === "ar" ? "EN" : "AR"}
          </button>
        </div>

        {/* Mobile: Language Toggle + Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleLocale}
            className="rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
            aria-label={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}
          >
            {locale === "ar" ? "EN" : "AR"}
          </button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-md text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={t(storeConfig.ui.toggleMenu, locale)}
          >
            {mobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="8" x2="20" y2="8" />
                <line x1="4" y1="16" x2="20" y2="16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="border-t border-border px-4 pb-4 md:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-1 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "rounded-md px-4 py-3 text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
