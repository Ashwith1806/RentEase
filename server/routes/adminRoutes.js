const express = require("express");

const router = express.Router();

const Product = require("../models/Product");
const Order = require("../models/Order");


// Get all products

router.get("/products", async(req,res)=>{


    try{


        const products = await Product.findAll();


        res.json(products);


    }

    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


});





// Add product

router.post("/products", async(req,res)=>{


    try{


        const product = await Product.create(req.body);


        res.json(product);


    }

    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


});





// Delete product

router.delete("/products/:id", async(req,res)=>{


    try{


        await Product.destroy({

            where:{
                id:req.params.id
            }

        });



        res.json({

            message:"Product deleted"

        });



    }

    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


});






// Get all orders

router.get("/orders", async(req,res)=>{


    try{


        const orders = await Order.findAll();


        res.json(orders);


    }

    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


});





module.exports = router;