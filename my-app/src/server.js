const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

// Sample product data (replace with your actual data source)
const products = [
  { id: 1, name: 'Chair 1', image: '/media/chair-1.png', description: 'A comfortable chair', price: 100 },
  { id: 2, name: 'Chair 2', image: '/media/chair-2.png', description: 'A stylish chair', price: 120 },
  { id: 3, name: 'Chair 3', image: '/media/chair-3.png', description: 'A modern chair', price: 150 }
];

app.get('/products', (req, res) => {
  res.json(products); // Send the product data as JSON
});

const port = 5000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});