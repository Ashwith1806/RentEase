const express = require("express");
const authenticateToken = require("../middleware/authMiddleware");

const router = express.Router();

const {

    createOrder,
    getOrders,
    updateOrderStatus,
    getUserOrders

} = require("../controllers/orderController");


// Create Order
router.post(

    "/",

    authenticateToken,

    createOrder

);


// Get All Orders (Admin)
router.get(

    "/",

    authenticateToken,

    getOrders

);


// Get Orders By User
router.get(

    "/user/:userId",

    authenticateToken,

    getUserOrders

);


// Update Order Status
router.put(

    "/:id",

    authenticateToken,

    updateOrderStatus

);


module.exports = router;