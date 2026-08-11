import { test, expect } from '@playwright/test'

/**
 * The site is a single page navigated by hash anchors rather than a router,
 * so "routing" here means: every nav target exists, clicking a link lands on
 * the right section, and deep links resolve on a cold load.
 */

const SECTIONS = ['about', 'experience', 'projects', 'leadership', 'contact']

/** Wait until smooth scrolling has settled. */
async function waitForScrollEnd(page) {
  await page.waitForFunction(
    () =>
      new Promise((resolve) => {
        let last = window.scrollY
        let stableFrames = 0
        const tick = () => {
          if (window.scrollY === last) {
            if (++stableFrames >= 3) return resolve(true)
          } else {
            stableFrames = 0
            last = window.scrollY
          }
          requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }),
  )
}

/** On mobile the links live behind a hamburger; open it when it's showing. */
async function openMenuIfCollapsed(page) {
  const toggle = page.locator('.nav-toggle')
  if (await toggle.isVisible()) {
    if ((await toggle.getAttribute('aria-expanded')) !== 'true') {
      await toggle.click()
    }
  }
}

async function navigateVia(page, id) {
  await openMenuIfCollapsed(page)
  await page.locator(`.nav-links a[href="#${id}"]`).click()
  await waitForScrollEnd(page)
}

/** Height of the sticky header, which content must not hide behind. */
function navHeight(page) {
  return page.locator('.nav').evaluate((el) => el.getBoundingClientRect().height)
}

test.describe('hash routing', () => {
  test('every nav link points at a section that exists', async ({ page }) => {
    await page.goto('/')

    const hrefs = await page.locator('.nav-links a').evaluateAll((links) =>
      links.map((a) => a.getAttribute('href')),
    )

    // Every in-page link (#foo) must resolve to a real element.
    const inPage = hrefs.filter((h) => h?.startsWith('#'))
    expect(inPage).toEqual(SECTIONS.map((id) => `#${id}`))

    for (const href of inPage) {
      await expect(page.locator(href)).toHaveCount(1)
    }
  })

  test('the brand link targets the top anchor', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.brand')).toHaveAttribute('href', '#top')
    await expect(page.locator('#top')).toHaveCount(1)
  })

  for (const id of SECTIONS) {
    test(`clicking "${id}" scrolls to that section and sets the hash`, async ({
      page,
    }) => {
      await page.goto('/')
      await navigateVia(page, id)

      await expect(page).toHaveURL(new RegExp(`#${id}$`))

      const heading = page.locator(`#${id} h2`)
      await expect(heading).toBeInViewport()

      // The heading must clear the sticky nav, not sit underneath it.
      const box = await heading.boundingBox()
      const navH = await navHeight(page)
      expect(box.y).toBeGreaterThanOrEqual(navH - 2)
    })

    test(`deep link /#${id} lands on that section on a cold load`, async ({
      page,
    }) => {
      await page.goto(`/#${id}`)
      await waitForScrollEnd(page)

      const heading = page.locator(`#${id} h2`)
      await expect(heading).toBeInViewport()

      const box = await heading.boundingBox()
      const navH = await navHeight(page)
      expect(box.y).toBeGreaterThanOrEqual(navH - 2)
    })
  }

  test('navigating between sections moves the viewport each time', async ({
    page,
  }) => {
    await page.goto('/')

    const positions = []
    for (const id of SECTIONS) {
      await navigateVia(page, id)
      positions.push(await page.evaluate(() => Math.round(window.scrollY)))
    }

    // Sections are laid out in document order, so scroll should increase.
    const sorted = [...positions].sort((a, b) => a - b)
    expect(positions).toEqual(sorted)
    expect(new Set(positions).size).toBe(SECTIONS.length)
  })

  test('brand link returns to the top of the page', async ({ page }) => {
    await page.goto('/')
    await navigateVia(page, 'contact')
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0)

    await openMenuIfCollapsed(page)
    await page.locator('.brand').click()
    await waitForScrollEnd(page)

    expect(await page.evaluate(() => window.scrollY)).toBe(0)
  })

  test('back and forward move between visited sections', async ({ page }) => {
    await page.goto('/')
    await navigateVia(page, 'about')
    await navigateVia(page, 'projects')

    await page.goBack()
    await waitForScrollEnd(page)
    await expect(page).toHaveURL(/#about$/)
    await expect(page.locator('#about h2')).toBeInViewport()

    await page.goForward()
    await waitForScrollEnd(page)
    await expect(page).toHaveURL(/#projects$/)
    await expect(page.locator('#projects h2')).toBeInViewport()
  })

  test('an unknown hash still renders the page at the top', async ({ page }) => {
    await page.goto('/#does-not-exist')
    await waitForScrollEnd(page)

    await expect(page.locator('.hero h1')).toBeVisible()
    expect(await page.evaluate(() => window.scrollY)).toBe(0)
  })
})

test.describe('resume link', () => {
  test('resume links resolve and serve a PDF', async ({ page, request }) => {
    await page.goto('/')

    const href = await page
      .locator('.nav-links a.nav-cta')
      .getAttribute('href')
    expect(href).toContain('.pdf')

    const res = await request.get(href)
    expect(res.status()).toBe(200)
    expect(res.headers()['content-type']).toContain('application/pdf')
  })

  test('every resume link on the page points at the same file', async ({
    page,
  }) => {
    await page.goto('/')
    const hrefs = await page
      .locator('a[href$=".pdf"]')
      .evaluateAll((links) => links.map((a) => a.getAttribute('href')))

    // nav, hero, and contact each link the resume.
    expect(hrefs.length).toBe(3)
    expect(new Set(hrefs).size).toBe(1)
  })
})

test.describe('mobile menu', () => {
  test.skip(({ isMobile }) => !isMobile, 'mobile viewport only')

  test('opens, navigates, and closes again', async ({ page }) => {
    await page.goto('/')

    const links = page.locator('.nav-links')
    const toggle = page.locator('.nav-toggle')

    await expect(links).not.toBeVisible()

    await toggle.click()
    await expect(links).toBeVisible()
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')

    await page.locator('.nav-links a[href="#projects"]').click()
    await waitForScrollEnd(page)

    await expect(links).not.toBeVisible()
    await expect(page).toHaveURL(/#projects$/)
    await expect(page.locator('#projects h2')).toBeInViewport()
  })

  test('the page never scrolls sideways', async ({ page }) => {
    await page.goto('/')
    for (const id of SECTIONS) {
      await navigateVia(page, id)
      const overflows = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      )
      expect(overflows, `horizontal overflow at #${id}`).toBe(false)
    }
  })
})

test('navigating the whole site logs no console errors', async ({ page }) => {
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(String(e)))

  await page.goto('/')
  for (const id of SECTIONS) {
    await navigateVia(page, id)
  }

  expect(errors).toEqual([])
})
