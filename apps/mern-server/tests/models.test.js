const { test } = require('node:test')
const assert = require('node:assert/strict')
const OliveTree = require('../models/OliveTree')
const Technique = require('../models/Technique')

test('olive variety requires its story and care details', async () => {
  const tree = new OliveTree({
    name: 'Chemlali',
    origin: 'Tunisia',
    use: 'Olive oil',
    harvestSeason: 'Autumn',
    description: 'A Tunisian variety.',
    careTips: 'Keep the canopy healthy.'
  })
  await tree.validate()
  assert.equal(tree.name, 'Chemlali')
  await assert.rejects(new OliveTree({ name: 'Unknown' }).validate(), /required/)
})

test('olive use must match one of the supported choices', async () => {
  const tree = new OliveTree({
    name: 'Sample', origin: 'Tunisia', use: 'Invalid',
    harvestSeason: 'Autumn', description: 'Sample', careTips: 'Sample'
  })
  await assert.rejects(tree.validate(), /use/)
})

test('technique validates type and difficulty', async () => {
  const sample = {
    title: 'Formative pruning', type: 'Pruning',
    bestSeason: 'Dormant period', difficulty: 'Beginner',
    tools: 'Pruning shears', steps: 'Select branches', benefits: 'Shape'
  }
  await new Technique(sample).validate()
  await assert.rejects(new Technique({ ...sample, type: 'Other' }).validate(), /type/)
  await assert.rejects(new Technique({ ...sample, difficulty: 'Impossible' }).validate(), /difficulty/)
})

test('olive variety accepts separate tree and fruit photos', async () => {
  const tree = new OliveTree({
    name: 'Koroneiki', origin: 'Greece', use: 'Olive oil',
    harvestSeason: 'Autumn', description: 'An olive variety.',
    careTips: 'Keep a healthy canopy.',
    image: 'https://example.org/tree.jpg',
    fruitImage: 'https://example.org/fruit.jpg'
  })
  await tree.validate()
  assert.notEqual(tree.image, tree.fruitImage)
})

test('seeded technique stories contain real line breaks', () => {
  const { methods } = require('../scripts/seed')
  assert.equal(methods.length, 7)
  for (const item of methods) {
    assert.ok(item.steps.includes('\n'), item.title + ' should have separate steps')
    assert.ok(!item.steps.includes('\\n'), item.title + ' should not contain visible \\n')
  }
})

test('starter photos are unique across varieties and techniques', () => {
  const { varieties, methods } = require('../scripts/seed')
  const allPhotos = [
    ...varieties.flatMap(variety => [variety.image, variety.fruitImage]),
    ...methods.map(technique => technique.image)
  ]
  assert.equal(allPhotos.length, 35)
  assert.equal(new Set(allPhotos).size, allPhotos.length)
  for (const variety of varieties) {
    assert.ok(variety.imageSource && variety.fruitImageSource)
  }
})
