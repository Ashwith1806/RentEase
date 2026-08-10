import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";


function CTA(){


    return (

        <section className="
        py-24
        bg-slate-900
        ">



            <div className="
            max-w-7xl
            mx-auto
            px-6
            ">





                <div className="
                relative
                overflow-hidden
                rounded-3xl
                bg-gradient-to-r
                from-emerald-500
                to-emerald-400
                p-10
                md:p-16
                text-black
                ">





                    {/* Background Design */}


                    <div className="
                    absolute
                    -top-20
                    -right-20
                    w-64
                    h-64
                    bg-white
                    opacity-20
                    rounded-full
                    ">



                    </div>







                    <div className="
                    relative
                    z-10
                    max-w-3xl
                    ">




                        <h2 className="
                        text-4xl
                        md:text-5xl
                        font-bold
                        leading-tight
                        ">


                            Ready To Transform
                            Your Living Space?


                        </h2>








                        <p className="
                        mt-5
                        text-black/70
                        text-lg
                        ">


                            Rent premium furniture and appliances
                            without buying expensive products.
                            Start your flexible rental journey today.


                        </p>








                        <Link

                        to="/products"

                        className="
                        inline-flex
                        items-center
                        gap-2
                        mt-8
                        bg-black
                        text-white
                        px-8
                        py-4
                        rounded-xl
                        font-semibold
                        hover:scale-105
                        transition
                        "

                        >

                            Explore Rentals


                            <ArrowRight size={20}/>


                        </Link>






                    </div>






                </div>







            </div>




        </section>

    );


}


export default CTA;