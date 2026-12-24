// Architected and built by Drferdi.
// Sentra Research Repository — Individual Server-Rendered Publication Page (/research/[slug])
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  ExternalLink,
  FileText,
  Scale,
  ShieldCheck,
} from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import { CopyCitationButton } from '@/components/research/CopyCitationButton'
import { layoutGovernance, typeGovernance } from '@/lib/design-governance'
import {
  buildGoogleScholarMetaTags,
  formatApaCitation,
  formatBibTexCitation,
  formatFileSize,
  formatPublicationDate,
  formatVancouverCitation,
  getAdjacentPublications,
  getPublicationBySlug,
  RESEARCH_AUTHOR,
  RESEARCH_PUBLICATIONS,
} from '@/lib/research/data'
import { buildPageMetadata, buildScholarlyArticleJsonLd } from '@/lib/seo'
import { cn } from '@/lib/utils'

export const dynamicParams = false

interface ResearchPublicationPageProps {
  params: Promise<{ slug: string }>
}

function buildMetaDescription(abstractText: string): string {
  const maxLength = 158
  if (abstractText.length <= maxLength) return abstractText
  const clipped = abstractText.slice(0, maxLength - 1)
  const lastSpace = clipped.lastIndexOf(' ')
  const clean = lastSpace > 80 ? clipped.slice(0, lastSpace) : clipped
  return `${clean.replace(/[.,;:\s]+$/, '')}…`
}

export async function generateStaticParams() {
  return RESEARCH_PUBLICATIONS.map((pub) => ({
    slug: pub.slug,
  }))
}

export async function generateMetadata({ params }: ResearchPublicationPageProps): Promise<Metadata> {
  const { slug } = await params
  const pub = getPublicationBySlug(slug)
  if (!pub) return {}

  const description = buildMetaDescription(pub.abstractText)
  const base = buildPageMetadata({
    title: pub.title,
    description,
    path: pub.canonicalPath,
    ogTitle: `${pub.title} — Sentra Research Repository`,
    ogDescription: description,
    ogImage: '/research/opengraph-image',
    ogImageAlt: `${pub.title} by ${RESEARCH_AUTHOR.displayName}`,
    type: 'article',
  })

  return {
    ...base,
    authors: [{ name: RESEARCH_AUTHOR.displayName, url: RESEARCH_AUTHOR.orcidUrl }],
    keywords: pub.keywords,
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      ...base.openGraph,
      type: 'article',
      locale: 'en_US',
      publishedTime: pub.publicationDate,
      authors: [RESEARCH_AUTHOR.orcidUrl],
    },
    other: buildGoogleScholarMetaTags(pub),
  }
}

export default async function ResearchPublicationPage({ params }: ResearchPublicationPageProps) {
  const { slug } = await params
  const pub = getPublicationBySlug(slug)
  if (!pub) {
    notFound()
  }

  const { prev, next } = getAdjacentPublications(pub.slug)
  const jsonLd = buildScholarlyArticleJsonLd(pub)
  const apaCitation = formatApaCitation(pub)
  const vancouverCitation = formatVancouverCitation(pub)
  const bibtexCitation = formatBibTexCitation(pub)
  const formattedDate = formatPublicationDate(pub.publicationDate)
  const formattedOnlineDate = formatPublicationDate(pub.onlineDate)
  const formattedSize = formatFileSize(pub.pdfSizeBytes)

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-accent selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main lang="en" className="flex-1 bg-background text-foreground">
        <div
          className={cn(
            layoutGovernance.container.reading,
            layoutGovernance.sectionX,
            'pt-24 pb-16 md:pt-28 md:pb-20'
          )}
        >
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted/70"
          >
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-muted/40" aria-hidden="true" />
            <Link href="/research" className="hover:text-accent transition-colors">
              Research
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-muted/40" aria-hidden="true" />
            <span className="text-foreground/90" aria-current="page">
              {pub.breadcrumbLabel}
            </span>
          </nav>

          <article>
            {/* Header — Title, Author, PDF Link visible immediately above the fold */}
            <header className="border-b border-muted/20 pb-8">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-accent">
                  {pub.resourceType}
                </span>
                <span className="border border-muted/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-foreground/85">
                  Open Access
                </span>
                <span className="inline-flex items-center gap-1 border border-muted/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted/85">
                  <Scale className="h-3 w-3" aria-hidden="true" />
                  {pub.licenseId}
                </span>
                <span className="border border-muted/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted/80">
                  Published {formattedDate}
                </span>
                {pub.version ? (
                  <span className="border border-muted/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted/80">
                    {pub.version}
                  </span>
                ) : null}
              </div>

              <h1
                className={cn(
                  'citation_title',
                  typeGovernance.editorialDisplay,
                  'text-[28px] leading-[1.15] md:text-[40px] text-white text-balance'
                )}
              >
                {pub.title}
              </h1>

              {/* Author block right beneath title */}
              <div className="mt-4 space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="citation_author font-jakarta text-lg font-semibold text-foreground">
                    {RESEARCH_AUTHOR.displayName}
                  </span>
                  <a
                    href={RESEARCH_AUTHOR.orcidUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                  >
                    <span>ORCID: {RESEARCH_AUTHOR.orcid}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <p className="font-inter text-xs md:text-sm text-muted/85">
                  {RESEARCH_AUTHOR.affiliations[0]}
                </p>
                <p className="font-inter text-xs md:text-sm text-muted/85">
                  {RESEARCH_AUTHOR.affiliations[1]}
                </p>
              </div>

              {/* Primary actions bar */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={pub.pdfPath}
                  className="inline-flex items-center gap-2 rounded-full border border-accent bg-accent px-5 py-2.5 font-jakarta text-sm font-semibold text-white transition-colors hover:bg-accent/90"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Download Full-Text PDF ({formattedSize}, {pub.pdfPageCount} pp.)
                  </span>
                </a>
                <a
                  href={pub.doiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-muted/30 px-4 py-2.5 font-mono text-xs text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <span>DOI: {pub.doi}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={pub.zenodoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs uppercase tracking-wider text-muted/85 transition-colors hover:text-accent"
                >
                  <span>Zenodo Record</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </header>

            {/* Abstract — immediately visible without scrolling gates, tabs, or popups */}
            <section aria-labelledby="abstract-heading" className="mt-8 border-b border-muted/20 pb-8">
              <h2
                id="abstract-heading"
                className={cn(typeGovernance.editorialDisplay, 'text-2xl text-white mb-4')}
              >
                Abstract
              </h2>
              <div className="space-y-4 max-w-3xl">
                {pub.abstractParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="font-inter text-base leading-relaxed text-foreground/90"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-6">
                <h3 className={cn(typeGovernance.monoMeta, 'mb-2.5')}>Keywords</h3>
                <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
                  {pub.keywords.map((keyword) => (
                    <li
                      key={keyword}
                      className="border border-muted/20 bg-foreground/[0.02] px-2.5 py-1 font-mono text-[11px] text-foreground/80"
                    >
                      {keyword}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* How to Cite */}
            <section aria-labelledby="citation-heading" className="mt-10 border-b border-muted/20 pb-10">
              <p className={typeGovernance.monoMeta}>Bibliographic Export</p>
              <h2
                id="citation-heading"
                className={cn(typeGovernance.editorialDisplay, 'mt-1 text-2xl text-white mb-5')}
              >
                How to Cite
              </h2>

              <div className="space-y-4 max-w-3xl">
                <div className="border border-muted/20 bg-[#141311] p-5">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent">
                      APA 7th
                    </span>
                    <CopyCitationButton text={apaCitation} label="APA" />
                  </div>
                  <p className="font-inter text-sm leading-relaxed text-foreground/90 break-words">
                    {apaCitation}
                  </p>
                </div>

                <div className="border border-muted/20 bg-[#141311] p-5">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent">
                      Vancouver
                    </span>
                    <CopyCitationButton text={vancouverCitation} label="Vancouver" />
                  </div>
                  <p className="font-inter text-sm leading-relaxed text-foreground/90 break-words">
                    {vancouverCitation}
                  </p>
                </div>

                <div className="border border-muted/20 bg-[#111110] p-5">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent">
                      BibTeX
                    </span>
                    <CopyCitationButton text={bibtexCitation} label="BibTeX" />
                  </div>
                  <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-foreground/90">
                    {bibtexCitation}
                  </pre>
                </div>
              </div>
            </section>

            {/* References — exact heading & <ol> list per Google Scholar Guidelines Section 3 */}
            <section aria-labelledby="references-heading" className="mt-10 border-b border-muted/20 pb-10">
              <h2
                id="references-heading"
                className={cn(typeGovernance.editorialDisplay, 'text-2xl text-white mb-5')}
              >
                References
              </h2>
              <ol className="max-w-3xl list-decimal space-y-3 pl-6 font-inter text-sm leading-relaxed text-foreground/85">
                {pub.references.map((reference, index) => (
                  <li key={index}>{reference}</li>
                ))}
              </ol>
            </section>

            {/* Provenance, License & Checksum Verification */}
            <section aria-labelledby="provenance-heading" className="mt-10">
              <p className={typeGovernance.monoMeta}>Archival Verification</p>
              <h2
                id="provenance-heading"
                className={cn(typeGovernance.editorialDisplay, 'mt-1 text-2xl text-white mb-5')}
              >
                Provenance, License &amp; Integrity
              </h2>

              <dl className="max-w-3xl grid gap-4 border border-muted/20 bg-foreground/[0.015] p-6 sm:grid-cols-2 font-inter text-sm">
                <div>
                  <dt className={typeGovernance.monoMeta}>Version DOI</dt>
                  <dd className="mt-1 font-mono text-xs text-foreground">
                    <a
                      href={pub.doiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      {pub.doi}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className={typeGovernance.monoMeta}>Concept DOI</dt>
                  <dd className="mt-1 font-mono text-xs text-foreground">
                    <a
                      href={`https://doi.org/${pub.conceptDoi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      {pub.conceptDoi}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className={typeGovernance.monoMeta}>Publication Date (Zenodo)</dt>
                  <dd className="mt-1 text-foreground">{formattedDate}</dd>
                </div>
                <div>
                  <dt className={typeGovernance.monoMeta}>Repository Online Date</dt>
                  <dd className="mt-1 text-foreground">{formattedOnlineDate}</dd>
                </div>
                <div>
                  <dt className={typeGovernance.monoMeta}>License</dt>
                  <dd className="mt-1">
                    <a
                      href={pub.licenseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      {pub.licenseName}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className={typeGovernance.monoMeta}>Original Archive File</dt>
                  <dd className="mt-1 text-xs text-foreground/85 break-words">
                    {pub.originalZenodoFileName}
                  </dd>
                </div>
                {pub.manuscriptHeaderTitle ? (
                  <div className="sm:col-span-2">
                    <dt className={typeGovernance.monoMeta}>Manuscript Cover Title</dt>
                    <dd className="mt-1 text-xs text-foreground/85">
                      {pub.manuscriptHeaderTitle}
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt className={typeGovernance.monoMeta}>PDF MD5 Checksum</dt>
                  <dd className="mt-1 font-mono text-[11px] text-foreground/85 break-all">
                    {pub.pdfMd5}
                  </dd>
                </div>
                <div>
                  <dt className={typeGovernance.monoMeta}>PDF SHA-256 Checksum</dt>
                  <dd className="mt-1 font-mono text-[11px] text-foreground/85 break-all">
                    {pub.pdfSha256}
                  </dd>
                </div>
              </dl>

              <aside className="mt-6 max-w-3xl border border-muted/20 bg-[#141311] p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div className="font-inter text-xs md:text-sm leading-relaxed text-muted/85">
                    <strong className="text-foreground">Epistemic Status:</strong>{' '}
                    {pub.epistemicNote}
                  </div>
                </div>
              </aside>
            </section>
          </article>

          {/* Adjacent navigation */}
          <nav
            aria-label="Research repository navigation"
            className="mt-12 grid grid-cols-1 gap-4 border-t border-muted/20 pt-8 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={prev.canonicalPath}
                className="group flex items-center gap-3 border border-muted/20 p-4 transition-colors hover:border-accent/50"
              >
                <ArrowLeft
                  className="h-4 w-4 shrink-0 text-muted group-hover:text-accent"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted/70">
                    Newer Publication
                  </span>
                  <span className="mt-1 block truncate font-jakarta text-sm font-semibold text-white group-hover:text-accent">
                    {prev.breadcrumbLabel}
                  </span>
                </div>
              </Link>
            ) : (
              <Link
                href="/research"
                className="group flex items-center gap-3 border border-muted/20 p-4 transition-colors hover:border-accent/50"
              >
                <ArrowLeft
                  className="h-4 w-4 shrink-0 text-muted group-hover:text-accent"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted/70">
                    Directory
                  </span>
                  <span className="mt-1 block truncate font-jakarta text-sm font-semibold text-white group-hover:text-accent">
                    Back to Sentra Research Repository
                  </span>
                </div>
              </Link>
            )}

            {next ? (
              <Link
                href={next.canonicalPath}
                className="group flex items-center justify-end gap-3 border border-muted/20 p-4 text-right transition-colors hover:border-accent/50"
              >
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted/70">
                    Earlier Publication
                  </span>
                  <span className="mt-1 block truncate font-jakarta text-sm font-semibold text-white group-hover:text-accent">
                    {next.breadcrumbLabel}
                  </span>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-muted group-hover:text-accent"
                  aria-hidden="true"
                />
              </Link>
            ) : (
              <Link
                href="/research"
                className="group flex items-center justify-end gap-3 border border-muted/20 p-4 text-right transition-colors hover:border-accent/50"
              >
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted/70">
                    Directory
                  </span>
                  <span className="mt-1 block truncate font-jakarta text-sm font-semibold text-white group-hover:text-accent">
                    Back to Sentra Research Repository
                  </span>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-muted group-hover:text-accent"
                  aria-hidden="true"
                />
              </Link>
            )}
          </nav>
        </div>
      </main>

      <Footer />
    </div>
  )
}
