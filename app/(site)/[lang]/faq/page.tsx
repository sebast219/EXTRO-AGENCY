import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import SiteChrome from '@/components/home/SiteChrome'
import HomeFaq from '@/components/home/HomeFaq'
import { alternatesFor, absoluteUrl, isLocale } from '@/lib/i18n/config'
import { socialMeta } from '@/lib/seo/social'
import { safeJsonLd } from '@/lib/seo/json-ld'
import { faqSchema } from '@/lib/seo/schema'

/**
 * Todas las preguntas frecuentes. La home muestra solo las clave y enlaza aquí;
 * esta página conserva el contenido completo para buscadores y motores de IA.
 * CSP nonce (proxy.ts): ver el comentario equivalente en layout.tsx.
 */
export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const title = lang === 'en' ? 'FAQ · EXTRO' : 'Preguntas frecuentes · EXTRO'
  const description =
    lang === 'en'
      ? 'Price, timelines, code ownership, support and scope changes: how working with EXTRO on custom software goes.'
      : 'Precio, tiempos, propiedad del código, soporte y cambios de alcance: cómo es trabajar con EXTRO en software a medida.'
  return {
    title,
    description,
    alternates: alternatesFor('/faq', lang),
    ...socialMeta({ title, description, url: absoluteUrl('/faq', lang), lang }),
    robots: { index: true, follow: true },
  }
}

export default async function FaqPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  return (
    <SiteChrome lang={lang}>
      <div style={{ paddingTop: 60 }}>
        <HomeFaq lang={lang} scope="all" />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(lang, 'all')) }}
      />
    </SiteChrome>
  )
}
