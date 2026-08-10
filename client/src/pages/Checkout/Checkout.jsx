import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CreditCard } from "lucide-react";
import { motion } from "framer-motion";

import { useCart } from "../../context/CartContext";
import API from "../../api/api";


function Checkout(){


    const navigate = useNavigate();


    const {
        cart,
        clearCart
    } = useCart();





    const [form,setForm]=useState({

        name:"",
        phone:"",
        address:""

    });




    const [loading,setLoading]=useState(false);








    const total = cart.reduce(

        (sum,item)=>{


            return sum +

            (
                Number(item.price) *

                Number(item.rentalDuration || 1)

            );


        },

        0

    );









    const duration = cart.reduce(

        (sum,item)=>{

            return sum +

            Number(item.rentalDuration || 1);

        },

        0

    );









    const handleChange=(e)=>{


        setForm({

            ...form,

            [e.target.name]:e.target.value

        });


    };
    const placeOrder = async () => {

    try {

        setLoading(true);

        const user = JSON.parse(localStorage.getItem("user"));

        await API.post("/orders", {

            userId: user.id,

            totalAmount: total,

            rentalDuration: duration,

            deliveryAddress: form.address,

            products: cart

        });

        clearCart();

        navigate("/dashboard");

    }
    catch(error) {

        console.log(error);

        alert("Order failed");

    }
    finally {

        setLoading(false);

    }

};









    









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




        <motion.h1

        initial={{
            opacity:0,
            y:30
        }}

        animate={{
            opacity:1,
            y:0
        }}

        className="
        text-5xl
        font-bold
        ">

            Checkout


        </motion.h1>









        <div className="
        grid
        lg:grid-cols-3
        gap-10
        mt-12
        ">






        {/* Delivery Form */}




        <div className="
        lg:col-span-2
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        p-8
        ">



            <h2 className="
            text-3xl
            font-bold
            ">

                Delivery Details


            </h2>





            <div className="
            mt-8
            space-y-5
            ">


                <input

                name="name"

                value={form.name}

                onChange={handleChange}

                placeholder="Full Name"

                className="
                w-full
                bg-slate-950
                border
                border-slate-700
                rounded-xl
                px-5
                py-4
                "

                />





                <input

                name="phone"

                value={form.phone}

                onChange={handleChange}

                placeholder="Phone Number"

                className="
                w-full
                bg-slate-950
                border
                border-slate-700
                rounded-xl
                px-5
                py-4
                "

                />





                <textarea

                name="address"

                value={form.address}

                onChange={handleChange}

                placeholder="Delivery Address"

                rows="5"

                className="
                w-full
                bg-slate-950
                border
                border-slate-700
                rounded-xl
                px-5
                py-4
                "

                />


            </div>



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

                Order Summary


            </h2>





            <div className="
            mt-6
            space-y-4
            ">


            {

            cart.map((item)=>(


                <div

                key={item.id}

                className="
                flex
                justify-between
                text-gray-400
                ">


                    <span>

                        {item.name}

                    </span>


                    <span>

                    ₹

                    {

                    Number(item.price)

                    *

                    Number(
                        item.rentalDuration || 1
                    )

                    }


                    </span>


                </div>


            ))

            }


            </div>








            <div className="
            border-t
            border-slate-700
            mt-6
            pt-6
            flex
            justify-between
            ">



                <span>

                    Total

                </span>




                <span className="
                text-emerald-400
                text-xl
                font-bold
                ">


                    ₹{total}


                </span>



            </div>







            <button


            disabled={loading}


            onClick={placeOrder}


            className="
            mt-8
            w-full
            bg-emerald-500
            text-black
            py-4
            rounded-xl
            font-bold
            flex
            justify-center
            items-center
            gap-3
            ">


                <CreditCard/>


                {

                loading

                ?

                "Processing..."

                :

                "Place Order"

                }


            </button>





        </div>








        </div>






        </div>



        </div>

    );


}


export default Checkout;