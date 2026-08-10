import { motion } from "framer-motion";

import ProductCard from "../products/ProductCard";

import products from "../../data/products";



function FeaturedProducts(){


    const featuredProducts = products.slice(0,4);



    return (

        <section className="
        py-20
        bg-slate-950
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

                whileInView={{
                    opacity:1,
                    y:0
                }}

                viewport={{
                    once:true
                }}

                transition={{
                    duration:0.6
                }}

                >


                    <h2 className="
                    text-4xl
                    md:text-5xl
                    font-bold
                    text-white
                    ">

                        Featured Products

                    </h2>




                    <p className="
                    text-gray-400
                    mt-4
                    max-w-xl
                    ">

                        Explore our most popular furniture
                        and appliances available for monthly rental.

                    </p>



                </motion.div>









                <div className="
                grid
                sm:grid-cols-2
                lg:grid-cols-4
                gap-8
                mt-12
                ">


                {

                featuredProducts.map((product,index)=>(


                    <motion.div

                    key={product.id}

                    initial={{
                        opacity:0,
                        y:50
                    }}

                    whileInView={{
                        opacity:1,
                        y:0
                    }}

                    viewport={{
                        once:true
                    }}

                    transition={{
                        duration:0.5,
                        delay:index*0.15
                    }}

                    >

                        <ProductCard

                        product={product}

                        />


                    </motion.div>


                ))

                }



                </div>





            </div>


        </section>

    );


}


export default FeaturedProducts;