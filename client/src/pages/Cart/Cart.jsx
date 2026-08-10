import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { motion } from "framer-motion";

import { useCart } from "../../context/CartContext";


function Cart(){


    const {
        cart,
        removeFromCart
    } = useCart();





    const total = cart.reduce(

        (sum,item)=>{


            const duration = Number(
                item.rentalDuration || 1
            );


            return sum +

            (
                Number(item.price) *

                duration
            );


        },

        0

    );









    if(cart.length===0){


        return (

            <div className="
            min-h-screen
            bg-slate-950
            text-white
            flex
            flex-col
            items-center
            justify-center
            ">



                <h1 className="
                text-4xl
                font-bold
                ">

                    Your Cart is Empty


                </h1>




                <p className="
                text-gray-400
                mt-4
                ">

                    Start exploring products and add items.


                </p>




                <Link

                to="/products"

                className="
                mt-8
                bg-emerald-500
                text-black
                px-8
                py-3
                rounded-xl
                font-bold
                "

                >

                    Browse Products


                </Link>



            </div>

        );


    }









    return (

        <div className="
        min-h-screen
        bg-slate-950
        text-white
        py-20
        ">


        <div className="
        max-w-7xl
        mx-auto
        px-6
        ">





        <h1 className="
        text-5xl
        font-bold
        ">

            Your Cart


        </h1>









        <div className="
        grid
        lg:grid-cols-3
        gap-10
        mt-12
        ">








        {/* Items */}



        <div className="
        lg:col-span-2
        space-y-6
        ">




        {

        cart.map((item)=>(


            <motion.div


            key={item.id}


            initial={{

                opacity:0,
                y:30

            }}


            animate={{

                opacity:1,
                y:0

            }}


            className="
            bg-slate-900
            border
            border-slate-800
            rounded-3xl
            p-6
            flex
            gap-6
            items-center
            ">



                <img


                src={

                    item.image ||

                    "https://via.placeholder.com/200"

                }


                alt={item.name}


                className="
                w-32
                h-32
                rounded-2xl
                object-cover
                "

                />








                <div className="
                flex-1
                ">



                    <h2 className="
                    text-2xl
                    font-bold
                    ">

                        {item.name}


                    </h2>





                    <p className="
                    text-gray-400
                    mt-2
                    ">

                        Duration:

                        <span className="text-white ml-2">

                            {item.rentalDuration || 1}

                            Month(s)

                        </span>


                    </p>





                    <p className="
                    text-gray-400
                    mt-2
                    ">

                        Monthly Price:

                        <span className="
                        text-emerald-400
                        ml-2
                        font-bold
                        ">

                            ₹{item.price}


                        </span>


                    </p>







                    <p className="
                    text-emerald-400
                    text-xl
                    font-bold
                    mt-3
                    ">


                        Total:

                        ₹

                        {

                        Number(item.price)

                        *

                        Number(
                            item.rentalDuration || 1
                        )

                        }



                    </p>





                </div>







                <button


                onClick={()=>removeFromCart(item.id)}


                className="
                text-red-400
                hover:text-red-300
                "

                >


                    <Trash2/>


                </button>







            </motion.div>


        ))

        }



        </div>












        {/* Summary */}



        <div className="
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        p-8
        h-fit
        ">



            <h2 className="
            text-3xl
            font-bold
            ">

                Summary


            </h2>






            <div className="
            flex
            justify-between
            mt-8
            text-gray-400
            ">


                <span>

                    Total Amount

                </span>


                <span className="
                text-emerald-400
                text-xl
                font-bold
                ">


                    ₹{total}


                </span>


            </div>







            <Link


            to="/checkout"


            className="
            block
            text-center
            mt-8
            bg-emerald-500
            text-black
            py-4
            rounded-xl
            font-bold
            hover:bg-emerald-400
            transition
            "


            >

                Proceed To Checkout


            </Link>





        </div>







        </div>





        </div>


        </div>

    );


}


export default Cart;