// Architected and built by Drferdi.
// Sentra Research Repository — Open-Access Scholarly Directory (/research)
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  ExternalLink,
  FileText,
  Scale,
  ShieldCheck,
} from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import { layoutGovernance, typeGovernance } from '@/lib/design-governance'
import {
  formatFileSize,
  formatPublicationDate,
  RESEARCH_AUTHOR,
  RESEARCH_PUBLICATIONS,
} from '@/lib/research/data'
import { buildPageMetadata, buildResearchDirectoryJsonLd } from '@/lib/seo'
import { cn } from '@/lib/utils'

export const metadata: Metadata = buildPageMetadata({
  title: 'Research Repository',
  description:
    'Open-access scholarly preprints and working papers by Ferdi Iskandar (ORCID 0009-0003-3788-1307) with verified Zenodo DOIs, full-text PDFs, and Google Scholar citation metadata.',
  path: '/research',
  ogTitle: 'Sentra Research Repository — Sentra Healthcare AI',
  ogDescription:
    'Open-access preprints and working papers by Ferdi Iskandar with verified Zenodo DOIs, full-text PDFs, and machine-readable citation metadata.',
  ogImage: '/research/opengraph-image',
  ogImageAlt: 'Sentra Research Repository — Open-Access Preprints and Working Papers',
})

export default function ResearchDirectoryPage() {
  const jsonLd = buildResearchDirectoryJsonLd(RESEARCH_PUBLICATIONS)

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
            layoutGovernance.container.body,
            layoutGovernance.sectionX,
            'pt-28 pb-16 md:pt-32 md:pb-20'
          )}
        >
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted/70"
          >
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-muted/40" aria-hidden="true" />
            <span className="text-foreground/90" aria-current="page">
              Research
            </span>
          </nav>

          {/* Header */}
          <header className="border-b border-muted/20 pb-10">
            <p className={typeGovernance.eyebrow}>Sentra Research Repository</p>
            <h1
              className={cn(
                typeGovernance.editorialDisplay,
                'mt-3 text-[36px] leading-[1.08] md:text-[54px] text-white text-balance'
              )}
            >
              Scholarly Preprints &amp; Working Papers
            </h1>

            <div className="mt-6 flex max-w-[240px] items-center gap-4" aria-hidden="true">
              <span className="h-px flex-1 bg-accent/60" />
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="h-px flex-1 bg-accent/60" />
            </div>

            <p className="mt-6 max-w-3xl font-inter text-base md:text-lg leading-relaxed text-foreground/90">
              Open-access archive of theoretical manuscripts, clinical AI architecture papers, and
              neuro-cultural stress hypotheses deposited on Zenodo with persistent DOIs and
              verbatim full-text PDFs.
            </p>

            {/* Author Identity Card */}
            <div className="mt-8 grid gap-6 border border-muted/20 bg-foreground/[0.015] p-6 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className={typeGovernance.monoMeta}>Repository Author</p>
                <p className="mt-1.5 font-jakarta text-xl font-bold text-white">
                  {RESEARCH_AUTHOR.displayName}
                </p>
                <p className="mt-1 font-inter text-sm text-muted">
                  {RESEARCH_AUTHOR.affiliations[0]}
                </p>
                <p className="font-inter text-sm text-muted">{RESEARCH_AUTHOR.affiliations[1]}</p>
                <a
                  href={RESEARCH_AUTHOR.orcidUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[11px] font-semibold text-accent transition-colors hover:border-accent hover:bg-accent/15"
                >
                  <span>ORCID: {RESEARCH_AUTHOR.orcid}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-muted/20 pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                <div>
                  <span className="block font-jakarta text-2xl font-bold text-white tabular-nums">
                    {RESEARCH_PUBLICATIONS.length}
                  </span>
                  <span className={typeGovernance.monoMeta}>Deposited Works</span>
                </div>
                <div>
                  <span className="block font-jakarta text-2xl font-bold text-white tabular-nums">
                    100%
                  </span>
                  <span className={typeGovernance.monoMeta}>Open Access PDF</span>
                </div>
              </div>
            </div>
          </header>

          {/* Publications List — plain server-rendered HTML links for crawlability */}
          <section aria-labelledby="publications-heading" className="mt-12">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className={typeGovernance.monoMeta}>Verified Zenodo Deposits</p>
                <h2
                  id="publications-heading"
                  className={cn(typeGovernance.editorialDisplay, 'mt-1 text-2xl text-white')}
                >
                  Publications Index
                </h2>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted/70">
                Sorted newest first
              </span>
            </div>

            <ol className="space-y-6 list-none p-0 m-0">
              {RESEARCH_PUBLICATIONS.map((pub) => (
                <li
                  key={pub.slug}
                  className="border border-muted/20 bg-[#141311] p-6 md:p-8 transition-colors hover:border-accent/45"
                >
                  <article>
                    {/* Metadata badges */}
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span className="border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-accent">
                        {pub.resourceType}
                      </span>
                      <span className="border border-muted/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-foreground/85">
                        {formatPublicationDate(pub.publicationDate)}
                      </span>
                      <span className="inline-flex items-center gap-1 border border-muted/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted/85">
                        <Scale className="h-3 w-3" aria-hidden="true" />
                        {pub.licenseId}
                      </span>
                      <a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-muted/20 px-2.5 py-1 font-mono text-[10px] text-muted/85 transition-colors hover:border-accent/50 hover:text-accent"
                      >
                        DOI: {pub.doi}
                      </a>
                    </div>

                    {/* Title */}
                    <h3 className="font-jakarta text-xl md:text-2xl font-bold leading-snug tracking-tight text-white">
                      <Link
                        href={pub.canonicalPath}
                        className="hover:text-accent transition-colors"
                      >
                        {pub.title}
                      </Link>
                    </h3>

                    {/* Author */}
                    <p className="mt-2 font-inter text-sm text-foreground/85">
                      <span>{RESEARCH_AUTHOR.displayName}</span>
                      <span className="mx-2 text-muted/50" aria-hidden="true">
                        ·
                      </span>
                      <a
                        href={RESEARCH_AUTHOR.orcidUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-muted/80 hover:text-accent transition-colors"
                      >
                        ORCID {RESEARCH_AUTHOR.orcid}
                      </a>
                    </p>

                    {/* Abstract excerpt */}
                    <p className="mt-4 font-inter text-sm md:text-base leading-relaxed text-muted line-clamp-3">
                      {pub.abstractParagraphs[0]}
                    </p>

                    {/* Keywords */}
                    <ul className="mt-4 flex flex-wrap gap-1.5 list-none p-0" aria-label="Keywords">
                      {pub.keywords.slice(0, 6).map((keyword) => (
                        <li
                          key={keyword}
                          className="border border-muted/15 bg-foreground/[0.02] px-2 py-0.5 font-mono text-[10px] text-muted/75"
                        >
                          {keyword}
                        </li>
                      ))}
                    </ul>

                    {/* Actions */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-muted/15 pt-5">
                      <Link
                        href={pub.canonicalPath}
                        className="inline-flex items-center gap-2 rounded-full border border-accent bg-accent px-4 py-2 font-jakarta text-xs font-semibold text-white transition-colors hover:bg-accent/90"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Abstract &amp; Citation</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <a
                        href={pub.pdfPath}
                        className="inline-flex items-center gap-2 rounded-full border border-muted/30 px-4 py-2 font-jakarta text-xs font-semibold text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          Full Text PDF ({formatFileSize(pub.pdfSizeBytes)}, {pub.pdfPageCount} pp.)
                        </span>
                      </a>
                      <a
                        href={pub.zenodoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-[11px] uppercase tracking-wider text-muted/80 transition-colors hover:text-accent"
                      >
                        <span>Zenodo Record</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </section>

          {/* Related surfaces & Epistemic Notice */}
          <section className="mt-14 grid gap-6 border-t border-muted/20 pt-10 md:grid-cols-2">
            <Link
              href="/insights"
              className="group border border-muted/20 bg-foreground/[0.01] p-6 transition-colors hover:border-accent/50"
            >
              <p className={typeGovernance.monoMeta}>Editorial Essays</p>
              <h2 className="mt-1.5 font-jakarta text-lg font-bold text-white group-hover:text-accent transition-colors">
                Sentra Insights
              </h2>
              <p className="mt-2 font-inter text-sm leading-relaxed text-muted">
                Read public essays and hypothesis notes published on Medium and Substack.
              </p>
            </Link>
            <Link
              href="/sentrapedia"
              className="group border border-muted/20 bg-foreground/[0.01] p-6 transition-colors hover:border-accent/50"
            >
              <p className={typeGovernance.monoMeta}>Clinical Reference</p>
              <h2 className="mt-1.5 font-jakarta text-lg font-bold text-white group-hover:text-accent transition-colors">
                Sentrapedia
              </h2>
              <p className="mt-2 font-inter text-sm leading-relaxed text-muted">
                Explore 144 primary-care clinical topics mapped to ICD-10 codes and red flags.
              </p>
            </Link>
          </section>

          <aside className="mt-10 border border-muted/20 bg-foreground/[0.015] p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div className="font-inter text-xs md:text-sm leading-relaxed text-muted/85">
                <strong className="text-foreground">Repository Scope &amp; Integrity Note:</strong>{' '}
                All manuscripts hosted in this repository are verbatim, open-access copies of
                original Zenodo deposits with preserved DOIs, licenses, and cryptographic checksums
                (MD5/SHA-256). Preprints and working papers are non-peer-reviewed scholarly works
                and do not constitute clinical guidance or medical device claims.
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}
