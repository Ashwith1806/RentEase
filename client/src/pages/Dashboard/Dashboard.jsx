import { useEffect, useState } from "react";
import { Package, Clock } from "lucide-react";
import { motion } from "framer-motion";

import API from "../../api/api";


function Dashboard(){


    const [orders,setOrders]=useState([]);

    const [loading,setLoading]=useState(true);



    const user = JSON.parse(
        localStorage.getItem("user")
    );




    useEffect(()=>{


        const fetchOrders=async()=>{


            try{


                const response = await API.get(

                    `/orders/user/${user.id}`

                );


                setOrders(response.data);


            }

            catch(error){


                console.log(error);


            }


            finally{


                setLoading(false);


            }


        };



        if(user){

            fetchOrders();

        }



    },[]);







    if(loading){


        return (

            <div className="
            min-h-screen
            bg-slate-950
            text-white
            flex
            items-center
            justify-center
            ">

                Loading Dashboard...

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
                "

                >

                    Welcome {user?.name} 👋

                </motion.h1>






                <div className="
                grid
                md:grid-cols-3
                gap-6
                mt-10
                ">


                    <div className="
                    bg-slate-900
                    border
                    border-slate-800
                    rounded-3xl
                    p-6
                    ">


                        <Package
                        className="text-emerald-400"
                        />


                        <h2 className="
                        text-3xl
                        font-bold
                        mt-4
                        ">

                            {orders.length}

                        </h2>


                        <p className="text-gray-400">

                            Total Orders

                        </p>


                    </div>





                    <div className="
                    bg-slate-900
                    border
                    border-slate-800
                    rounded-3xl
                    p-6
                    ">


                        <Clock
                        className="text-emerald-400"
                        />


                        <h2 className="
                        text-3xl
                        font-bold
                        mt-4
                        ">

                            Active

                        </h2>


                        <p className="text-gray-400">

                            Rental Status

                        </p>


                    </div>



                </div>









                <h2 className="
                text-3xl
                font-bold
                mt-14
                ">

                    My Orders

                </h2>






                <div className="
                mt-8
                space-y-6
                ">



                {

                orders.length===0 ?


                <p className="
                text-gray-400
                ">

                    No orders found

                </p>


                :


                orders.map((order)=>(


                    <motion.div

                    key={order.id}

                    initial={{
                        opacity:0
                    }}

                    animate={{
                        opacity:1
                    }}


                    className="
                    bg-slate-900
                    border
                    border-slate-800
                    rounded-3xl
                    p-6
                    "

                    >


                        <div className="
                        flex
                        justify-between
                        ">


                            <h3 className="
                            text-xl
                            font-bold
                            ">

                                Order #{order.id}

                            </h3>




                            <span className="
                            bg-emerald-500
                            text-black
                            px-4
                            py-1
                            rounded-full
                            font-bold
                            ">

                                {order.status}

                            </span>


                        </div>





                        <p className="
                        text-gray-400
                        mt-4
                        ">

                            Amount:
                            ₹{order.totalAmount}

                        </p>



                        <p className="
                        text-gray-400
                        ">

                            Duration:
                            {order.rentalDuration} Months

                        </p>



                    </motion.div>


                ))

                }


                </div>




            </div>


        </div>

    );

}


export default Dashboard;