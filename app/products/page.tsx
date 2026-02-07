"use client"

import { storeConfig, t } from "@/lib/store-config"
import { useLanguage } from "@/lib/language-context"
import { ProductGrid } from "@/components/product-grid"

export default function ProductsPage() {
  const { locale } = useLanguage()
  const isEn = locale === "en"

  return (
    <>
      {/* Page Header */}
      <section className="border-b border-border bg-secondary py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <span
            className={`text-sm font-medium text-primary ${isEn ? "uppercase tracking-wider" : ""}`}
          >
            {t(storeConfig.ui.whatWeOffer, locale)}
          </span>
          <h1
            className={`mt-2 text-3xl text-foreground md:text-4xl lg:text-5xl ${isEn ? "font-serif" : "font-sans font-bold"}`}
          >
            {t(storeConfig.ui.ourProducts, locale)}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
            {t(storeConfig.shortDescription, locale)}
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <ProductGrid />
        </div>
      </section>
    </>
  )
}
