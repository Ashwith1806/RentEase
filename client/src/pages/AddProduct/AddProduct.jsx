import { useState } from "react";
import { useNavigate } from "react-router-dom";


function AddProduct() {


  const navigate = useNavigate();



  const [product,setProduct] = useState({

    name:"",
    category:"",
    price:"",
    deposit:"",
    tenure:"",
    image:""

  });





  const handleChange = (e)=>{


    setProduct({

      ...product,

      [e.target.name]: e.target.value

    });


  };








  const handleSubmit = (e)=>{


    e.preventDefault();



    console.log(product);



    alert("Product Added Successfully");



    navigate("/admin/products");


  };







  return (

    <section>



      <h1 className="
        text-4xl
        font-bold
      ">

        Add New Product

      </h1>






      <div className="
        mt-10
        bg-white
        rounded-3xl
        p-8
        max-w-3xl
      ">



        <form

          onSubmit={handleSubmit}

          className="
            space-y-5
          "

        >





          <input

            name="name"

            placeholder="Product Name"

            onChange={handleChange}

            className="
              w-full
              border
              rounded-xl
              px-4
              py-3
            "

          />






          <input

            name="category"

            placeholder="Category"

            onChange={handleChange}

            className="
              w-full
              border
              rounded-xl
              px-4
              py-3
            "

          />







          <input

            name="price"

            placeholder="Monthly Rent"

            onChange={handleChange}

            className="
              w-full
              border
              rounded-xl
              px-4
              py-3
            "

          />







          <input

            name="deposit"

            placeholder="Security Deposit"

            onChange={handleChange}

            className="
              w-full
              border
              rounded-xl
              px-4
              py-3
            "

          />








          <input

            name="tenure"

            placeholder="Rental Tenure"

            onChange={handleChange}

            className="
              w-full
              border
              rounded-xl
              px-4
              py-3
            "

          />







          <input

            name="image"

            placeholder="Image URL"

            onChange={handleChange}

            className="
              w-full
              border
              rounded-xl
              px-4
              py-3
            "

          />









          <button

            className="
              w-full
              bg-emerald-600
              text-white
              py-3
              rounded-xl
              font-semibold
            "

          >

            Save Product

          </button>






        </form>



      </div>


    </section>

  );

}


export default AddProduct;