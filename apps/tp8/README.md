# TP8 — Développement Backend avec Express.js

Conforme aux exercices du TP8 : serveur Express (port 5000), routes organisées dans `routes/user.js`, méthodes GET et POST, lecture de `req.body`, tests Postman, et affichage conditionnel de deux vues EJS.

## Exécution

Depuis la racine du monorepo :

```bash
npm install
npm run dev -w @workshop/tp8
```

- `http://localhost:5000/` : confirmation du démarrage du serveur
- `http://localhost:5000/api/users` : GET, affiche « Liste des utilisateurs »
- `http://localhost:5000/shop` : affiche `open.ejs` si l'heure est strictement supérieure à 8 et inférieure à 18, sinon `close.ejs`

## Postman — Exercice 3

GET `http://localhost:5000/api/users`.

POST `http://localhost:5000/api/users` avec Body → raw → JSON :

```json
{
  "name": "Ahmed",
  "email": "ahmed@gmail.com",
  "age": 22
}
```

Le serveur retourne les informations envoyées au format JSON.

## EJS

`app.set('view engine', 'ejs')` active le moteur de templates. `res.render('open')` transforme le fichier `views/open.ejs` en HTML, et `res.render('close')` fait de même avec `views/close.ejs`. Le choix de la vue dépend de `new Date().getHours()` dans `server.js`.

Les fichiers `.ejs` contiennent ici du HTML simple, conformément au sujet ; aucun composant React ni partial EJS n'est nécessaire.
