"use client"

import Link from "next/link"
import { storeConfig, t } from "@/lib/store-config"
import { useLanguage } from "@/lib/language-context"

export function SiteFooter() {
  const { locale } = useLanguage()
  const isEn = locale === "en"

  const navLinks = [
    { href: "/", label: t(storeConfig.ui.home, locale) },
    { href: "/products", label: t(storeConfig.ui.products, locale) },
    { href: "/contact", label: t(storeConfig.ui.contact, locale) },
  ]

  return (
    <footer className="border-t border-border bg-foreground text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">
                  {t(storeConfig.name, locale).charAt(0)}
                </span>
              </div>
              <span className={`text-xl ${isEn ? "font-serif" : "font-sans font-bold"}`}>
                {t(storeConfig.name, locale)}
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed opacity-70">
              {t(storeConfig.shortDescription, locale)}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className={`mb-4 text-sm font-semibold opacity-60 ${isEn ? "uppercase tracking-wider" : ""}`}
            >
              {t(storeConfig.ui.quickLinks, locale)}
            </h3>
            <nav className="flex flex-col gap-2" aria-label="Footer navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm opacity-70 transition-opacity hover:opacity-100"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Hours */}
          <div>
            <h3
              className={`mb-4 text-sm font-semibold opacity-60 ${isEn ? "uppercase tracking-wider" : ""}`}
            >
              {t(storeConfig.ui.workingHours, locale)}
            </h3>
            <div className="flex flex-col gap-2">
              {storeConfig.hours.map((schedule) => (
                <div
                  key={schedule.day.en}
                  className="flex items-center justify-between gap-4 text-sm"
                >
                  <span className="opacity-70">{t(schedule.day, locale)}</span>
                  <span className="shrink-0 font-medium" dir="ltr">
                    {t(schedule.time, locale)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Social + Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 md:flex-row">
          <p className="text-sm opacity-50">
            {new Date().getFullYear()} {t(storeConfig.name, locale)}.{" "}
            {t(storeConfig.ui.allRightsReserved, locale)}.
          </p>
          <div className="flex items-center gap-4">
            {storeConfig.social.instagram && (
              <a
                href={storeConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-50 transition-opacity hover:opacity-100"
                aria-label="Instagram"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            )}
            {storeConfig.social.facebook && (
              <a
                href={storeConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-50 transition-opacity hover:opacity-100"
                aria-label="Facebook"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            )}
            {storeConfig.social.tiktok && (
              <a
                href={storeConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-50 transition-opacity hover:opacity-100"
                aria-label="TikTok"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1 0-5.78 2.92 2.92 0 0 1 .88.13V9.01a6.28 6.28 0 0 0-.88-.07 6.29 6.29 0 0 0 0 12.58 6.29 6.29 0 0 0 6.29-6.29V8.83a8.15 8.15 0 0 0 3.81.96V6.69z" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
