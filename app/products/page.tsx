import type { Metadata } from "next"
import { storeConfig } from "@/lib/store-config"
import { ProductGrid } from "@/components/product-grid"

export const metadata: Metadata = {
  title: "Products",
  description: `Browse our full selection of products at ${storeConfig.name}. ${storeConfig.shortDescription}`,
}

export default function ProductsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="border-b border-border bg-secondary py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">
            What we offer
          </span>
          <h1 className="mt-2 font-serif text-3xl text-foreground md:text-4xl lg:text-5xl">
            Our Products
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
            {storeConfig.shortDescription}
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
