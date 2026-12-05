const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const mongoose = require('mongoose')

const database = process.env.MONGODB_URI
if (!database || !new URL(database).pathname.endsWith('/workshop_integration_test')) {
  throw new Error('MONGODB_URI must point to workshop_integration_test only')
}

process.env.PORT = '0'
process.env.CORS_ORIGIN = 'http://localhost:5173'
const { start } = require('../server')
let server, base

before(async () => {
  server = await start()
  base = 'http://127.0.0.1:' + server.address().port + '/api/mern'
  await mongoose.connection.db.dropDatabase()
})

after(async () => {
  if (server) await new Promise((resolve, reject) => server.close(err => err ? reject(err) : resolve()))
  if (mongoose.connection.readyState !== 0) await mongoose.disconnect()
})

async function request(path, method = 'GET', body) {
  const response = await fetch(base + path, {
    method,
    headers: { 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body)
  })
  return { status: response.status, data: await response.json() }
}

test('MongoDB: CRUD for olive varieties', async () => {
  assert.equal((await request('/health')).data.status, 'ok')
  const tree = {
    name: 'Chemlali', origin: 'Tunisia', use: 'Olive oil',
    harvestSeason: 'Autumn', description: 'Tunisian variety',
    careTips: 'Carefully prune when appropriate'
  }
  const created = await request('/trees/', 'POST', tree)
  assert.equal(created.status, 201)
  const id = created.data.item._id
  assert.ok(mongoose.isValidObjectId(id))
  assert.equal((await request('/trees/')).data.items.length, 1)
  assert.equal((await request('/trees/' + id)).data.item.name, tree.name)
  const changed = await request('/trees/' + id, 'PUT', { origin: 'Central Tunisia' })
  assert.equal(changed.data.item.origin, 'Central Tunisia')
  assert.equal((await request('/trees/', 'POST', { name: 'Missing data' })).status, 400)
  assert.equal((await request('/trees/' + id, 'DELETE')).status, 200)
  assert.equal((await request('/trees/' + id)).status, 404)
})

test('MongoDB: CRUD for pruning and grafting techniques', async () => {
  const technique = {
    title: 'Cleft grafting', type: 'Grafting',
    bestSeason: 'Spring', difficulty: 'Advanced',
    tools: 'Grafting knife', steps: 'Prepare compatible material',
    benefits: 'Joins plant material'
  }
  const created = await request('/techniques/', 'POST', technique)
  assert.equal(created.status, 201)
  const id = created.data.item._id
  assert.equal((await request('/techniques/')).data.items.length, 1)
  const changed = await request('/techniques/' + id, 'PUT', { difficulty: 'Intermediate' })
  assert.equal(changed.data.item.difficulty, 'Intermediate')
  assert.equal((await request('/techniques/', 'POST', { ...technique, type: 'Unknown' })).status, 400)
  assert.equal((await request('/techniques/' + id, 'DELETE')).status, 200)
  assert.equal((await request('/techniques/' + id)).status, 404)
})

test('API rejects invalid IDs and malformed JSON', async () => {
  assert.equal((await request('/trees/invalid-id')).status, 400)
  assert.equal((await request('/nonexistent')).status, 404)
  const response = await fetch(base + '/trees/', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{invalid'
  })
  assert.equal(response.status, 400)
})

test('CORS allows configured frontend origin', async () => {
  const response = await fetch(base + '/health', { headers: { origin: 'http://localhost:5173' } })
  assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:5173')
})


test('API accepts embedded Base64 JPEG images in CRUD requests', async () => {
  const photo = 'data:image/jpeg;base64,' + Buffer.alloc(280 * 1024, 1).toString('base64')
  const payload = {
    name: 'Image test olive', origin: 'Tunisia', use: 'Olive oil',
    harvestSeason: 'Autumn', description: 'Base64 storage check',
    careTips: 'Prune carefully', image: photo, fruitImage: photo
  }
  const created = await request('/trees/', 'POST', payload)
  assert.equal(created.status, 201)
  assert.equal(created.data.item.image, photo)
  const id = created.data.item._id
  const updated = await request('/trees/' + id, 'PUT', { image: photo })
  assert.equal(updated.status, 200)
  assert.equal(updated.data.item.image, photo)
  assert.equal((await request('/trees/' + id, 'DELETE')).status, 200)
})
