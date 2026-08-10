import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { motion } from "framer-motion";

import API from "../../api/api";


function Register(){

    const navigate = useNavigate();


    const [form,setForm] = useState({

        name:"",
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




    const handleRegister=async(e)=>{


        e.preventDefault();


        if(!form.name || !form.email || !form.password){

            setMessage("Please fill all fields");

            return;

        }



        try{


            setLoading(true);

            setMessage("");



            const response = await API.post(

                "/auth/register",

                form

            );



            setMessage(
                response.data.message
            );



            setForm({

                name:"",
                email:"",
                password:""

            });



            setTimeout(()=>{

                navigate("/login");

            },1500);



        }



        catch(error){


            setMessage(

                error.response?.data?.message ||

                "Registration failed"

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

        onSubmit={handleRegister}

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


                <UserPlus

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

                Create Account

            </h1>



            <p className="
            text-gray-400
            text-center
            mt-3
            ">

                Join RentEase and start renting easily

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

                type="text"

                name="name"

                placeholder="Full Name"

                value={form.name}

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
            disabled:opacity-50
            "

            >

            {

            loading

            ?

            "Creating Account..."

            :

            "Register"

            }


            </button>







            <p className="
            text-gray-400
            text-center
            mt-6
            ">

                Already have an account?

                <Link

                to="/login"

                className="
                text-emerald-400
                ml-2
                "

                >

                Login

                </Link>


            </p>




        </motion.form>


        </div>

    );


}


export default Register;