const express = require("express");
const router = express.Router();
const db = require("../db");

// LISTAR PRODUCTOS
router.get("/", (req, res) => {
  const sql = "SELECT * FROM productos ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Error al listar productos" });
    }

    res.json(results);
  });
});

// REGISTRAR PRODUCTO
router.post("/", (req, res) => {
  const {
    nombre,
    categoria,
    stock,
    stock_min,
    precio_compra,
    precio_venta,
    fecha_vencimiento
  } = req.body;

  const sql = `
    INSERT INTO productos
    (nombre, categoria, stock, stock_min, precio_compra, precio_venta, fecha_vencimiento)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [nombre, categoria, stock, stock_min, precio_compra, precio_venta, fecha_vencimiento],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ error: "Error al registrar producto" });
      }

      res.json({
        mensaje: "Producto registrado correctamente",
        id: result.insertId
      });
    }
  );
});

// EDITAR PRODUCTO
router.put("/:id", (req, res) => {
  const { id } = req.params;

  const {
    nombre,
    categoria,
    stock,
    stock_min,
    precio_compra,
    precio_venta,
    fecha_vencimiento
  } = req.body;

  const sql = `
    UPDATE productos SET
    nombre = ?,
    categoria = ?,
    stock = ?,
    stock_min = ?,
    precio_compra = ?,
    precio_venta = ?,
    fecha_vencimiento = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [nombre, categoria, stock, stock_min, precio_compra, precio_venta, fecha_vencimiento, id],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ error: "Error al editar producto" });
      }

      res.json({ mensaje: "Producto actualizado correctamente" });
    }
  );
});

// ELIMINAR PRODUCTO
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM productos WHERE id = ?";

  db.query(sql, [id], (err) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Error al eliminar producto" });
    }

    res.json({ mensaje: "Producto eliminado correctamente" });
  });
});

module.exports = router;