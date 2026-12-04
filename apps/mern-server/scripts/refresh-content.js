// Refresh the starter library's photos and fix literal '\\n' in previously saved stories.
// Only updates entries with matching starter names/titles. It does not remove records,
// change user-written descriptions, or create duplicates.
// Usage: npm run refresh-content -w @workshop/mern-server
require('dotenv').config()
const mongoose = require('mongoose')
const OliveTree = require('../models/OliveTree')
const Technique = require('../models/Technique')
const { varieties, methods } = require('./seed')

async function refresh() {
  if (!process.env.MONGODB_URI) throw new Error('Set MONGODB_URI in apps/mern-server/.env')
  await mongoose.connect(process.env.MONGODB_URI)
  try {
    let updated = 0
    for (const item of varieties) {
      const changes = {
        image: item.image,
        imageSource: item.imageSource,
        fruitImage: item.fruitImage,
        fruitImageSource: item.fruitImageSource
      }
      const result = await OliveTree.updateOne({ name: item.name }, { $set: changes })
      updated += result.matchedCount
    }
    console.log('Refreshed photos on ' + updated + ' known olive varieties')

    updated = 0
    for (const item of methods) {
      const existing = await Technique.findOne({ title: item.title })
      if (!existing) continue
      const changes = { image: item.image, imageSource: item.imageSource }
      if (existing.steps?.includes('\\n')) {
        changes.steps = existing.steps.replace(/\\n/g, '\n')
      }
      await Technique.updateOne({ _id: existing._id }, { $set: changes })
      updated++
    }
    console.log('Refreshed photos and formatting on ' + updated + ' known techniques')
  } finally {
    await mongoose.disconnect()
  }
}

if (require.main === module) refresh().catch(error => {
  console.error(error)
  process.exitCode = 1
})
module.exports = { refresh }
