require('dotenv').config();
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const userRoutes = require('./user');  // Importation des routes utilisateur

dotenv.config();  // Charger les variables d'environnement depuis .env

const app = express();
const PORT = 5000;

app.use(cors());  // Activer CORS
app.use(express.json());  // Pour parser les données JSON envoyées dans le body des requêtes
app.use("/login", userRoutes);
// Utilisation des routes utilisateur


// Lancer le serveur
app.listen(PORT, () => {
    console.log(`Serveur Node.js démarré sur http://localhost:${PORT}`);
});
