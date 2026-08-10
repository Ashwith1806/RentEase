import { motion } from "framer-motion";


function Categories(){


    const categories=[

        {
            title:"Furniture",
            desc:"Beds, sofas, tables and more"
        },

        {
            title:"Appliances",
            desc:"TVs, washing machines and electronics"
        },

        {
            title:"Workspace",
            desc:"Office chairs and study setups"
        }

    ];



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
                "

                >

                    Explore Categories

                </motion.h2>








                <div className="
                grid
                md:grid-cols-3
                gap-8
                mt-12
                ">



                {

                categories.map((item,index)=>(


                    <motion.div

                    key={item.title}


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
                        delay:index*0.15
                    }}


                    className="
                    bg-slate-900
                    border
                    border-slate-800
                    rounded-3xl
                    p-8
                    hover:-translate-y-3
                    hover:border-emerald-400
                    transition
                    duration-300
                    ">


                        <h3 className="
                        text-2xl
                        font-bold
                        text-white
                        ">

                            {item.title}

                        </h3>




                        <p className="
                        text-gray-400
                        mt-4
                        ">

                            {item.desc}

                        </p>



                    </motion.div>


                ))

                }



                </div>





            </div>


        </section>

    );


}


export default Categories;