const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Fichiers statiques
app.use(express.static(path.join(__dirname, "public")));

// Middleware: accès Lun–Ven 9h–17h (heure serveur)
function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // day: 0=dimanche, 6=samedi
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17; // 9h <= heure < 17h

  if (isWeekday && isWorkingHour) return next();

  // Hors horaires: page d'indisponibilité
  res.status(503).render("offline", {
    message:
      "Le site est disponible du lundi au vendredi de 9h à 17h (heure du serveur).",
    now: now.toString(),
  });
}

// Routes protégées
app.get("/", workingHours, (req, res) => {
  res.render("home");
});

app.get("/services", workingHours, (req, res) => {
  res.render("services");
});

app.get("/contact", workingHours, (req, res) => {
  res.render("contact");
});

// 404
app.use((req, res) => {
  res.status(404).send("Page non trouvée");
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
