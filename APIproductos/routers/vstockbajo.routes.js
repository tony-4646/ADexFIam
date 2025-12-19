const express = require("express");
const db = require("../config/db"); 
const router = express.Router();

// TODOS
router.get("/", (req, res) => {
    const sql = `SELECT * FROM vstockbajo`;
    
    db.query(sql, (err, reporte_stock) => {
        if (err) {
            console.error("Error al obtener el reporte de stock bajo:", err.message);
            return res.status(500).json({ error: err.message });
        } else {
            return res.status(200).json({ reporte: reporte_stock });
        }
    });
});

module.exports = router;