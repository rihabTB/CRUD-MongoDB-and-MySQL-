require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const noSQL = require('./controllers/NoSQLcontroller');
const sql = require('./controllers/SQLcontroller');

require('./config/db'); // MySQL

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'));

// MongoDB Routes 
app.post('/mongo/products', noSQL.createProduct);
app.get('/mongo/products', noSQL.getProducts);
app.get('/mongo/products/:id', noSQL.getProduct);
app.put('/mongo/products/:id', noSQL.updateProduct);
app.delete('/mongo/products/:id', noSQL.deleteProduct);

// MySQL Routes 
app.post('/sql/products', sql.createProductSQL);
app.get('/sql/products', sql.getProductsSQL);
app.get('/sql/products/:id', sql.getProductSQL);
app.put('/sql/products/:id', sql.updateProductSQL);
app.delete('/sql/products/:id', sql.deleteProductSQL);

app.listen(5000, () => console.log('Server running'));