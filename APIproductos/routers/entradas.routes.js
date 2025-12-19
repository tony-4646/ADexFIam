const express = require("express");
const db = require("../config/db"); 
const router = express.Router();
const ntabla = "entradas";

// TODOS
router.get("/", (req, res) => {
    const sql = `
        SELECT 
            e.eid, 
            e.ecantidad, 
            e.efechaentrada, 
            e.eobservaciones,
            p.p2nombreproducto AS producto,
            pr.p1empresa AS empresa_proveedor
        FROM ${ntabla} e
        INNER JOIN productos p ON e.p2id = p.p2id
        INNER JOIN proveedores pr ON p.p1id = pr.p1id
        ORDER BY e.efechaentrada DESC`;

    db.query(sql, (err, lista_entradas) => {
        if (err) {
            console.error("Error al obtener entradas:", err.message);
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json({ entradas: lista_entradas });
    });
});

// CREATE
router.post("/", (req, res) => {
    const { p2id, ecantidad, eobservaciones } = req.body;
    const sql = `INSERT INTO ${ntabla} (p2id, ecantidad, eobservaciones) VALUES (?, ?, ?)`;
    
    db.query(sql, [p2id, ecantidad, eobservaciones], (err, resultado) => {
        if (err) {
            console.error("Error al registrar entrada:", err.message);
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ 
            msg: "Entrada registrada correctamente",
            id_entrada: resultado.insertId
        });
    });
});

module.exports = router;