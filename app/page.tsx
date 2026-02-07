"use client"

import Image from "next/image"
import Link from "next/link"
import { storeConfig, t } from "@/lib/store-config"
import { useLanguage } from "@/lib/language-context"

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

function HeroSection() {
  const { locale } = useLanguage()
  const isEn = locale === "en"

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-store.jpg"
          alt={`${t(storeConfig.name, locale)}`}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>
      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center md:px-6 md:py-36 lg:py-44">
        <span
          className={`mb-4 inline-block rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-xs font-medium text-primary-foreground backdrop-blur-sm ${isEn ? "uppercase tracking-widest" : ""}`}
        >
          {t(storeConfig.tagline, locale)}
        </span>
        <h1
          className={`max-w-3xl text-balance text-4xl text-primary-foreground md:text-5xl lg:text-6xl ${isEn ? "font-serif" : "font-sans font-bold"}`}
        >
          {t(storeConfig.name, locale)}
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/80 md:text-lg">
          {t(storeConfig.description, locale)}
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t(storeConfig.ui.browseProducts, locale)}
            <ArrowIcon className="rtl:rotate-180" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/30 bg-transparent px-6 py-3 text-sm font-semibold text-primary-foreground backdrop-blur-sm transition-colors hover:bg-primary-foreground/10"
          >
            {t(storeConfig.ui.visitUs, locale)}
          </Link>
        </div>
      </div>
    </section>
  )
}

function FeaturesSection() {
  const { locale } = useLanguage()

  return (
    <section className="border-b border-border py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {storeConfig.features.map((feature) => (
            <div
              key={feature.title.en}
              className="flex flex-col items-center text-center md:items-start md:text-start"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <div className="h-2.5 w-2.5 rounded-full bg-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {t(feature.title, locale)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t(feature.description, locale)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PopularProductsSection() {
  const { locale } = useLanguage()
  const isEn = locale === "en"
  const popular = storeConfig.products
    .filter((p) => p.badge.en === "Popular")
    .slice(0, 3)

  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span
              className={`text-sm font-medium text-primary ${isEn ? "uppercase tracking-wider" : ""}`}
            >
              {t(storeConfig.ui.favorites, locale)}
            </span>
            <h2
              className={`mt-1 text-3xl text-foreground md:text-4xl ${isEn ? "font-serif" : "font-sans font-bold"}`}
            >
              {t(storeConfig.ui.popularPicks, locale)}
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            {t(storeConfig.ui.viewAll, locale)}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="rtl:rotate-180"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((product) => (
            <div
              key={product.name.en}
              className="group rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-semibold text-card-foreground">
                    {t(product.name, locale)}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {t(product.description, locale)}
                  </p>
                </div>
                {t(product.badge, locale) && (
                  <span className="shrink-0 rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
                    {t(product.badge, locale)}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xl font-bold text-foreground" dir="ltr">
                  {isEn
                    ? `${t(storeConfig.currency, locale)}${product.price.toFixed(2)}`
                    : `${product.price.toFixed(2)} ${t(storeConfig.currency, locale)}`}
                </span>
                <a
                  href={`https://wa.me/${storeConfig.whatsapp}?text=${encodeURIComponent(`${t(storeConfig.ui.interestedIn, locale)} ${t(product.name, locale)}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  {t(storeConfig.ui.orderWhatsApp, locale)}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  const { locale } = useLanguage()
  const isEn = locale === "en"
  const whatsappUrl = `https://wa.me/${storeConfig.whatsapp}?text=${encodeURIComponent(t(storeConfig.whatsappMessage, locale))}`

  return (
    <section className="bg-primary py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 text-center md:px-6">
        <h2
          className={`text-3xl text-primary-foreground md:text-4xl ${isEn ? "font-serif" : "font-sans font-bold"}`}
        >
          {t(storeConfig.ui.readyToOrder, locale)}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-primary-foreground/80">
          {t(storeConfig.ui.readyToOrderDesc, locale)}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary-foreground px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-primary-foreground/90"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            {t(storeConfig.ui.chatWhatsApp, locale)}
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/30 bg-transparent px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            {t(storeConfig.ui.seeLocation, locale)}
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <PopularProductsSection />
      <CTASection />
    </>
  )
}
