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
