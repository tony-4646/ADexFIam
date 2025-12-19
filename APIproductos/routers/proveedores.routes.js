const express = require("express");
const db = require("../config/db"); 
const router = express.Router();
const ntabla = "proveedores";

// TODOS
router.get("/", (req, res) => {
    const sql = `SELECT * FROM ${ntabla}`;
    db.query(sql, (err, lista_proveedores) => {
        if (err) {
            console.error("Error al obtener proveedores:", err.message);
            return res.status(500).json({ error: err.message });
        } else {
            return res.status(200).json({ proveedores: lista_proveedores });
        }
    });
});

// UNO
router.get("/:id", (req, res) => {
    const { id } = req.params;
    const sql = `SELECT * FROM ${ntabla} WHERE p1id = ?`;
    
    db.query(sql, [id], (err, proveedor) => {
        if (err) {
            console.error(`Error al obtener proveedor con ID ${id}:`, err.message);
            return res.status(500).json({ error: err.message });
        }
        if (proveedor.length === 0) {
            return res.status(404).json({ error: "Proveedor no encontrado" });
        }

        return res.status(200).json({ proveedor: proveedor[0] });
    });
});

// CREATE
router.post("/", (req, res) => {
    const { p1empresa, p1nombrecontacto, p1telefono, p1email } = req.body;
    
    const sql = `INSERT INTO ${ntabla} (p1empresa, p1nombrecontacto, p1telefono, p1email) VALUES (?, ?, ?, ?)`;
    
    db.query(sql, [p1empresa, p1nombrecontacto, p1telefono, p1email], (err, resultado) => {
        if (err) {
            console.error("Error al insertar proveedor:", err.message);
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ 
            msg: "Proveedor creado correctamente",
            proveedor: { 
                p1id: resultado.insertId, 
                p1empresa, 
                p1nombrecontacto,
                p1telefono,
                p1email,
                p1estado: '2' 
            } 
        });
    });
});

// UPDATE
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { p1empresa, p1nombrecontacto, p1telefono, p1email } = req.body;
    
    const sql = `UPDATE ${ntabla} SET p1empresa = ?, p1nombrecontacto = ?, p1telefono = ?, p1email = ? WHERE p1id = ?`;
    
    db.query(sql, [p1empresa, p1nombrecontacto, p1telefono, p1email, id], (err, resultado) => {
        if (err) {
            console.error(`Error al actualizar proveedor con ID ${id}:`, err.message);
            return res.status(500).json({ error: err.message });
        }
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ message: 'Proveedor no encontrado' });
        }
        res.status(200).json({ message: 'Proveedor actualizado correctamente' });
    });
});

// DESACTIVAR
router.patch('/desactivar/:id', (req, res) => {
    const { id } = req.params;
    
    const sql = `UPDATE ${ntabla} SET p1estado = '1' WHERE p1id = ?`;
    
    db.query(sql, [id], (err, resultado) => {
        if (err) {
            console.error(`Error al desactivar proveedor con ID ${id}:`, err.message);
            return res.status(500).json({ error: err.message });
        }
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ message: 'Proveedor no encontrado' });
        }
        res.status(200).json({ message: 'Proveedor desactivado correctamente' });
    });
});

// ACTIVAR
router.patch('/activar/:id', (req, res) => {
    const { id } = req.params;
    
    const sql = `UPDATE ${ntabla} SET p1estado = '2' WHERE p1id = ?`;
    
    db.query(sql, [id], (err, resultado) => {
        if (err) {
            console.error(`Error al activar proveedor con ID ${id}:`, err.message);
            return res.status(500).json({ error: err.message });
        }
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ message: 'Proveedor no encontrado' });
        }
        res.status(200).json({ message: 'Proveedor activado correctamente' });
    });
});

module.exports = router;