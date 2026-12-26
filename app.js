
const express = require("express");
const { randomUUID } = require("crypto");

const app = express();
const port = 3000;

// Middleware to read JSON request bodies
app.use(express.json());

// Temporary storage for products
const products = [];

// 1. HOME ROUTE
app.get("/", (req, res) => {
    res.status(200).send("Welcome to my Product API");
});

// 2. CREATE A PRODUCT (POST)
app.post("/products", (req, res) => {
    const {
        name, description, price, category, brand, image,
        stock, sku, ratings, isAvailable, color
    } = req.body;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        price === undefined ||
        price === null ||
        price === "" ||
        !Number.isFinite(Number(price)) ||
        Number(price) < 0
    ) {
        return res.status(400).json({
            success: false,
            message: "A valid product name and price are required"
        });
    } else {
        const newProduct = {
            id: randomUUID(),
            name: name.trim(),
            description,
            price: Number(price),
            category,
            brand,
            image,
            stock,
            sku,
            ratings,
            isAvailable,
            color
        };

        products.push(newProduct);

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            product: newProduct
        });
    }
});

// 3. GET ALL PRODUCTS
app.get("/products", (req, res) => {
    if (products.length === 0) {
        return res.status(200).json({
            success: true,
            message: "No products available yet",
            totalProducts: 0,
            products: []
        });
    } else {
        return res.status(200).json({
            success: true,
            message: "Products retrieved successfully",
            totalProducts: products.length,
            products: products
        });
    }
});

// 4. GET A SINGLE PRODUCT BY ID
app.get("/products/:id", (req, res) => {
    const productId = req.params.id;

    const product = products.find((item) => item.id === productId);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    } else {
        return res.status(200).json({
            success: true,
            message: "Product retrieved successfully",
            product: product
        });
    }
});

// 5. UPDATE A PRODUCT (PUT)
app.put("/products/:id", (req, res) => {
    const productId = req.params.id;

    const productIndex = products.findIndex(
        (item) => item.id === productId
    );

    if (productIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    } else {
        const {
            name, description, price, category, brand, image,
            stock, sku, ratings, isAvailable, color
        } = req.body;

        if (
            typeof name !== "string" ||
            !name.trim() ||
            price === undefined ||
            price === null ||
            price === "" ||
            !Number.isFinite(Number(price)) ||
            Number(price) < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid product name and price are required"
            });
        } else {
            const updatedProduct = {
                id: productId,
                name: name.trim(),
                description,
                price: Number(price),
                category,
                brand,
                image,
                stock,
                sku,
                ratings,
                isAvailable,
                color
            };

            products[productIndex] = updatedProduct;

            return res.status(200).json({
                success: true,
                message: "Product updated successfully",
                product: updatedProduct
            });
        }
    }
});

// 6. DELETE A PRODUCT (DELETE)
app.delete("/products/:id", (req, res) => {
    const productId = req.params.id;

    const productIndex = products.findIndex(
        (item) => item.id === productId
    );

    if (productIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    } else {
        const deletedProduct = products.splice(productIndex, 1);

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            product: deletedProduct[0]
        });
    }
});

// 7. INVALID JSON ERROR HANDLER
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON format"
        });
    }

    next(err);
});

// 8. UNKNOWN ROUTE HANDLER
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
});

// START SERVER
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
