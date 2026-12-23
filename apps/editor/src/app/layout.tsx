import type { Metadata, Viewport } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import type { ReactNode } from 'react'
import { uiLocale } from '@/i18n'
import '@/ui/app.css'

export const metadata: Metadata = { title: 'ProSeller', robots: { index: false, follow: false } }
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

export default async function Root({ children }: { children: ReactNode }) {
  const locale = await uiLocale()
  return (
    <html lang={locale}>
      <head>
        <link rel="stylesheet" href="/_s/fonts/inter.css" precedence="default" />
        <link rel="stylesheet" href="/_s/fonts/ibm-plex-sans-thai.css" precedence="default" />
      </head>
      <body><NextIntlClientProvider locale={locale} messages={await getMessages()}>{children}</NextIntlClientProvider></body>
    </html>
  )
}
