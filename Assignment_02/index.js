const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const products = [
    { id: 1, name: "Wireless Mouse", category: "Electronics", price: 799, stock: 25, rating: 4.3 },
    { id: 2, name: "Running Shoes", category: "Footwear", price: 2499, stock: 40, rating: 4.5 },
    { id: 3, name: "Laptop Stand", category: "Accessories", price: 999, stock: 30, rating: 4.2 },
    { id: 4, name: "Smart Watch", category: "Electronics", price: 4999, stock: 12, rating: 4.4 },
    { id: 5, name: "Backpack", category: "Fashion", price: 1599, stock: 50, rating: 4.1 }
];

app.get("/", (req, res) => {
    res.status(200).json("Server is running!");
});

app.get("/products", (req, res) => {
    res.status(200).json(products);
});

app.get("/products/:id", (req, res) => {
    let product = products.find((p) => {
        return p.id === Number(req.params.id);
    });

    if (!product) {
        return res.status(404).json("Product not found!");
    }

    res.status(200).json(product);
});

app.get("/products/category/:categoryName", (req, res) => {
    let filtered = products.filter((p) => {
        return p.category.toUpperCase() === req.params.categoryName.toUpperCase();
    });

    res.status(200).json(filtered);
});

app.post("/products", (req, res) => {
    let newProduct = req.body;
    newProduct.id = products.length + 1;

    products.push(newProduct);

    res.status(201).json(newProduct);
});

app.put("/products/:id", (req, res) => {
    let index = products.findIndex((p) => {
        return p.id === Number(req.params.id);
    });

    if (index === -1) {
        return res.status(404).json("Product not found!");
    }

    products[index] = {
        id: products[index].id,
        name: req.body.name,
        category: req.body.category,
        price: req.body.price,
        stock: req.body.stock,
        rating: req.body.rating
    };

    res.status(200).json(products[index]);
});

app.put("/products/:id/stock", (req, res) => {
    let product = products.find((p) => {
        return p.id === Number(req.params.id);
    });

    if (!product) {
        return res.status(404).json("Product not found!");
    }

    product.stock = req.body.stock;

    res.status(200).json(product);
});

app.put("/products/:id/price", (req, res) => {
    let product = products.find((p) => {
        return p.id === Number(req.params.id);
    });

    if (!product) {
        return res.status(404).json("Product not found!");
    }

    product.price = req.body.price;

    res.status(200).json(product);
});

app.listen(4000, () => {
    console.log("Server started on port 4000");
});