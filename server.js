const path = require('path');
const express = require('express');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');

const app = express();

app.get('/api/products', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'products.html'));
});

app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/cart', cartRoutes);

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
