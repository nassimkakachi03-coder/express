# Express Working Hours App

Application Express simple avec trois pages : Accueil, Nos services, Nous contacter.

Fonctionnalités
- Navigation entre les pages
- Middleware personnalisé : disponible uniquement du lundi au vendredi, de 9h à 17h (heure du serveur)
- Pages stylisées avec CSS

Installation

```bash
cd express
npm install
npm start
```

Ouvrir http://localhost:3000

Remarque : l'heure utilisée pour autoriser l'accès est l'heure locale du serveur (machine où Node tourne). Si vous testez hors des horaires, vous verrez la page d'indisponibilité.
