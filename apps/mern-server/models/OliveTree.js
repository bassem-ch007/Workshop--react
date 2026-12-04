const mongoose = require('mongoose')

const oliveTreeSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  origin: { type: String, required: true, trim: true },
  use: { type: String, enum: ['Olive oil', 'Table olives', 'Both'], required: true },
  harvestSeason: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  careTips: { type: String, required: true, trim: true },
  image: { type: String, default: '' },
  imageSource: { type: String, default: '' },
  fruitImage: { type: String, default: '' },
  fruitImageSource: { type: String, default: '' }
}, { timestamps: true })

module.exports = mongoose.model('OliveTree', oliveTreeSchema)
