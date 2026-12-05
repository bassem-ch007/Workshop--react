require('dotenv').config()
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const OliveTree = require('./models/OliveTree')
const Technique = require('./models/Technique')
const buildRouter = require('./routes/crud')

const app = express()
const port = Number(process.env.PORT || 5001)
const origin = process.env.CORS_ORIGIN || 'http://localhost:5173'

app.use(cors({ origin: origin.split(',').map(value => value.trim()) }))
app.use(express.json({ limit: '100mb' }))

app.get('/api/mern/health', (req, res) => {
  res.json({ status: mongoose.connection.readyState === 1 ? 'ok' : 'disconnected' })
})
app.use('/api/mern/trees', buildRouter(OliveTree, [
  'name', 'origin', 'use', 'harvestSeason', 'description', 'careTips', 'image', 'imageSource', 'fruitImage', 'fruitImageSource'
]))
app.use('/api/mern/techniques', buildRouter(Technique, [
  'title', 'type', 'bestSeason', 'difficulty', 'tools', 'steps', 'benefits', 'image', 'imageSource'
]))
app.use((req, res) => res.status(404).json({ error: 'Route not found' }))
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    error: err.type === 'entity.parse.failed' ? 'Invalid JSON' : err.type === 'entity.too.large' ? 'Request exceeds the server JSON limit. Choose an image file to optimize it before saving.' : 'Request failed'
  })
})

async function start() {
  if (!process.env.MONGODB_URI) throw new Error('Set MONGODB_URI in apps/mern-server/.env')
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 })
  return app.listen(port, () => console.log('Little Olive Book API at http://localhost:' + port))
}

if (require.main === module) start().catch(err => {
  console.error(err.message)
  process.exitCode = 1
})

module.exports = { app, start }
