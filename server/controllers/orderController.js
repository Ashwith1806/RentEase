const Order = require("../models/Order");
const OrderItem = require("../models/OrderItem");




// Create Order
// POST /api/orders

exports.createOrder = async(req,res)=>{


    try{


        const {


            userId,

            totalAmount,

            rentalDuration,

            deliveryAddress,

            products


        } = req.body;





        // Create Order


        const order = await Order.create({


            userId,

            totalAmount,

            rentalDuration,

            deliveryAddress,

            status:"Pending"


        });







        // Create Order Items


        if(products && products.length > 0){



            const orderItems = products.map((product)=>({


                orderId:order.id,


                productId:product.id,


                price:product.price,


                quantity:1



            }));





            await OrderItem.bulkCreate(

                orderItems

            );


        }








        res.status(201).json({


            message:"Order created successfully",


            order



        });




    }


    catch(error){



        console.log(
            "Order Error:",
            error
        );



        res.status(500).json({


            message:"Order creation failed",


            error:error.message



        });



    }


};











// Get All Orders
// GET /api/orders


exports.getOrders = async(req,res)=>{


    try{


        const orders = await Order.findAll({


            include:[

                {

                    model:OrderItem

                }

            ],


            order:[

                ["createdAt","DESC"]

            ]


        });





        res.status(200).json(orders);



    }


    catch(error){


        console.log(
            "Fetch Order Error:",
            error
        );



        res.status(500).json({

            message:error.message

        });



    }



};











// Update Order Status
// PUT /api/orders/:id


exports.updateOrderStatus = async(req,res)=>{


    try{


        const order = await Order.findByPk(

            req.params.id

        );





        if(!order){


            return res.status(404).json({


                message:"Order not found"


            });


        }







        order.status=req.body.status;



        await order.save();






        res.json({


            message:"Order status updated successfully",


            order



        });




    }


    catch(error){


        res.status(500).json({


            message:error.message


        });


    }


};
// Get Orders By User
// GET /api/orders/user/:userId


exports.getUserOrders = async(req,res)=>{


    try{


        const orders = await Order.findAll({

            where:{
                userId:req.params.userId
            },


            include:[

                {
                    model:OrderItem
                }

            ],


            order:[

                ["createdAt","DESC"]

            ]

        });



        res.json(orders);



    }


    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};