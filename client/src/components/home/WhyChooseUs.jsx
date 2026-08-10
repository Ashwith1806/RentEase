import {
    Truck,
    ShieldCheck,
    CalendarDays,
    Headphones
} from "lucide-react";

import { motion } from "framer-motion";



function WhyChooseUs(){



    const features=[

        {
            icon:Truck,
            title:"Fast Delivery",
            desc:"Get products delivered safely to your doorstep."
        },


        {
            icon:CalendarDays,
            title:"Flexible Plans",
            desc:"Choose rental durations that fit your needs."
        },


        {
            icon:ShieldCheck,
            title:"Quality Products",
            desc:"Premium verified furniture and appliances."
        },


        {
            icon:Headphones,
            title:"24/7 Support",
            desc:"We are always ready to help you."
        }


    ];





    return (

        <section className="
        py-20
        bg-slate-900
        ">



            <div className="
            max-w-7xl
            mx-auto
            px-6
            ">



                <motion.h2

                initial={{
                    opacity:0,
                    y:30
                }}

                whileInView={{
                    opacity:1,
                    y:0
                }}

                viewport={{
                    once:true
                }}

                className="
                text-4xl
                font-bold
                text-white
                text-center
                "

                >

                    Why Choose RentEase?

                </motion.h2>







                <div className="
                grid
                md:grid-cols-4
                gap-8
                mt-14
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
                            delay:index*0.15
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
                        duration-300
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
                            text-white
                            mt-6
                            ">

                                {item.title}

                            </h3>






                            <p className="
                            text-gray-400
                            mt-3
                            leading-relaxed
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

    );


}


export default WhyChooseUs;