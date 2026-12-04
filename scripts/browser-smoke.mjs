import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173'
let ready = false
for (let attempt = 0; attempt < 40; attempt += 1) {
  try {
    const response = await fetch(base)
    if (response.ok) { ready = true; break }
  } catch {}
  await new Promise(resolve => setTimeout(resolve, 250))
}
if (!ready) throw new Error('Static build server did not start')
const browser = await chromium.launch({ headless: true })
let failures = 0

async function check(name, fn) {
  const page = await browser.newPage()
  const pageErrors = []
  page.on('pageerror', error => pageErrors.push(error.message))
  page.setDefaultTimeout(8000)
  try {
    await fn(page)
    console.log('PASS', name)
  } catch (error) {
    failures += 1
    console.error('FAIL', name, error.message)
    console.error('DIAGNOSTIC', {url:page.url(), pageErrors, body:(await page.locator('body').innerText().catch(()=>'')).slice(0,700)})
  } finally {
    await page.close()
  }
}

try {
  await check('Portal: entrypoint and links', async page => {
    await page.goto(base + '/', {waitUntil:'domcontentloaded'})
    await assert.doesNotReject(async () => page.locator('a[href="/tp1/"]').first().waitFor())
  })

  await check('TP1: exercises and mini-store', async page => {
    await page.goto(base + '/tp1/', {waitUntil:'domcontentloaded'})
    await page.getByRole('button', {name:/Student profile/}).click()
    await page.getByText('My Student Space').first().waitFor()
    await page.getByRole('button', {name:/Mini Store/}).click()
    await page.getByText('Featured products').first().waitFor()
  })

  await check('TP2: FIFA players and matches', async page => {
    await page.goto(base + '/tp2/?ex=4', {waitUntil:'domcontentloaded'})
    await page.getByText('Featured players').waitFor()
    await page.getByText('Matchday', { exact: true }).first().waitFor()
  })

  await check('TP3: category filter, likes and theme', async page => {
    await page.goto(base + '/tp3/', {waitUntil:'domcontentloaded'})
    await page.getByRole('button', {name:'Burgers'}).click()
    assert.equal(await page.locator('.product-card').count(), 2)
    await page.locator('.like-button').first().click()
    assert.equal(await page.locator('.like-button').first().getAttribute('aria-pressed'), 'true')
    await page.getByRole('button', {name:'Switch to dark mode'}).click()
    assert.equal(await page.locator('.app.dark').count(), 1)
  })

  await check('TP4: combined filters and destination creation', async page => {
    await page.goto(base + '/tp4/', {waitUntil:'domcontentloaded'})
    await page.getByLabel('Search destination by title').fill('Bali')
    await page.getByLabel('Minimum rating').selectOption('4')
    assert.equal(await page.locator('.destination-card').count(), 1)
    await page.getByLabel('Search destination by title').fill('')
    await page.getByRole('button', {name:/Add destination/}).first().click()
    const dialog = page.getByRole('dialog')
    await dialog.getByLabel('Destination name').fill('Test Island')
    await dialog.getByLabel('Country').fill('Tunisia')
    await dialog.getByLabel('Description').fill('A test destination')
    await dialog.getByLabel('Price (USD)').fill('125')
    await dialog.getByRole('button', {name:'Add destination'}).click()
    await page.getByText('Test Island').waitFor()
  })

  await check('TP5: routing, details, price and contact', async page => {
    await page.goto(base + '/tp5/', {waitUntil:'domcontentloaded'})
    await page.getByRole('button', {name:/Explore destinations/}).first().click()
    await page.getByRole('button', {name:/View details/}).first().click()
    assert.match(page.url(), /\/tp5\/destinations\/\d/)
    await page.getByRole('button', {name:'Return Home'}).click()
    assert.match(page.url(), /\/tp5\/?$/)
    await page.getByRole('link', {name:'Contact'}).click()
    await page.getByRole('link', {name:/Developer GitHub profile/}).waitFor()
  })

  await check('TP6: Redux CRUD form opens', async page => {
    await page.goto(base + '/tp6/', {waitUntil:'domcontentloaded'})
    await page.getByRole('button', {name:/Add a new game/}).click()
    await page.getByLabel('Game title').fill('Browser Smoke Game')
    await page.getByLabel('Price ($)', {exact:true}).fill('12.5')
    await page.getByRole('button', {name:'Add to library'}).click()
    await page.getByText('Browser Smoke Game').first().waitFor()
  })

  await check('TP7: API loading and contact search with controlled response', async page => {
    await page.route('https://jsonplaceholder.typicode.com/users', route => route.fulfill({
      status: 200, contentType: 'application/json', body: JSON.stringify([
        {id:1,name:'Alice Example',email:'alice@example.org',phone:'123',address:{city:'Tunis'},company:{name:'Example Co'}},
        {id:2,name:'Bob Example',email:'bob@example.org',phone:'456',address:{city:'Sfax'},company:{name:'Sample Co'}}
      ])
    }))
    await page.goto(base + '/tp7/', {waitUntil:'domcontentloaded'})
    await page.getByText('Alice Example').waitFor()
    await page.getByPlaceholder('Search by name…').fill('Bob')
    await page.getByText('Bob Example').waitFor()
    assert.equal(await page.getByText('Alice Example').count(), 0)
  })

  await check('TP8: static entrypoint is clearly not an API', async page => {
    await page.goto(base + '/tp8/', {waitUntil:'domcontentloaded'})
    assert.match((await page.locator('body').innerText()).toLowerCase(), /express/)
  })

  await check('MERN: explicit demo mode and navigation', async page => {
    await page.goto(base + '/mern/', {waitUntil:'domcontentloaded'})
    await page.getByText('Demo mode').first().waitFor()
    await page.getByRole('link', {name:'People',exact:true}).click()
    await page.getByText('Sarah Connor').waitFor()
  })

  await check('Portfolio: links to mini-projects', async page => {
    await page.goto(base + '/portfolio/', {waitUntil:'domcontentloaded'})
    await page.locator('a[href="/tp8/"]').waitFor()
    await page.locator('a[href="/mern/"]').waitFor()
  })

  await check('Reels: app renders', async page => {
    await page.goto(base + '/reels/', {waitUntil:'domcontentloaded'})
    assert.ok((await page.locator('body').innerText()).trim().length > 10)
  })
} finally {
  await browser.close()
}
if (failures) process.exitCode = 1
