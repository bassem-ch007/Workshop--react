const { test, after } = require('node:test')
const assert = require('node:assert/strict')
const app = require('../server')

const server = app.listen(0)
after(() => server.close())
const base = () => `http://127.0.0.1:${server.address().port}`

test('GET / returns the minimal HTML landing page', async () => {
  const response = await fetch(base() + '/')
  assert.equal(response.status, 200)
  assert.match(response.headers.get('content-type'), /text\/html/)
  assert.match(await response.text(), /Atelier Express/)
})

test('POST /api/users adds a user; GET /api/users lists it', async () => {
  const initial = await fetch(base() + '/api/users')
  assert.equal(initial.status, 200)
  assert.deepEqual(await initial.json(), [])

  const body = { name: 'Ahmed', email: 'ahmed@gmail.com', age: 22 }
  const response = await fetch(base() + '/api/users', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  assert.equal(response.status, 201)
  const created = await response.json()
  assert.deepEqual(created, { id: 1, ...body })

  const usersResponse = await fetch(base() + '/api/users')
  assert.deepEqual(await usersResponse.json(), [created])
})

test('POST /api/users rejects missing required fields', async () => {
  const response = await fetch(base() + '/api/users', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Missing email' })
  })
  assert.equal(response.status, 400)
})

test('GET /shop renders open.ejs or close.ejs', async () => {
  const response = await fetch(base() + '/shop')
  assert.equal(response.status, 200)
  assert.match(response.headers.get('content-type'), /text\/html/)
  assert.match(await response.text(), /Notre boutique est actuellement ouverte|notre boutique est actuellement fermée/)
})

test('GET /styles.css serves shared minimal styling', async () => {
  const response = await fetch(base() + '/styles.css')
  assert.equal(response.status, 200)
  assert.match(await response.text(), /\.page/)
})
