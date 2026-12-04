const express = require('express')
const path = require('node:path')
const userRoutes = require('./routes/user')

const app = express()
const port = Number(process.env.PORT || 5000)

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.json())
app.use('/api', userRoutes)

app.get('/', (req, res) => {
  res.send('Serveur Express démarré. Tester /api/users ou /shop.')
})

app.get('/shop', (req, res) => {
  const hour = new Date().getHours()
  if (hour > 8 && hour < 18) {
    return res.render('open')
  }
  return res.render('close')
})

if (require.main === module) {
  app.listen(port, () => console.log(`Serveur Express démarré sur http://localhost:${port}`))
}

module.exports = app
