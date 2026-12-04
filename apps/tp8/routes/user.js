const express = require('express')
const router = express.Router()

router.get('/users', (req, res) => {
  res.send('Liste des utilisateurs')
})

router.post('/users', (req, res) => {
  const { name, email, age } = req.body
  res.json({ name, email, age })
})

module.exports = router
