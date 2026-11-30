import { Metadata } from 'next'
import Image from 'next/image'
import { safeFetch } from '@/sanity/lib/client'
import { researchQuery } from '@/sanity/lib/queries'
import PageHeader from '@/components/PageHeader'
import { Link } from '@/i18n/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'

export const revalidate = 86400

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('research')
  return { title: t('title') }
}

export default async function PublicationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('research')

  const research = await safeFetch<any[]>(researchQuery)

  // Structured data for search engines: every publication title, by Armelle
  // Boussidan, on this page, so a search for an article title can land here (30 Nov 2026)
  const pageUrl = `https://www.armelleboussidan.com${locale === 'en' ? '' : `/${locale}`}/consulting/publications`
  const publicationsLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Publications — Armelle Boussidan',
    url: pageUrl,
    about: { '@id': 'https://www.armelleboussidan.com/#person' },
    hasPart: (research || []).map((item: any) => ({
      '@type': 'ScholarlyArticle',
      headline: item.title,
      name: item.title,
      author: [
        { '@type': 'Person', '@id': 'https://www.armelleboussidan.com/#person', name: 'Armelle Boussidan' },
        ...(item.coAuthors ? String(item.coAuthors).split(/,| and | et | y /).map((n: string) => n.trim()).filter(Boolean).map((name: string) => ({ '@type': 'Person', name })) : []),
      ],
      ...(item.year ? { datePublished: String(item.year) } : {}),
      ...(item.publication ? { isPartOf: { '@type': 'Periodical', name: item.publication } } : {}),
      ...(item.language ? { inLanguage: item.language } : {}),
      ...(item.link ? { sameAs: item.link } : {}),
      mainEntityOfPage: pageUrl,
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(publicationsLd) }} />
      <PageHeader
        title={t('title')}
        subtitle={t('subtitle')}
      />

      <div className="max-w-7xl mx-auto px-6 pb-24">
        <p className="font-sans font-light text-sm text-(--color-muted) leading-relaxed max-w-2xl mb-16">
          {t('intro')}
          <br />
          {t('fullTextHint')}
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16 lg:gap-20">

          {/* Publications — main column */}
          <section>
            <p className="text-[10px] uppercase tracking-[0.3em] text-(--color-gold) font-sans font-light mb-10">
              {t('publications')}
            </p>
            {research?.length ? (
              <div className="space-y-0">
                {research.map((item: any) => (
                  <div key={item._id} className="border-b border-(--color-border) py-6 flex flex-col sm:flex-row gap-4">
                    <div className="sm:w-16 shrink-0 text-[10px] uppercase tracking-[0.2em] font-sans text-(--color-gold) pt-1">
                      {item.year}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-start gap-3">
                        {item.link ? (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-serif text-lg font-light hover:text-(--color-gold) transition-colors duration-300"
                          >
                            {item.title}
                          </a>
                        ) : (
                          <h2 className="font-serif text-lg font-light">{item.title}</h2>
                        )}
                        {item.language && (
                          <span className="text-[10px] border border-(--color-border) px-2 py-0.5 font-sans text-(--color-muted) uppercase tracking-[0.1em] shrink-0">
                            {item.language === 'English' ? t('langEnglish') : item.language === 'French' ? t('langFrench') : item.language}
                          </span>
                        )}
                      </div>
                      {item.coAuthors && (
                        <p className="text-[11px] text-(--color-muted) font-sans font-light mt-1.5">
                          {t('withCoAuthors', { coAuthors: item.coAuthors })}
                        </p>
                      )}
                      {item.publication && (
                        <p className="text-[11px] text-(--color-gold) font-sans font-light mt-1">
                          {item.publication}
                        </p>
                      )}
                      {item.description && (
                        <p className="text-sm text-(--color-muted) font-sans font-light mt-2 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-(--color-muted) font-sans text-center py-20">{t('comingSoon')}</p>
            )}
          </section>

          {/* Sidebar — semantic atlas image */}
          <aside className="lg:sticky lg:top-24 lg:self-start bg-(--color-cream)">
            <Image
              src="/images/research/semantic-atlas.png"
              alt="Semantic Atlas — interactive model of lexical representation, 2010"
              width={500}
              height={400}
              className="research-hero-img w-full h-auto"
              priority
            />
            <p className="text-[10px] uppercase tracking-[0.2em] font-sans text-(--color-muted) mt-4 leading-relaxed">
              {t.rich('semanticAtlasCaption', {
                link: (chunks) => (
                  <a href="https://perso.univ-rennes2.fr/anne-lyse.renon" target="_blank" rel="noopener noreferrer" className="hover:text-(--color-gold) transition-colors duration-300 underline underline-offset-2">
                    {chunks}
                  </a>
                ),
              })}
            </p>
          </aside>

        </div>

        {/* Publications are reached from Consulting: lead back there (17 Nov 2026) */}
        <Link href="/consulting" className="inline-block mt-16 text-[10px] uppercase tracking-[0.25em] font-sans link-underline text-(--color-gold) hover:text-(--color-charcoal) transition-colors duration-300">
          {t('backToConsulting')}
        </Link>
      </div>
    </>
  )
}
