const express = require("express");
const db = require("../config/db"); 
const router = express.Router();
const ntabla = "productos";

// TODOS
router.get("/", (req, res) => {
    const sql = `SELECT * FROM ${ntabla} WHERE p2estado = '2'`;
    db.query(sql, (err, lista_productos) => {
        if (err) {
            console.error("Error al obtener productos:", err.message);
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json({ productos: lista_productos });
    });
});

// UNO
router.get("/:id", (req, res) => {
    const { id } = req.params;
    const sql = `SELECT * FROM ${ntabla} WHERE p2id = ?`;
    
    db.query(sql, [id], (err, producto) => {
        if (err) {
            console.error(`Error al obtener producto ID ${id}:`, err.message);
            return res.status(500).json({ error: err.message });
        }
        if (producto.length === 0) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.status(200).json({ producto: producto[0] });
    });
});

// CREATE
router.post("/", (req, res) => {
    const { p2nombreproducto, p2descripcion, p2preciounitario, p2stock, p1id } = req.body;
    
    const sql = `INSERT INTO ${ntabla} (p2nombreproducto, p2descripcion, p2preciounitario, p2stock, p1id) VALUES (?, ?, ?, ?, ?)`;
    
    db.query(sql, [p2nombreproducto, p2descripcion, p2preciounitario, p2stock, p1id], (err, resultado) => {
        if (err) {
            console.error("Error al insertar producto:", err.message);
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ 
            msg: "Producto creado correctamente",
            producto: { 
                p2id: resultado.insertId, 
                p2nombreproducto, 
                p2stock,
                p2estado: '2' 
            } 
        });
    });
});

// UPDATE
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { p2nombreproducto, p2descripcion, p2preciounitario, p1id } = req.body;
    
    const sql = `UPDATE ${ntabla} SET p2nombreproducto = ?, p2descripcion = ?, p2preciounitario = ?, p1id = ? WHERE p2id = ?`;
    
    db.query(sql, [p2nombreproducto, p2descripcion, p2preciounitario, p1id, id], (err, resultado) => {
        if (err) {
            console.error(`Error al actualizar producto ID ${id}:`, err.message);
            return res.status(500).json({ error: err.message });
        }
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }
        res.status(200).json({ message: 'Producto actualizado correctamente' });
    });
});

// SOFT DELETE
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const sql = `UPDATE ${ntabla} SET p2estado = '1' WHERE p2id = ?`;
    
    db.query(sql, [id], (err, resultado) => {
        if (err) {
            console.error(`Error al desactivar producto ID ${id}:`, err.message);
            return res.status(500).json({ error: err.message });
        }
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }
        res.status(200).json({ message: 'Producto desactivado (Soft Delete) correctamente' });
    });
});

// RETIRO
router.post("/retiro", (req, res) => {
    const { p_id, p_cantidad_retirar } = req.body;

    if (!p_id || !p_cantidad_retirar) {
        return res.status(400).json({ error: "Faltan parámetros requeridos (p_id, p_cantidad_retirar)" });
    }

    const sql = `CALL pretiroproducto(?, ?)`;
    
    db.query(sql, [p_id, p_cantidad_retirar], (err, resultados) => {
        if (err) {
            console.error("Error al ejecutar retiro:", err.message);
            return res.status(500).json({ error: err.message });
        }
        
        const mensajeRespuesta = resultados[0][0].Mensaje;
        
        if (mensajeRespuesta.startsWith("Error")) {
            return res.status(400).json({ message: mensajeRespuesta });
        }

        res.status(200).json({ message: mensajeRespuesta });
    });
});

module.exports = router;