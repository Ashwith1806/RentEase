import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";


function Hero(){


    return (

        <motion.section

        initial={{
            opacity:0
        }}

        animate={{
            opacity:1
        }}

        transition={{
            duration:0.8
        }}

        className="
        min-h-[85vh]
        flex
        items-center
        bg-gradient-to-br
        from-slate-950
        via-slate-900
        to-emerald-950
        ">


            <div className="
            max-w-7xl
            mx-auto
            px-6
            grid
            md:grid-cols-2
            gap-12
            items-center
            ">



                {/* Content */}


                <motion.div

                initial={{
                    opacity:0,
                    x:-60
                }}

                animate={{
                    opacity:1,
                    x:0
                }}

                transition={{
                    duration:0.8,
                    delay:0.2
                }}

                >



                    <h1 className="
                    text-5xl
                    md:text-7xl
                    font-bold
                    leading-tight
                    ">


                        Rent Your


                        <span className="
                        text-emerald-400
                        ">

                            Dream Space

                        </span>


                        Easily


                    </h1>






                    <p className="
                    text-gray-400
                    text-lg
                    mt-6
                    max-w-xl
                    ">


                        Premium furniture and appliances
                        delivered to your doorstep.
                        Flexible monthly rental plans
                        designed for students and professionals.


                    </p>









                    <motion.div

                    initial={{
                        opacity:0,
                        y:30
                    }}

                    animate={{
                        opacity:1,
                        y:0
                    }}

                    transition={{
                        duration:0.6,
                        delay:0.5
                    }}

                    className="
                    flex
                    gap-5
                    mt-8
                    ">



                        <Link

                        to="/products"

                        className="
                        bg-emerald-500
                        text-black
                        px-8
                        py-4
                        rounded-xl
                        font-bold
                        flex
                        items-center
                        gap-2
                        hover:bg-emerald-400
                        hover:scale-105
                        transition
                        duration-300
                        "

                        >

                            Explore Products

                            <ArrowRight/>


                        </Link>







                        <Link

                        to="/about"

                        className="
                        border
                        border-slate-700
                        px-8
                        py-4
                        rounded-xl
                        hover:border-emerald-400
                        transition
                        "

                        >

                            Learn More


                        </Link>



                    </motion.div>



                </motion.div>









                {/* Image */}



                <motion.div

                initial={{
                    opacity:0,
                    scale:0.8
                }}

                animate={{
                    opacity:1,
                    scale:1
                }}

                transition={{
                    duration:0.8,
                    delay:0.3
                }}

                className="
                hidden
                md:block
                ">


                    <img

                    src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace"

                    alt="Modern Interior"

                    className="
                    rounded-3xl
                    shadow-2xl
                    hover:scale-105
                    transition
                    duration-500
                    "

                    />


                </motion.div>







            </div>


        </motion.section>

    );


}


export default Hero;