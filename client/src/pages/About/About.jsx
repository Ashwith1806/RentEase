import { motion } from "framer-motion";
import {
    Sofa,
    ShieldCheck,
    Clock,
    Leaf
} from "lucide-react";



function About(){



    const features=[

        {
            icon:Sofa,
            title:"Quality Products",
            desc:"Premium furniture and appliances selected for modern lifestyles."
        },


        {
            icon:ShieldCheck,
            title:"Trusted Rentals",
            desc:"Secure rental experience with verified products and transparent plans."
        },


        {
            icon:Clock,
            title:"Flexible Duration",
            desc:"Choose rental periods that match your requirements."
        },


        {
            icon:Leaf,
            title:"Sustainable Living",
            desc:"Promoting reuse and reducing unnecessary ownership."
        }

    ];






    return (

        <div className="
        min-h-screen
        bg-slate-950
        text-white
        ">





            {/* Hero */}



            <section className="
            py-24
            bg-gradient-to-br
            from-slate-950
            via-slate-900
            to-emerald-950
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

                className="
                max-w-5xl
                mx-auto
                px-6
                text-center
                ">


                    <h1 className="
                    text-5xl
                    md:text-6xl
                    font-bold
                    ">


                        Making Living
                        <span className="
                        text-emerald-400
                        ">
                            Easier
                        </span>



                    </h1>





                    <p className="
                    text-gray-400
                    text-lg
                    mt-6
                    leading-relaxed
                    ">


                        RentEase is a smart furniture and appliance
                        rental platform designed for students,
                        professionals, and modern households.


                    </p>



                </motion.div>


            </section>









            {/* Mission Vision */}



            <section className="
            py-20
            ">


                <div className="
                max-w-7xl
                mx-auto
                px-6
                grid
                md:grid-cols-2
                gap-10
                ">




                    <div className="
                    bg-slate-900
                    border
                    border-slate-800
                    rounded-3xl
                    p-10
                    ">


                        <h2 className="
                        text-3xl
                        font-bold
                        text-emerald-400
                        ">

                            Our Mission

                        </h2>



                        <p className="
                        text-gray-400
                        mt-5
                        leading-relaxed
                        ">

                            To provide affordable, flexible,
                            and convenient access to quality
                            furniture and appliances without
                            the burden of ownership.

                        </p>



                    </div>








                    <div className="
                    bg-slate-900
                    border
                    border-slate-800
                    rounded-3xl
                    p-10
                    ">


                        <h2 className="
                        text-3xl
                        font-bold
                        text-emerald-400
                        ">

                            Our Vision

                        </h2>



                        <p className="
                        text-gray-400
                        mt-5
                        leading-relaxed
                        ">

                            To become a trusted rental ecosystem
                            that makes modern living accessible,
                            sustainable, and hassle-free.

                        </p>



                    </div>




                </div>


            </section>









            {/* Features */}



            <section className="
            py-20
            bg-slate-900
            ">


                <div className="
                max-w-7xl
                mx-auto
                px-6
                ">



                    <h2 className="
                    text-4xl
                    font-bold
                    text-center
                    ">

                        Why RentEase?

                    </h2>







                    <div className="
                    grid
                    md:grid-cols-4
                    gap-8
                    mt-12
                    ">



                    {

                    features.map((item,index)=>{


                        const Icon=item.icon;


                        return (

                            <motion.div

                            key={item.title}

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
                                delay:index*0.1
                            }}

                            className="
                            bg-slate-950
                            border
                            border-slate-800
                            rounded-3xl
                            p-8
                            hover:-translate-y-3
                            hover:border-emerald-400
                            transition
                            ">


                                <Icon

                                size={40}

                                className="
                                text-emerald-400
                                "

                                />



                                <h3 className="
                                text-xl
                                font-bold
                                mt-6
                                ">

                                    {item.title}

                                </h3>



                                <p className="
                                text-gray-400
                                mt-3
                                ">

                                    {item.desc}

                                </p>



                            </motion.div>

                        );


                    })


                    }



                    </div>




                </div>


            </section>







        </div>

    );


}


export default About;