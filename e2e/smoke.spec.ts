import { expect, test } from '@playwright/test'

test.describe('sentra-main marketing site', () => {
  test('homepage loads with main landmark', async ({ page }) => {
    const res = await page.goto('/', { waitUntil: 'domcontentloaded' })
    expect(res?.ok()).toBeTruthy()
    await expect(page.getByRole('main')).toBeVisible()
  })

  test('primary routes do not 404', async ({ page }) => {
    for (const path of ['/insights', '/research', '/story', '/privacy', '/terms']) {
      const res = await page.goto(path, { waitUntil: 'domcontentloaded' })
      expect(res?.status(), `expected 200 for ${path}`).toBe(200)
    }
  })

  test('research repository pages expose Google Scholar metadata and reachable PDFs', async ({
    page,
    request,
  }) => {
    const slugs = [
      'adaptive-engram-migration-possession-trance',
      'clinical-trajectory-system-indonesian-healthcare',
      'adaptive-engram-migration-auditory-hallucinations',
    ]

    for (const slug of slugs) {
      const res = await page.goto(`/research/${slug}`, { waitUntil: 'domcontentloaded' })
      expect(res?.status(), `expected 200 for /research/${slug}`).toBe(200)
      await expect(page.locator('meta[name="citation_title"]')).toHaveCount(1)
      await expect(page.locator('meta[name="citation_author"]')).toHaveAttribute(
        'content',
        'Iskandar, Ferdi'
      )
      await expect(page.locator('meta[name="citation_pdf_url"]')).toHaveAttribute(
        'content',
        `https://sentrahai.com/research/${slug}.pdf`
      )

      const pdfRes = await request.get(`/research/${slug}.pdf`)
      expect(pdfRes.status(), `expected 200 for /research/${slug}.pdf`).toBe(200)
      expect(pdfRes.headers()['content-type']).toContain('application/pdf')
    }
  })

  test('contact section renders waiting-list CTA', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await expect(page.locator('#contact')).toBeVisible()
    // The waiting list is a form: an email field and a submit button (components/Footer.tsx).
    await expect(page.getByRole('textbox', { name: /waiting list/i })).toBeVisible()
    await expect(page.getByRole('button', { name: /join waiting list/i })).toBeVisible()
  })
})
