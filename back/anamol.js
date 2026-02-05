const express = require("express");
const router = express.Router();
const db = require("../db"); // Connexion à MySQL

router.get("/employes-activite", (req, res) => {
    const sql = "SELECT employe_id, nombre_connexions, heures_travail FROM activite_employes";
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: "Erreur lors de la récupération des données" });
        }
        res.json(results);
    });
});

module.exports = router;
