import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";

function CartSummary(){

  const { cartTotal } = useCart();


  return(
    <div className="bg-white p-6 rounded-xl shadow-md">


      <h2 className="text-2xl font-bold mb-5">
        Rental Summary
      </h2>


      <div className="flex justify-between mb-3">

        <span>
          Monthly Rent
        </span>

        <span>
          ₹{cartTotal}
        </span>

      </div>


      <div className="flex justify-between mb-3">

        <span>
          Security Deposit
        </span>

        <span>
          Calculated at checkout
        </span>

      </div>


      <hr className="my-4"/>


      <div className="flex justify-between text-xl font-bold">

        <span>
          Total
        </span>

        <span>
          ₹{cartTotal}/month
        </span>

      </div>


      <Link
  to="/checkout"
  className="block text-center w-full mt-6 bg-emerald-600 text-white py-3 rounded-lg"
>
  Proceed To Checkout
</Link>


    </div>
  );

}


export default CartSummary;