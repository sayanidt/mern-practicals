const express = require('express');
const products = require('./Products');

const app = express();
const PORT = 9001;

// Middleware for parsing JSON body
app.use(express.json());

// Exercise 1 a: GET route for homepage
app.get('/', (req, res) => {
    res.send("Courses Offered response.");
});

// Exercise 2: Routes for products

// GET route to view products (optional but helpful for testing)
app.get('/products', (req, res) => {
    res.json(products);
});

// POST route for creating a new product
app.post('/products', (req, res) => {
    const newProduct = req.body;
    
    // Auto-increment ID if not provided
    if (!newProduct.id) {
        const maxId = products.length > 0 ? Math.max(...products.map(p => p.id)) : 0;
        newProduct.id = maxId + 1;
    }
    
    products.push(newProduct);
    res.status(201).json({ message: "Product created successfully", product: newProduct });
});

// PUT route for updating a product
app.put('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === productId);
    
    if (index !== -1) {
        // Update the product, maintaining its id
        products[index] = { ...products[index], ...req.body, id: productId };
        res.json({ message: "Product updated successfully", product: products[index] });
    } else {
        res.status(404).json({ message: "Product not found" });
    }
});

// DELETE route for deleting a specific product
app.delete('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === productId);
    
    if (index !== -1) {
        const deletedProduct = products.splice(index, 1);
        res.json({ message: "Product deleted successfully", product: deletedProduct[0] });
    } else {
        res.status(404).json({ message: "Product not found" });
    }
});

// Exercise 1 b: App should listen on specific port no-9001
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
