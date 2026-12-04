# TP8 — Express et EJS

Mini-projet pédagogique : Express (port 5000), `express.Router()`, GET/POST, `req.body` et rendu EJS selon l'heure.

Pour rendre les tests GET et POST visibles dans un navigateur, nous avons ajouté **une liste d'utilisateurs en mémoire**. Ce stockage est une extension de démonstration : **les données sont perdues au redémarrage du serveur** et aucun SGBD n'est nécessaire.

## Démarrage

Depuis la racine du dépôt :

```bash
npm install
npm run dev -w @workshop/tp8
```

## Routes

- `http://localhost:5000/` : page HTML d'accueil avec liens
- `GET http://localhost:5000/api/users` : renvoie les utilisateurs au format JSON (au départ `[]`)
- `POST http://localhost:5000/api/users` : ajoute un utilisateur à la liste en mémoire (HTTP 201)
- `http://localhost:5000/shop` : affiche `open.ejs` si `8 < hour < 18`, sinon `close.ejs`

## Tester avec curl

Dans un autre terminal :

```bash
curl -i -X POST http://localhost:5000/api/users \
  -H 'Content-Type: application/json' \
  -d '{"name":"Ahmed","email":"ahmed@gmail.com","age":22}'

curl http://localhost:5000/api/users
```

Ouvrir ensuite `http://localhost:5000/api/users` dans le navigateur et rafraîchir après chaque POST. Le navigateur affiche le JSON reçu ; il ne s'agit pas d'une page HTML supplémentaire.

## EJS

`app.set('view engine', 'ejs')` configure Express pour transformer `views/open.ejs` ou `views/close.ejs` en HTML via `res.render(...)`. Les deux vues et la page d'accueil partagent uniquement `public/styles.css` ; aucun composant React, partial EJS ou bibliothèque CSS n'est nécessaire.
