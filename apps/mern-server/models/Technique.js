const mongoose = require('mongoose')

const techniqueSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  type: { type: String, enum: ['Pruning', 'Grafting'], required: true },
  bestSeason: { type: String, required: true, trim: true },
  difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true },
  tools: { type: String, required: true, trim: true },
  steps: { type: String, required: true, trim: true },
  benefits: { type: String, required: true, trim: true },
  image: { type: String, default: '' },
  imageSource: { type: String, default: '' }
}, { timestamps: true })

module.exports = mongoose.model('Technique', techniqueSchema)
