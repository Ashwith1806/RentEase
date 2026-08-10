import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

import { useCart } from "../../context/CartContext";


function ProductCard({product}){


    if(!product){

        return null;

    }


    const {addToCart}=useCart();



    return (

        <div className="
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        overflow-hidden
        hover:-translate-y-3
        transition-all
        duration-300
        ">



            <div className="
            overflow-hidden
            ">


                <img

                src={
                    product.image ||
                    "https://via.placeholder.com/400"
                }

                alt={product.name}

                className="
                w-full
                h-60
                object-cover
                hover:scale-110
                transition
                duration-500
                "

                />


            </div>








            <div className="
            p-6
            ">



                <h3 className="
                text-xl
                font-bold
                text-white
                ">

                    {product.name}

                </h3>





                <p className="
                text-gray-400
                mt-2
                ">

                    {product.category}

                </p>






                <div className="
                flex
                justify-between
                items-center
                mt-5
                ">


                    <span className="
                    text-emerald-400
                    text-xl
                    font-bold
                    ">

                        ₹{product.price}

                    </span>






                    <button

                    onClick={()=>addToCart(product)}

                    className="
                    bg-emerald-500
                    text-black
                    p-3
                    rounded-xl
                    hover:bg-emerald-400
                    hover:scale-110
                    transition
                    "

                    >

                        <ShoppingCart size={20}/>


                    </button>



                </div>






                <Link

                to={`/products/${product.id}`}

                className="
                block
                text-center
                mt-5
                border
                border-slate-700
                py-3
                rounded-xl
                hover:border-emerald-400
                transition
                "

                >

                    View Details

                </Link>




            </div>





        </div>

    );


}


export default ProductCard;