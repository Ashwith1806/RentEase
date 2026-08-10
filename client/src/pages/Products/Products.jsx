import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";

import API from "../../api/api";
import ProductCard from "../../components/products/ProductCard";


function Products(){


    const [products,setProducts] = useState([]);

    const [loading,setLoading] = useState(true);

    const [error,setError] = useState("");

    const [search,setSearch] = useState("");

    const [category,setCategory] = useState("All");

    const [sort,setSort] = useState("");





    useEffect(()=>{


        const fetchProducts = async()=>{


            try{


                const response = await API.get(
                    "/products"
                );


                setProducts(response.data);


            }


            catch(error){


                console.log(error);


                setError(
                    "Unable to load products"
                );


            }


            finally{


                setLoading(false);


            }


        };



        fetchProducts();



    },[]);








    const categories = [

        "All",
        "Furniture",
        "Appliances",
        "Workspace"

    ];







    const filteredProducts = products

    .filter((product)=>{


        return (

            product.name
            ?.toLowerCase()
            .includes(
                search.toLowerCase()
            )

        );


    })



    .filter((product)=>{


        if(category==="All"){

            return true;

        }


        return product.category === category;


    })



    .sort((a,b)=>{


        if(sort==="low"){

            return a.price - b.price;

        }


        if(sort==="high"){

            return b.price - a.price;

        }


        return 0;


    });









    if(loading){


        return (

            <div className="
            min-h-screen
            bg-slate-950
            text-white
            flex
            items-center
            justify-center
            ">


                <div className="
                text-xl
                text-emerald-400
                animate-pulse
                ">

                    Loading Products...

                </div>


            </div>

        );


    }








    if(error){


        return (

            <div className="
            min-h-screen
            bg-slate-950
            text-red-400
            flex
            items-center
            justify-center
            text-xl
            ">

                {error}


            </div>

        );


    }









    return (

        <div className="
        min-h-screen
        bg-slate-950
        text-white
        py-16
        ">



            <div className="
            max-w-7xl
            mx-auto
            px-6
            ">




                {/* Header */}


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

                    duration:0.5

                }}


                >


                    <h1 className="
                    text-5xl
                    font-bold
                    ">

                        Rental Products


                    </h1>




                    <p className="
                    text-gray-400
                    mt-4
                    text-lg
                    ">

                        Find premium furniture and appliances
                        for your perfect living space.


                    </p>



                </motion.div>









                {/* Filters */}



                <div className="
                mt-10
                grid
                md:grid-cols-3
                gap-5
                ">





                    {/* Search */}


                    <div className="
                    flex
                    items-center
                    bg-slate-900
                    border
                    border-slate-800
                    rounded-xl
                    px-4
                    ">


                        <Search

                        className="
                        text-gray-400
                        "

                        />


                        <input


                        value={search}


                        onChange={(e)=>
                            setSearch(e.target.value)
                        }


                        placeholder="Search products..."


                        className="
                        bg-transparent
                        outline-none
                        p-4
                        w-full
                        "

                        />


                    </div>









                    {/* Category */}



                    <select


                    value={category}


                    onChange={(e)=>
                        setCategory(e.target.value)
                    }


                    className="
                    bg-slate-900
                    border
                    border-slate-800
                    rounded-xl
                    px-5
                    "

                    >



                    {

                    categories.map((cat)=>(


                        <option

                        key={cat}

                        value={cat}

                        >

                            {cat}


                        </option>


                    ))

                    }


                    </select>









                    {/* Sort */}



                    <select


                    value={sort}


                    onChange={(e)=>
                        setSort(e.target.value)
                    }


                    className="
                    bg-slate-900
                    border
                    border-slate-800
                    rounded-xl
                    px-5
                    "


                    >


                        <option value="">

                            Sort By Price

                        </option>


                        <option value="low">

                            Price: Low to High

                        </option>



                        <option value="high">

                            Price: High to Low

                        </option>



                    </select>




                </div>









                {/* Products Grid */}





                {

                filteredProducts.length === 0 ?



                (

                    <div className="
                    mt-20
                    text-center
                    text-gray-400
                    text-xl
                    ">


                        No products available


                    </div>

                )



                :



                (

                <div className="
                grid
                sm:grid-cols-2
                lg:grid-cols-4
                gap-8
                mt-14
                ">


                {

                filteredProducts.map((product,index)=>(



                    <motion.div


                    key={product.id}


                    initial={{

                        opacity:0,
                        y:40

                    }}


                    animate={{

                        opacity:1,
                        y:0

                    }}


                    transition={{

                        delay:index*0.1

                    }}


                    >



                        <ProductCard

                        product={product}

                        />



                    </motion.div>



                ))


                }


                </div>


                )



                }




            </div>



        </div>


    );


}



export default Products;