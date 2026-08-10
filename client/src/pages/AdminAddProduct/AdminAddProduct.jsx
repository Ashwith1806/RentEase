import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../../context/ProductContext";
import {
  Package,
  Image,
  IndianRupee,
  FileText
} from "lucide-react";



function AdminAddProduct() {


  const navigate = useNavigate();
  const { addProduct } = useProducts();


  const [product,setProduct] = useState({

    name:"",
    category:"Furniture",
    price:"",
    image:"",
    description:""

  });








  const handleChange = (e)=>{


    setProduct({

      ...product,

      [e.target.name]:e.target.value

    });


  };








  const handleSubmit = (e)=>{


    e.preventDefault();



   addProduct(product);

alert("Product added successfully");

navigate("/admin");

  };









  return (

    <section className="
      min-h-screen
      bg-slate-50
      py-20
    ">


      <div className="
        max-w-3xl
        mx-auto
        px-6
      ">



        <div className="
          bg-white
          rounded-3xl
          p-10
          shadow-sm
        ">



          <h1 className="
            text-4xl
            font-bold
          ">

            Add New Product

          </h1>



          <p className="
            mt-2
            text-slate-500
          ">

            Add rental products to RentEase marketplace

          </p>









          <form

            onSubmit={handleSubmit}

            className="
              mt-8
              space-y-5
            "

          >









            {/* Name */}


            <div className="
              flex
              items-center
              border
              rounded-xl
              px-4
            ">


              <Package size={20}/>



              <input

                name="name"

                placeholder="Product name"

                value={product.name}

                onChange={handleChange}

                className="
                  w-full
                  p-3
                  outline-none
                "

              />


            </div>









            {/* Category */}



            <select

              name="category"

              value={product.category}

              onChange={handleChange}

              className="
                w-full
                border
                rounded-xl
                p-3
                outline-none
              "

            >


              <option>
                Furniture
              </option>


              <option>
                Electronics
              </option>


              <option>
                Appliances
              </option>


            </select>









            {/* Price */}



            <div className="
              flex
              items-center
              border
              rounded-xl
              px-4
            ">


              <IndianRupee size={20}/>



              <input

                name="price"

                type="number"

                placeholder="Monthly rental price"

                value={product.price}

                onChange={handleChange}

                className="
                  w-full
                  p-3
                  outline-none
                "

              />


            </div>









            {/* Image */}



            <div className="
              flex
              items-center
              border
              rounded-xl
              px-4
            ">


              <Image size={20}/>



              <input

                name="image"

                placeholder="Image URL"

                value={product.image}

                onChange={handleChange}

                className="
                  w-full
                  p-3
                  outline-none
                "

              />



            </div>









            {/* Description */}



            <div className="
              flex
              items-center
              border
              rounded-xl
              px-4
            ">


              <FileText size={20}/>



              <textarea

                name="description"

                placeholder="Product description"

                value={product.description}

                onChange={handleChange}

                className="
                  w-full
                  p-3
                  outline-none
                "

              />


            </div>









            <button

              className="
                w-full
                bg-emerald-600
                text-white
                py-3
                rounded-xl
                font-semibold
                hover:bg-emerald-700
              "

            >

              Add Product

            </button>






          </form>




        </div>



      </div>



    </section>

  );

}


export default AdminAddProduct;