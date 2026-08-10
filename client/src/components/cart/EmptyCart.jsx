import { Link } from "react-router-dom";


function EmptyCart(){

  return(
    <div className="text-center py-20">

      <h2 className="text-3xl font-bold">
        Your cart is empty
      </h2>


      <p className="text-gray-500 mt-3">
        Add some furniture or appliances to continue.
      </p>


      <Link
        to="/products"
        className="inline-block mt-6 bg-emerald-600 text-white px-6 py-3 rounded-lg"
      >
        Browse Products
      </Link>


    </div>
  );

}


export default EmptyCart;