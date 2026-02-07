"use client"

import type React from "react"
import { storeConfig, t } from "@/lib/store-config"
import { useLanguage } from "@/lib/language-context"

function ContactInfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <div className="min-w-0">
        <h3 className="font-semibold text-foreground">{title}</h3>
        <div className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {children}
        </div>
      </div>
    </div>
  )
}

export default function ContactPage() {
  const { locale } = useLanguage()
  const isEn = locale === "en"
  const whatsappUrl = `https://wa.me/${storeConfig.whatsapp}?text=${encodeURIComponent(t(storeConfig.whatsappMessage, locale))}`

  return (
    <>
      {/* Page Header */}
      <section className="border-b border-border bg-secondary py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <span
            className={`text-sm font-medium text-primary ${isEn ? "uppercase tracking-wider" : ""}`}
          >
            {t(storeConfig.ui.getInTouch, locale)}
          </span>
          <h1
            className={`mt-2 text-3xl text-foreground md:text-4xl lg:text-5xl ${isEn ? "font-serif" : "font-sans font-bold"}`}
          >
            {t(storeConfig.ui.contactUs, locale)}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
            {t(storeConfig.ui.contactDesc, locale)}
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Contact Info */}
            <div className="flex flex-col gap-8">
              <ContactInfoCard
                title={t(storeConfig.ui.address, locale)}
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                }
              >
                <p>{t(storeConfig.address, locale)}</p>
              </ContactInfoCard>

              <ContactInfoCard
                title={t(storeConfig.ui.phone, locale)}
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                }
              >
                <a
                  href={`tel:${storeConfig.phone}`}
                  className="text-primary hover:underline"
                  dir="ltr"
                >
                  {storeConfig.phone}
                </a>
              </ContactInfoCard>

              <ContactInfoCard
                title={t(storeConfig.ui.emailLabel, locale)}
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                }
              >
                <a
                  href={`mailto:${storeConfig.email}`}
                  className="text-primary hover:underline"
                  dir="ltr"
                >
                  {storeConfig.email}
                </a>
              </ContactInfoCard>

              <ContactInfoCard
                title={t(storeConfig.ui.whatsapp, locale)}
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-primary">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                }
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {t(storeConfig.ui.sendMessage, locale)}
                </a>
              </ContactInfoCard>

              {/* Working Hours */}
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-4 font-semibold text-foreground">
                  {t(storeConfig.ui.workingHours, locale)}
                </h3>
                <div className="flex flex-col gap-3">
                  {storeConfig.hours.map((schedule) => (
                    <div
                      key={schedule.day.en}
                      className="flex items-center justify-between gap-4 text-sm"
                    >
                      <span className="text-muted-foreground">
                        {t(schedule.day, locale)}
                      </span>
                      <span className="shrink-0 font-medium text-foreground" dir="ltr">
                        {t(schedule.time, locale)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="flex flex-col gap-4">
              <div className="aspect-square w-full overflow-hidden rounded-xl border border-border lg:aspect-auto lg:h-full lg:min-h-[480px]">
                <iframe
                  src={storeConfig.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${t(storeConfig.name, locale)} - ${t(storeConfig.ui.address, locale)}`}
                  className="h-full w-full"
                />
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t(storeConfig.address, locale))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {t(storeConfig.ui.getDirections, locale)}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
