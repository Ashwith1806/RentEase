const Product = require("../models/Product");


// Get all products
exports.getProducts = async (req, res) => {

    try {

        const products = await Product.findAll();

        res.json(products);

    } catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Add product
exports.addProduct = async (req, res) => {

    try {

        const product = await Product.create(req.body);

        res.status(201).json({
            message: "Product added successfully",
            product
        });

    } catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Get single product
exports.getProductById = async (req, res) => {

    try {

        const product = await Product.findByPk(req.params.id);


        if(!product){

            return res.status(404).json({
                message:"Product not found"
            });

        }


        res.json(product);


    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};
exports.updateProduct = async (req, res) => {

    try {

        const product = await Product.findByPk(req.params.id);

        if (!product) {

            return res.status(404).json({
                message: "Product not found"
            });

        }

        await product.update(req.body);

        res.json({
            message: "Product updated successfully",
            product
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};



exports.deleteProduct = async (req, res) => {

    try {

        const product = await Product.findByPk(req.params.id);

        if (!product) {

            return res.status(404).json({
                message: "Product not found"
            });

        }

        await product.destroy();

        res.json({
            message: "Product deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};