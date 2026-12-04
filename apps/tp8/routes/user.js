const express = require('express')
const router = express.Router()

// Démonstration uniquement : les utilisateurs disparaissent au redémarrage.
const users = []
let nextId = 1

router.get('/users', (req, res) => {
  res.json(users)
})

router.post('/users', (req, res) => {
  const { name, email, age } = req.body || {}
  if (typeof name !== 'string' || !name.trim() ||
      typeof email !== 'string' || !email.trim() ||
      !Number.isInteger(age) || age < 0) {
    return res.status(400).json({ error: 'Fournir name, email et age (nombre entier positif).' })
  }

  const user = { id: nextId++, name: name.trim(), email: email.trim(), age }
  users.push(user)
  res.status(201).json(user)
})

module.exports = router
