import test from 'node:test'
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const repoRoot = path.resolve(__dirname, '../..')

test('RESEARCH_PUBLICATIONS preserves all 3 verified Zenodo DOIs, ORCID, and open licenses', async () => {
  const { RESEARCH_AUTHOR, RESEARCH_PUBLICATIONS } = await import('../../lib/research/data.ts')

  assert.equal(RESEARCH_AUTHOR.displayName, 'Ferdi Iskandar')
  assert.equal(RESEARCH_AUTHOR.citationName, 'Iskandar, Ferdi')
  assert.equal(RESEARCH_AUTHOR.orcid, '0009-0003-3788-1307')
  assert.equal(RESEARCH_PUBLICATIONS.length, 3)

  const expectedDois = [
    '10.5281/zenodo.20604965',
    '10.5281/zenodo.20589509',
    '10.5281/zenodo.20646120',
  ]
  for (const doi of expectedDois) {
    assert.ok(
      RESEARCH_PUBLICATIONS.some((pub) => pub.doi === doi),
      `Missing publication with DOI ${doi}`
    )
  }

  for (const pub of RESEARCH_PUBLICATIONS) {
    assert.equal(pub.accessRight, 'open')
    assert.ok(pub.abstractParagraphs.length > 0, `Empty abstract for ${pub.slug}`)
    assert.ok(pub.references.length > 0, `Empty references for ${pub.slug}`)
    assert.ok(pub.licenseUrl.startsWith('https://'), `Invalid license URL for ${pub.slug}`)
    assert.ok(pub.doiUrl === `https://doi.org/${pub.doi}`, `Mismatched doiUrl for ${pub.slug}`)
    assert.match(pub.publicationDate, /^\d{4}-\d{2}-\d{2}$/)
    assert.match(pub.citationPublicationDate, /^\d{4}\/\d{2}\/\d{2}$/)
  }
})

test('hosted PDFs exist in public/research/ and match Zenodo checksums byte-for-byte', async () => {
  const { RESEARCH_PUBLICATIONS } = await import('../../lib/research/data.ts')

  for (const pub of RESEARCH_PUBLICATIONS) {
    const filePath = path.join(repoRoot, 'public', 'research', pub.pdfFileName)
    assert.ok(fs.existsSync(filePath), `Expected PDF at ${filePath}`)

    const buf = fs.readFileSync(filePath)
    assert.ok(buf.subarray(0, 5).toString('ascii') === '%PDF-', `${pub.pdfFileName} must be valid PDF`)
    assert.ok(buf.length < 5 * 1024 * 1024, `${pub.pdfFileName} must be < 5MB for Google Scholar`)
    assert.equal(buf.length, pub.pdfSizeBytes, `Byte size mismatch for ${pub.pdfFileName}`)

    const md5 = crypto.createHash('md5').update(buf).digest('hex')
    const sha256 = crypto.createHash('sha256').update(buf).digest('hex')
    assert.equal(md5, pub.pdfMd5, `MD5 mismatch for ${pub.pdfFileName}`)
    assert.equal(sha256, pub.pdfSha256, `SHA-256 mismatch for ${pub.pdfFileName}`)
  }
})

test('buildGoogleScholarMetaTags complies with Google Scholar Inclusion Guidelines', async () => {
  const { RESEARCH_PUBLICATIONS, buildGoogleScholarMetaTags } = await import(
    '../../lib/research/data.ts'
  )

  for (const pub of RESEARCH_PUBLICATIONS) {
    const tags = buildGoogleScholarMetaTags(pub)

    assert.equal(tags.citation_title, pub.title)
    assert.equal(tags.citation_author, 'Iskandar, Ferdi')
    assert.doesNotMatch(String(tags.citation_author), /\b(dr\.?|m\.?d\.?|phd)\b/i)
    assert.equal(tags.citation_author_orcid, '0009-0003-3788-1307')
    assert.match(String(tags.citation_publication_date), /^\d{4}\/\d{2}\/\d{2}$/)
    assert.equal(tags.citation_doi, pub.doi)
    assert.equal(tags.citation_abstract_html_url, pub.canonicalUrl)
    assert.equal(tags.citation_pdf_url, pub.pdfUrl)
    assert.ok(String(tags.citation_pdf_url).endsWith('.pdf'))

    // Google Scholar security rule: citation_pdf_url must be in the same subdirectory as the HTML page.
    const htmlDir = path.posix.dirname(new URL(String(tags.citation_abstract_html_url)).pathname)
    const pdfDir = path.posix.dirname(new URL(String(tags.citation_pdf_url)).pathname)
    assert.equal(pdfDir, htmlDir, `PDF and HTML must share directory for ${pub.slug}`)

    // Preprints and working papers must not declare journal titles.
    assert.equal(Object.hasOwn(tags, 'citation_journal_title'), false)

    if (pub.resourceSubtype === 'workingpaper') {
      assert.equal(tags.citation_technical_report_number, pub.doi)
      assert.equal(tags.citation_technical_report_institution, 'Sentra Healthcare Solutions')
    }
  }
})

test('research routes, sitemap, and robots.txt satisfy Google Scholar crawl requirements', () => {
  const pagePath = path.join(repoRoot, 'app', 'research', '[slug]', 'page.tsx')
  const pageCode = fs.readFileSync(pagePath, 'utf8')
  assert.match(pageCode, /export\s+const\s+dynamicParams\s*=\s*false/)
  assert.match(pageCode, /export\s+async\s+function\s+generateStaticParams/)
  assert.match(pageCode, /export\s+async\s+function\s+generateMetadata/)
  assert.match(pageCode, /buildGoogleScholarMetaTags/)
  assert.match(pageCode, /buildScholarlyArticleJsonLd/)

  const dirPath = path.join(repoRoot, 'app', 'research', 'page.tsx')
  const dirCode = fs.readFileSync(dirPath, 'utf8')
  assert.equal(dirCode.includes('buildGoogleScholarMetaTags'), false)

  const sitemapCode = fs.readFileSync(path.join(repoRoot, 'app', 'sitemap.ts'), 'utf8')
  assert.ok(sitemapCode.includes('https://sentrahai.com/research'))
  assert.match(sitemapCode, /RESEARCH_PUBLICATIONS\.map/)

  const robotsCode = fs.readFileSync(path.join(repoRoot, 'app', 'robots.ts'), 'utf8')
  assert.equal(robotsCode.includes('/research'), false, 'robots.txt must not disallow /research')
  assert.equal(robotsCode.includes('.pdf'), false, 'robots.txt must not disallow .pdf files')
})
