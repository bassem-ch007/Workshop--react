const express = require('express')
const path = require('node:path')
const userRoutes = require('./routes/user')

const app = express()
const port = Number(process.env.PORT || 5000)

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))
app.use('/api', userRoutes)

app.get('/', (req, res) => {
  res.type('html').send(`<!doctype html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>TP8 — Express</title>
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <main class="page">
    <span class="eyebrow">TP8 · EXPRESS & EJS</span>
    <h1>Atelier Express</h1>
    <p>Un petit serveur Node.js pour expérimenter les routes HTTP et les vues EJS.</p>
    <div class="links">
      <a href="/api/users"><strong>GET /api/users</strong><span>Voir les utilisateurs au format JSON ↗</span></a>
      <a href="/shop"><strong>GET /shop</strong><span>Afficher la vue EJS selon l'heure ↗</span></a>
    </div>
    <p class="hint">Ajoutez un utilisateur avec curl ou Postman (POST /api/users), puis actualisez la liste.</p>
    <pre class="curl-example"><code>curl -X POST http://localhost:5000/api/users \\
  -H 'Content-Type: application/json' \\
  -d '{"name":"Ahmed","email":"ahmed@gmail.com","age":22}'</code></pre>
  </main>
</body>
</html>`)
})

app.get('/shop', (req, res) => {
  const hour = new Date().getHours()
  return res.render(hour > 8 && hour < 18 ? 'open' : 'close')
})

if (require.main === module) {
  app.listen(port, () => console.log(`Serveur Express démarré sur http://localhost:${port}`))
}

module.exports = app
