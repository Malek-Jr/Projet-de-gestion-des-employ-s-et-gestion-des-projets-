const express = require('express');
const mysql = require('mysql2');

// Créer un router pour gérer les routes liées aux utilisateurs
const router = express.Router();

// Connexion à la base de données
const db = mysql.createConnection({
    host: process.env.DB_HOST,  // Utilisation de variables d'environnement pour la sécurité
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Vérification de la connexion à la base de données
db.connect((err) => {
    if (err) {
        console.error('Erreur de connexion à la base de données:', err);
        return;
    }
    console.log('Connexion à la base de données réussie');
});

// Route pour la connexion de l'utilisateur
router.post('/', (req, res) => {
    const { identi, mdp } = req.body;  // Récupérer les données envoyées par le frontend

    const sql = 'SELECT * FROM userss WHERE identi = ? AND mdp = ?';  // Requête de connexion
    db.query(sql, [identi, mdp], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Erreur lors de la connexion' });
        }

        if (results.length === 0) {
            return res.status(404).json(0);  // Si aucun utilisateur trouvé
        }

        const user = results[0];  // Si un utilisateur est trouvé, on récupère ses informations
        res.json({
            nom: user.nom,
            prenom: user.prenom,
            fonction: user.fonction,
        });
    });
});

module.exports = router;  // On exporte les routes pour les utiliser dans server.js
