"use client"

import { useState } from "react"
import { storeConfig, t } from "@/lib/store-config"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

export function ProductGrid() {
  const [activeCategoryId, setActiveCategoryId] = useState("all")
  const { locale } = useLanguage()
  const isEn = locale === "en"

  const filteredProducts =
    activeCategoryId === "all"
      ? storeConfig.products
      : storeConfig.products.filter((p) => p.categoryId === activeCategoryId)

  return (
    <>
      {/* Category Filter */}
      <div className="mb-8 flex flex-wrap gap-2">
        {storeConfig.categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategoryId(cat.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              activeCategoryId === cat.id
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground",
            )}
          >
            {t(cat.label, locale)}
          </button>
        ))}
      </div>

      {/* Products */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <div
            key={product.name.en}
            className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md"
          >
            <div>
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="min-w-0 font-semibold text-card-foreground">
                  {t(product.name, locale)}
                </h3>
                {t(product.badge, locale) && (
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium",
                      product.badge.en === "New"
                        ? "bg-primary/10 text-primary"
                        : "bg-accent text-accent-foreground",
                    )}
                  >
                    {t(product.badge, locale)}
                  </span>
                )}
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t(product.description, locale)}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
              <span className="text-xl font-bold text-foreground" dir="ltr">
                {isEn
                  ? `${t(storeConfig.currency, locale)}${product.price.toFixed(2)}`
                  : `${product.price.toFixed(2)} ${t(storeConfig.currency, locale)}`}
              </span>
              <a
                href={`https://wa.me/${storeConfig.whatsapp}?text=${encodeURIComponent(`${t(storeConfig.ui.orderItem, locale)} ${t(product.name, locale)}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                {t(storeConfig.ui.order, locale)}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-muted-foreground">
            {t(storeConfig.ui.noProducts, locale)}
          </p>
        </div>
      )}
    </>
  )
}
