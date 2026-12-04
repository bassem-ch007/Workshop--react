const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const mongoose = require('mongoose')

const database = process.env.MONGODB_URI
if (!database || !new URL(database).pathname.endsWith('/workshop_integration_test')) throw new Error('MONGODB_URI must point to workshop_integration_test only')
process.env.PORT = '0'
process.env.CORS_ORIGIN = 'http://localhost:5173'
const { start } = require('../server')
let server, base

before(async () => {
  server = await start()
  const address = server.address()
  base = `http://127.0.0.1:${address.port}/api/mern`
  await mongoose.connection.db.dropDatabase()
  // Recreate unique indexes after resetting the disposable database.
  await require('../models/User').syncIndexes()
})

after(async () => {
  if (server) await new Promise((resolve, reject) => server.close(err => err ? reject(err) : resolve()))
  if (mongoose.connection.readyState !== 0) await mongoose.disconnect()
})

const request = async (path, method = 'GET', body, headers = {}) => {
  const response = await fetch(base + path, {
    method, headers: {'content-type': 'application/json', ...headers},
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  return { status: response.status, data: await response.json(), headers: response.headers }
}

test('real MongoDB: health, user/product CRUD, validation and errors', async () => {
  const health = await request('/health')
  assert.equal(health.status, 200)
  assert.equal(health.data.status, 'ok')

  const user = { name: 'Ahmed', age: 22, email: 'ahmed.integration@example.test', isAdmin: false }
  const created = await request('/users/', 'POST', user)
  assert.equal(created.status, 201)
  const userId = created.data.item._id
  assert.ok(mongoose.isValidObjectId(userId))

  const list = await request('/users/')
  assert.equal(list.status, 200)
  assert.equal(list.data.items.length, 1)

  const detail = await request('/users/' + userId)
  assert.equal(detail.data.item.email, user.email)

  const updated = await request('/users/' + userId, 'PUT', { name: 'Ahmed Updated', age: 23 })
  assert.equal(updated.status, 200)
  assert.equal(updated.data.item.name, 'Ahmed Updated')

  const duplicate = await request('/users/', 'POST', user)
  assert.equal(duplicate.status, 409)

  const invalidUser = await request('/users/', 'POST', { name: '', email: 'bad', age: -1 })
  assert.equal(invalidUser.status, 400)

  const invalidId = await request('/users/not-a-valid-id')
  assert.equal(invalidId.status, 400)

  const product = await request('/products/', 'POST', { nameproduct: 'Notebook', price: 12.5 })
  assert.equal(product.status, 201)
  const productId = product.data.item._id
  const updatedProduct = await request('/products/' + productId, 'PUT', { price: 15 })
  assert.equal(updatedProduct.status, 200)
  assert.equal(updatedProduct.data.item.price, 15)

  const invalidProduct = await request('/products/', 'POST', { nameproduct: 'Invalid', price: -1 })
  assert.equal(invalidProduct.status, 400)

  assert.equal((await request('/products/' + productId, 'DELETE')).status, 200)
  assert.equal((await request('/products/' + productId)).status, 404)
  assert.equal((await request('/users/' + userId, 'DELETE')).status, 200)
  assert.equal((await request('/users/' + userId)).status, 404)

  assert.equal((await request('/unknown')).status, 404)

  const malformed = await fetch(base + '/users/', {
    method: 'POST', headers: {'content-type':'application/json'}, body: '{broken-json'
  })
  assert.equal(malformed.status, 400)
})

test('CORS allows configured frontend origin', async () => {
  const response = await fetch(base + '/health', {headers:{origin:'http://localhost:5173'}})
  assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:5173')
})
