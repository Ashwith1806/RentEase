import {
  Plus,
  Edit,
  Trash2
} from "lucide-react";

import products from "../../data/products";


function AdminProducts() {


  return (

    <section>


      <div className="
        flex
        justify-between
        items-center
      ">


        <div>

          <h1 className="
            text-4xl
            font-bold
          ">
            Products
          </h1>


          <p className="
            mt-2
            text-slate-500
          ">
            Manage rental products
          </p>

        </div>




        <button className="
          flex
          items-center
          gap-2
          bg-emerald-600
          text-white
          px-5
          py-3
          rounded-xl
        ">

          <Plus size={18}/>

          Add Product

        </button>


      </div>







      <div className="
        mt-10
        bg-white
        rounded-3xl
        p-8
      ">


        {
          products.map((product)=>(


            <div

              key={product.id}

              className="
                flex
                justify-between
                items-center
                border-b
                py-5
              "

            >



              <div className="
                flex
                items-center
                gap-5
              ">


                <img

                  src={product.image}

                  alt={product.name}

                  className="
                    w-20
                    h-20
                    object-cover
                    rounded-xl
                  "

                />



                <div>

                  <h3 className="font-bold">

                    {product.name}

                  </h3>


                  <p className="text-slate-500">

                    ₹{product.price}/month

                  </p>


                </div>


              </div>







              <div className="
                flex
                gap-3
              ">


                <button className="
                  p-3
                  bg-slate-100
                  rounded-xl
                ">

                  <Edit size={18}/>

                </button>




                <button className="
                  p-3
                  bg-red-50
                  text-red-500
                  rounded-xl
                ">

                  <Trash2 size={18}/>

                </button>



              </div>



            </div>


          ))
        }


      </div>


    </section>

  );

}


export default AdminProducts;