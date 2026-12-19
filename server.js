const path = require('path');
const express = require('express');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const errorHandler = require('./utils/errorHandler');

const app = express();
app.use(express.json());

app.get('/api/products', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'products.html'));
});

app.post('/api/products', (req, res) => {
  console.log('Product received:', req.body);
  res.json(req.body);
});

app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/cart', cartRoutes);

app.use(errorHandler);

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
