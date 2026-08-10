import { motion } from "framer-motion";
import {
    Mail,
    Phone,
    MapPin
} from "lucide-react";



function Contact(){



    const contactInfo=[


        {
            icon:Mail,
            title:"Email",
            value:"support@rentease.com"
        },


        {
            icon:Phone,
            title:"Phone",
            value:"+91 98765 43210"
        },


        {
            icon:MapPin,
            title:"Location",
            value:"Hyderabad, India"
        }


    ];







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
                    y:30
                }}

                animate={{
                    opacity:1,
                    y:0
                }}

                className="
                text-center
                ">


                    <h1 className="
                    text-5xl
                    font-bold
                    ">

                        Contact RentEase

                    </h1>




                    <p className="
                    text-gray-400
                    mt-5
                    text-lg
                    ">

                        Have questions? Our team is ready
                        to help you.

                    </p>



                </motion.div>









                <div className="
                grid
                lg:grid-cols-3
                gap-10
                mt-14
                ">









                    {/* Contact Cards */}



                    <div className="
                    space-y-6
                    ">



                    {

                    contactInfo.map((item)=>(


                        <div

                        key={item.title}

                        className="
                        bg-slate-900
                        border
                        border-slate-800
                        rounded-3xl
                        p-6
                        flex
                        gap-5
                        items-center
                        ">



                            <item.icon

                            size={35}

                            className="
                            text-emerald-400
                            "

                            />





                            <div>


                                <h3 className="
                                font-bold
                                text-xl
                                ">

                                    {item.title}

                                </h3>



                                <p className="
                                text-gray-400
                                mt-1
                                ">

                                    {item.value}

                                </p>



                            </div>




                        </div>



                    ))

                    }



                    </div>









                    {/* Form */}



                    <motion.form

                    initial={{
                        opacity:0,
                        x:40
                    }}

                    animate={{
                        opacity:1,
                        x:0
                    }}

                    className="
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

                            Send Message

                        </h2>






                        <div className="
                        mt-8
                        grid
                        md:grid-cols-2
                        gap-5
                        ">




                            <input

                            placeholder="Your Name"

                            className="
                            bg-slate-950
                            border
                            border-slate-700
                            rounded-xl
                            px-5
                            py-4
                            outline-none
                            "

                            />





                            <input

                            placeholder="Email Address"

                            className="
                            bg-slate-950
                            border
                            border-slate-700
                            rounded-xl
                            px-5
                            py-4
                            outline-none
                            "

                            />





                        </div>







                        <textarea

                        placeholder="Your Message"

                        rows="6"

                        className="
                        w-full
                        mt-5
                        bg-slate-950
                        border
                        border-slate-700
                        rounded-xl
                        px-5
                        py-4
                        outline-none
                        "

                        />







                        <button

                        className="
                        mt-6
                        bg-emerald-500
                        text-black
                        px-8
                        py-4
                        rounded-xl
                        font-bold
                        hover:bg-emerald-400
                        transition
                        "

                        >

                            Send Message

                        </button>







                    </motion.form>






                </div>







            </div>





        </div>

    );


}


export default Contact;