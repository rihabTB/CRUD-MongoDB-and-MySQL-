const db = require('../config/db');

// CREATE
exports.createProductSQL = (req, res) => {
  const { name, price, category, inStock } = req.body;

  const sql = `
    INSERT INTO products (name, price, category, inStock)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, price, category, inStock], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ id: result.insertId });
  });
};

// READ ALL
exports.getProductsSQL = (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// READ ONE
exports.getProductSQL = (req, res) => {
  db.query(
    'SELECT * FROM products WHERE id = ?',
    [req.params.id],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results[0]);
    }
  );
};

// UPDATE
exports.updateProductSQL = (req, res) => {
  const { name, price, category, inStock } = req.body;

  const sql = `
    UPDATE products
    SET name=?, price=?, category=?, inStock=?
    WHERE id=?
  `;

  db.query(
    sql,
    [name, price, category, inStock, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Updated' });
    }
  );
};

// DELETE
exports.deleteProductSQL = (req, res) => {
  db.query(
    'DELETE FROM products WHERE id=?',
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Deleted' });
    }
  );
};