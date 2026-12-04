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
    await page.getByRole('heading', {name:'React Workshop'}).waitFor()
    assert.equal(await page.locator('main a').count(), 0)
  })

  await check('TP1: landing routes to three independent applications', async page => {
    await page.goto(base + '/tp1/', {waitUntil:'domcontentloaded'})
    await page.getByRole('heading', {name:/Three applications/}).waitFor()
    for (const slug of ['student-space','tasty-moments','my-store']) {
      assert.equal(await page.locator('a[href="/tp1/'+slug+'/"]').count(),1)
    }
    assert.equal(await page.getByText('Popular Recipes').count(),0)
    assert.equal(await page.getByText('Featured products').count(),0)
  })

  await check('TP1: Student Space independent route', async page => {
    await page.goto(base + '/tp1/student-space/', {waitUntil:'domcontentloaded'})
    await page.getByRole('heading', {name:'My Student Space'}).waitFor()
    await page.getByText('Bassem Charfi').first().waitFor()
    assert.equal(await page.getByText('Featured products').count(),0)
  })

  await check('TP1: Tasty Moments independent route', async page => {
    await page.goto(base + '/tp1/tasty-moments/', {waitUntil:'domcontentloaded'})
    await page.getByText('Popular Recipes').first().waitFor()
    assert.equal(await page.getByText('Featured products').count(),0)
  })

  await check('TP1: Mini Store independent route', async page => {
    await page.goto(base + '/tp1/my-store/', {waitUntil:'domcontentloaded'})
    await page.getByText('Featured products').first().waitFor()
    assert.equal(await page.getByText('Popular Recipes').count(),0)
  })

  await check('TP2: FIFA players and matches', async page => {
    await page.goto(base + '/tp2/?ex=4', {waitUntil:'domcontentloaded'})
    await page.getByText('Featured players').waitFor()
    await page.getByText('Matchday', { exact: true }).first().waitFor()
    assert.equal(await page.locator('.exercise-navigation').count(), 0)
  })

  await check('TP3: category filter, likes and theme', async page => {
    await page.goto(base + '/tp3/', {waitUntil:'domcontentloaded'})
    assert.equal(await page.locator('.exercise-navigation, .tp1-tabs').count(), 0)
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
    await page.getByRole('heading', {name:/Let’s plan something wonderful/}).waitFor()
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

  await check('Portfolio: studio hero, project links and local project details', async page => {
    await page.goto(base + '/portfolio/', {waitUntil:'domcontentloaded'})
    await page.getByRole('heading', {name:/Ideas into/}).waitFor()
    await page.getByText('profile.ts').waitFor()
    await page.locator('.identity-photo').waitFor()
    await page.getByRole('link', {name:'Open Three ways to begin'}).waitFor()
    await page.getByRole('link', {name:'Open GameVault'}).waitFor()
    await page.getByRole('link', {name:'Open Reels'}).waitFor()
    assert.equal(await page.locator('a.work-card[href="/tp1/"]').count(),1)
    assert.equal(await page.locator('a.work-card[href="/social/"]').count(),1)
    assert.equal(await page.locator('a[href="https://www.linkedin.com/in/bassem-charfi-61994933a/"]').count(),1)
    assert.equal(await page.locator('a[href="https://github.com/bassem-ch007"]').count(),1)
    await page.getByRole('button', {name:'View details for Northstar'}).click()
    await page.getByRole('dialog').getByRole('link', {name:/View project source/}).waitFor()
    await page.getByRole('button', {name:'Close project details'}).click()
    assert.equal(await page.getByRole('dialog').count(),0)
    await page.getByRole('button', {name:'Backend'}).click()
    assert.equal(await page.locator('.work-card').count(),1)
    await page.getByRole('button', {name:'All work'}).click()
    assert.equal(await page.locator('.work-card').count(),10)
  })

  await check('Reels: app renders', async page => {
    await page.goto(base + '/social/', {waitUntil:'domcontentloaded'})
    assert.ok((await page.locator('body').innerText()).trim().length > 10)
  })
} finally {
  await browser.close()
}
if (failures) process.exitCode = 1
