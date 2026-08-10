import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

import API from "../../api/api";
import { useCart } from "../../context/CartContext";


function ProductDetails(){


    const {id}=useParams();


    const {addToCart}=useCart();



    const [product,setProduct]=useState(null);

    const [loading,setLoading]=useState(true);

    const [error,setError]=useState("");

    const [duration,setDuration]=useState(1);







    useEffect(()=>{


        const fetchProduct=async()=>{


            try{


                const response = await API.get(

                    `/products/${id}`

                );


                setProduct(response.data);


            }


            catch(error){


                console.log(error);


                setError(
                    "Unable to load product"
                );


            }


            finally{


                setLoading(false);


            }


        };



        fetchProduct();



    },[id]);









    const totalPrice = product

    ?

    product.price * duration

    :

    0;









    if(loading){


        return (

            <div className="
            min-h-screen
            bg-slate-950
            text-white
            flex
            justify-center
            items-center
            ">


                <p className="
                text-emerald-400
                text-xl
                animate-pulse
                ">

                    Loading Product...

                </p>


            </div>

        );


    }






    if(error){


        return (

            <div className="
            min-h-screen
            bg-slate-950
            text-red-400
            flex
            justify-center
            items-center
            text-xl
            ">


                {error}


            </div>

        );


    }






    if(!product){


        return (

            <div className="
            min-h-screen
            bg-slate-950
            text-white
            flex
            justify-center
            items-center
            ">


                Product Not Found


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



        <motion.div


        initial={{
            opacity:0,
            y:40
        }}


        animate={{
            opacity:1,
            y:0
        }}


        transition={{
            duration:0.5
        }}


        className="
        grid
        md:grid-cols-2
        gap-12
        items-center
        ">





        {/* Image */}



        <div className="
        rounded-3xl
        overflow-hidden
        border
        border-slate-800
        ">



            <img


            src={

                product.image ||

                "https://via.placeholder.com/600"

            }


            alt={product.name}


            className="
            w-full
            h-[500px]
            object-cover
            hover:scale-105
            transition
            duration-500
            "


            />



        </div>









        {/* Details */}



        <div>



            <div className="
            flex
            justify-between
            items-center
            ">



            <p className="
            text-emerald-400
            uppercase
            tracking-wide
            ">

                {product.category}


            </p>




            <span className={

                product.availability

                ?

                "text-green-400"

                :

                "text-red-400"

            }>


                {

                product.availability

                ?

                "Available"

                :

                "Not Available"

                }


            </span>


            </div>






            <h1 className="
            text-5xl
            font-bold
            mt-5
            ">

                {product.name}


            </h1>






            <p className="
            text-gray-400
            mt-6
            leading-relaxed
            ">


                {product.description}


            </p>







            <h2 className="
            text-3xl
            font-bold
            text-emerald-400
            mt-8
            ">


                ₹{product.price}


                <span className="
                text-gray-400
                text-lg
                font-normal
                ">

                    /month

                </span>


            </h2>








            {/* Duration */}



            <div className="mt-8">


                <h3 className="
                font-semibold
                ">

                    Rental Duration

                </h3>



                <select


                value={duration}


                onChange={(e)=>

                    setDuration(
                        Number(e.target.value)
                    )

                }


                className="
                mt-3
                bg-slate-900
                border
                border-slate-700
                rounded-xl
                px-5
                py-3
                "


                >


                    <option value={1}>

                        1 Month

                    </option>


                    <option value={3}>

                        3 Months

                    </option>


                    <option value={6}>

                        6 Months

                    </option>


                </select>



            </div>







            <div className="
            mt-6
            text-xl
            ">


                Total:

                <span className="
                text-emerald-400
                font-bold
                ml-2
                ">

                    ₹{totalPrice}

                </span>



            </div>








            <button


            disabled={!product.availability}


            onClick={()=>


                addToCart({

                    ...product,

                    rentalDuration:duration

                })


            }


            className="
            mt-8
            bg-emerald-500
            text-black
            px-8
            py-4
            rounded-xl
            font-bold
            flex
            items-center
            gap-3
            hover:bg-emerald-400
            hover:scale-105
            transition
            disabled:opacity-50
            "


            >


                <ShoppingCart/>


                {

                product.availability

                ?

                "Add To Cart"

                :

                "Unavailable"

                }


            </button>




        </div>






        </motion.div>


        </div>



        </div>

    );


}


export default ProductDetails;