const express = require("express");

const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");

const {
    getProducts,
    addProduct,
    getProductById,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");


// Get all products
router.get("/", getProducts);

// Get single product
router.get("/:id", getProductById);

// Add product
router.post("/", authenticateToken, addProduct);

// Update product
router.put(
    "/:id",
    authenticateToken,
    updateProduct
);

// Delete product
router.delete(
    "/:id",
    authenticateToken,
    deleteProduct
);

module.exports = router;