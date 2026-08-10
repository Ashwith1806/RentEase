import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import { motion } from "framer-motion";

import API from "../../api/api";


function Login(){


    const navigate = useNavigate();



    const [form,setForm] = useState({

        email:"",
        password:""

    });



    const [loading,setLoading] = useState(false);


    const [message,setMessage] = useState("");




    const handleChange=(e)=>{


        setForm({

            ...form,

            [e.target.name]:e.target.value

        });


    };





    const handleLogin=async(e)=>{


        e.preventDefault();



        try{


            setLoading(true);

            setMessage("");



            const response = await API.post(

                "/auth/login",

                form

            );
            localStorage.setItem(
    "user",
    JSON.stringify(response.data.user)
);
navigate("/dashboard");




            // Store JWT token

            localStorage.setItem(

                "token",

                response.data.token

            );



            // Store user details

            localStorage.setItem(

                "user",

                JSON.stringify(response.data.user)

            );





            setMessage(
                "Login successful"
            );



            setTimeout(()=>{


                navigate("/");


            },1000);



        }



        catch(error){


            setMessage(

                error.response?.data?.message ||

                "Login failed"

            );


        }



        finally{


            setLoading(false);


        }


    };





    return (

        <div className="
        min-h-screen
        bg-gradient-to-br
        from-slate-950
        via-slate-900
        to-emerald-950
        flex
        items-center
        justify-center
        px-6
        ">



        <motion.form

        onSubmit={handleLogin}


        initial={{
            opacity:0,
            y:40
        }}


        animate={{
            opacity:1,
            y:0
        }}


        transition={{
            duration:0.6
        }}


        className="
        w-full
        max-w-md
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        p-8
        shadow-2xl
        ">



        <div className="
        flex
        justify-center
        ">


            <LogIn

            size={45}

            className="
            text-emerald-400
            "

            />


        </div>





        <h1 className="
        text-4xl
        font-bold
        text-center
        mt-5
        ">

            Welcome Back

        </h1>




        <p className="
        text-gray-400
        text-center
        mt-3
        ">

            Login to continue with RentEase

        </p>




        {
            message && (

            <p className="
            text-center
            text-emerald-400
            mt-5
            ">

                {message}

            </p>

            )
        }







        <div className="
        mt-8
        space-y-5
        ">



            <input

            type="email"

            name="email"

            placeholder="Email Address"

            value={form.email}

            onChange={handleChange}


            className="
            w-full
            bg-slate-950
            border
            border-slate-700
            rounded-xl
            px-5
            py-4
            outline-none
            focus:border-emerald-400
            "

            />






            <input

            type="password"

            name="password"

            placeholder="Password"

            value={form.password}

            onChange={handleChange}


            className="
            w-full
            bg-slate-950
            border
            border-slate-700
            rounded-xl
            px-5
            py-4
            outline-none
            focus:border-emerald-400
            "

            />



        </div>







        <button

        disabled={loading}

        className="
        mt-8
        w-full
        bg-emerald-500
        text-black
        py-4
        rounded-xl
        font-bold
        hover:bg-emerald-400
        hover:scale-105
        transition
        "

        >


        {

        loading

        ?

        "Logging in..."

        :

        "Login"

        }


        </button>







        <p className="
        text-gray-400
        text-center
        mt-6
        ">


            Don't have an account?


            <Link

            to="/register"

            className="
            text-emerald-400
            ml-2
            "

            >

            Register

            </Link>


        </p>






        </motion.form>


        </div>

    );


}


export default Login;