const { test, after } = require('node:test')
const assert = require('node:assert/strict')
const app = require('../server')

const server = app.listen(0)
after(() => server.close())
const base = () => `http://127.0.0.1:${server.address().port}`

test('GET / verifies that the Express server runs', async () => {
  const response = await fetch(base() + '/')
  assert.equal(response.status, 200)
  assert.match(await response.text(), /Serveur Express démarré/)
})

test('GET /api/users displays the requested message', async () => {
  const response = await fetch(base() + '/api/users')
  assert.equal(response.status, 200)
  assert.equal(await response.text(), 'Liste des utilisateurs')
})

test('POST /api/users returns req.body user information', async () => {
  const user = { name: 'Ahmed', email: 'ahmed@gmail.com', age: 22 }
  const response = await fetch(base() + '/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user),
  })
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), user)
})

test('GET /shop renders one of the two EJS pages', async () => {
  const response = await fetch(base() + '/shop')
  assert.equal(response.status, 200)
  assert.match(response.headers.get('content-type'), /text\/html/)
  const html = await response.text()
  assert.match(html, /Notre boutique est actuellement ouverte|notre boutique est actuellement fermée/)
})
