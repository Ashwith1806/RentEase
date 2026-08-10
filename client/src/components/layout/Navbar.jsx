import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
    Menu,
    X,
    ShoppingCart,
    User,
    LogOut
} from "lucide-react";

import { useCart } from "../../context/CartContext";


function Navbar(){


    const [open,setOpen] = useState(false);


    const navigate = useNavigate();


    const { cart } = useCart();



    const token = localStorage.getItem("token");


    const user = JSON.parse(
        localStorage.getItem("user")
    );




    const links = [

        {
            name:"Home",
            path:"/"
        },

        {
            name:"Products",
            path:"/products"
        },

        {
            name:"About",
            path:"/about"
        },

        {
            name:"Contact",
            path:"/contact"
        }

    ];






    const handleLogout = ()=>{


        localStorage.removeItem("token");

        localStorage.removeItem("user");


        navigate("/login");


    };







    return (

        <nav className="
        sticky
        top-0
        z-50
        bg-slate-950/90
        backdrop-blur-lg
        border-b
        border-slate-800
        ">



            <div className="
            max-w-7xl
            mx-auto
            px-6
            h-20
            flex
            items-center
            justify-between
            ">



                {/* Logo */}


                <Link

                to="/"

                className="
                text-3xl
                font-bold
                "

                >

                    Rent

                    <span className="
                    text-emerald-400
                    ">

                        Ease

                    </span>


                </Link>







                {/* Desktop Navigation */}


                <div className="
                hidden
                md:flex
                items-center
                gap-8
                ">


                {

                    links.map((link)=>(


                        <NavLink

                        key={link.path}

                        to={link.path}


                        className={({isActive})=>

                            isActive

                            ?

                            "text-emerald-400 font-semibold"

                            :

                            "text-gray-300 hover:text-white transition"

                        }


                        >

                            {link.name}


                        </NavLink>


                    ))

                }


                </div>









                {/* Desktop Actions */}


                <div className="
                hidden
                md:flex
                items-center
                gap-5
                ">





                    {/* Cart */}


                    <Link

                    to="/cart"

                    className="
                    relative
                    "

                    >


                        <ShoppingCart/>




                        {

                        cart.length > 0 &&

                        <span className="
                        absolute
                        -top-3
                        -right-3
                        bg-emerald-500
                        text-black
                        text-xs
                        font-bold
                        w-5
                        h-5
                        rounded-full
                        flex
                        items-center
                        justify-center
                        ">


                            {cart.length}


                        </span>


                        }



                    </Link>






                    {

                    token ?


                    (

                    <>


                    <span className="
                    text-gray-300
                    ">


                        Hi,

                        <span className="
                        text-emerald-400
                        ml-1
                        font-semibold
                        ">

                            {user?.name}


                        </span>


                    </span>






                    <Link

                    to="/dashboard"

                    className="
                    flex
                    items-center
                    gap-2
                    border
                    border-slate-700
                    px-5
                    py-2
                    rounded-xl
                    hover:border-emerald-400
                    transition
                    "

                    >

                        <User size={18}/>


                        Dashboard


                    </Link>






                    <button

                    onClick={handleLogout}

                    className="
                    flex
                    items-center
                    gap-2
                    bg-red-500
                    hover:bg-red-600
                    px-5
                    py-2
                    rounded-xl
                    text-white
                    transition
                    "

                    >


                        <LogOut size={18}/>


                        Logout


                    </button>



                    </>


                    )


                    :


                    (

                    <>


                    <Link

                    to="/login"

                    className="
                    text-gray-300
                    hover:text-white
                    "

                    >

                        Login


                    </Link>






                    <Link

                    to="/register"

                    className="
                    bg-emerald-500
                    text-black
                    px-5
                    py-2
                    rounded-xl
                    font-semibold
                    "

                    >

                        Register


                    </Link>



                    </>


                    )


                    }



                </div>









                {/* Mobile Menu Button */}


                <button

                onClick={()=>setOpen(!open)}

                className="
                md:hidden
                "

                >


                    {

                    open

                    ?

                    <X/>

                    :

                    <Menu/>

                    }


                </button>




            </div>









            {/* Mobile Menu */}



            {

            open &&


            <div className="
            md:hidden
            px-6
            pb-6
            space-y-5
            ">



                {

                links.map((link)=>(


                    <Link

                    key={link.path}

                    to={link.path}

                    onClick={()=>setOpen(false)}

                    className="
                    block
                    text-gray-300
                    "

                    >

                        {link.name}


                    </Link>


                ))

                }






                <Link

                to="/cart"

                className="
                flex
                items-center
                gap-3
                text-gray-300
                "

                >

                    <ShoppingCart/>

                    Cart ({cart.length})


                </Link>





                {

                token ?

                (

                <>


                    <Link

                    to="/dashboard"

                    className="
                    block
                    text-emerald-400
                    "

                    >

                        Dashboard


                    </Link>




                    <button

                    onClick={handleLogout}

                    className="
                    flex
                    items-center
                    gap-2
                    text-red-400
                    "

                    >

                        <LogOut size={18}/>

                        Logout


                    </button>



                </>


                )


                :

                (

                <>


                <Link

                to="/login"

                className="
                block
                text-gray-300
                "

                >

                    Login


                </Link>



                <Link

                to="/register"

                className="
                block
                text-emerald-400
                "

                >

                    Register


                </Link>



                </>


                )

                }



            </div>


            }



        </nav>


    );


}


export default Navbar;