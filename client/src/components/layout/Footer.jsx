import { Link } from "react-router-dom";
import { Mail } from "lucide-react";


function Footer(){


    return (

        <footer className="
        bg-slate-950
        border-t
        border-slate-800
        text-white
        ">



            <div className="
            max-w-7xl
            mx-auto
            px-6
            py-16
            grid
            md:grid-cols-4
            gap-10
            ">





                {/* Brand */}


                <div>


                    <h2 className="
                    text-3xl
                    font-bold
                    text-emerald-400
                    ">

                        RentEase

                    </h2>




                    <p className="
                    text-gray-400
                    mt-5
                    leading-relaxed
                    ">

                        Smart furniture and appliance
                        rentals designed for modern living.
                        Flexible plans, easy delivery,
                        and hassle-free rentals.

                    </p>


                </div>









                {/* Quick Links */}



                <div>


                    <h3 className="
                    text-xl
                    font-bold
                    ">

                        Quick Links

                    </h3>





                    <div className="
                    mt-5
                    space-y-3
                    text-gray-400
                    flex
                    flex-col
                    ">



                        <Link
                        to="/"
                        className="hover:text-emerald-400 transition"
                        >

                            Home

                        </Link>




                        <Link
                        to="/products"
                        className="hover:text-emerald-400 transition"
                        >

                            Products

                        </Link>




                        <Link
                        to="/about"
                        className="hover:text-emerald-400 transition"
                        >

                            About

                        </Link>




                        <Link
                        to="/contact"
                        className="hover:text-emerald-400 transition"
                        >

                            Contact

                        </Link>



                    </div>


                </div>









                {/* Services */}



                <div>


                    <h3 className="
                    text-xl
                    font-bold
                    ">

                        Services

                    </h3>





                    <div className="
                    mt-5
                    space-y-3
                    text-gray-400
                    ">


                        <p>
                            Furniture Rental
                        </p>


                        <p>
                            Appliance Rental
                        </p>


                        <p>
                            Flexible Rental Plans
                        </p>


                        <p>
                            Doorstep Delivery
                        </p>


                    </div>


                </div>









                {/* Contact */}



                <div>


                    <h3 className="
                    text-xl
                    font-bold
                    ">

                        Contact

                    </h3>






                    <div className="
                    mt-5
                    space-y-4
                    text-gray-400
                    ">




                        <p className="
                        flex
                        items-center
                        gap-3
                        ">


                            <Mail size={18}/>


                            support@rentease.com


                        </p>





                        <p>

                            Hyderabad, India

                        </p>




                    </div>


                </div>









            </div>









            {/* Bottom */}



            <div className="
            border-t
            border-slate-800
            py-6
            text-center
            text-gray-500
            ">


                © 2026 RentEase.
                All rights reserved.


            </div>





        </footer>

    );


}


export default Footer;