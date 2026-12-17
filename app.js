const express = require('express');
const productRoutes = require('./routes/products');
const categoryRoutes = require('./routes/categories');

const app = express();

app.use('/products', productRoutes);
app.use('/categories', categoryRoutes);

app.listen(4000, () => {
  console.log('Server is running on http://localhost:4000');
});
