import { useCart } from "../../context/CartContext";


function CartItem({ item }) {

  const { removeFromCart, updateQuantity } = useCart();


  return (
    <div className="flex items-center gap-6 bg-white p-5 rounded-xl shadow-md">


      <img
        src={item.image}
        alt={item.name}
        className="w-28 h-28 object-cover rounded-lg"
      />


      <div className="flex-1">

        <h2 className="text-xl font-bold">
          {item.name}
        </h2>


        <p className="text-emerald-600 font-semibold">
          ₹{item.price} / month
        </p>


        <p className="text-gray-500">
          Deposit: ₹{item.deposit}
        </p>


        <div className="flex items-center gap-3 mt-4">


          <button
            onClick={() =>
              updateQuantity(item.id, item.quantity - 1)
            }
            className="px-3 py-1 border rounded"
          >
            -
          </button>


          <span className="font-bold">
            {item.quantity}
          </span>


          <button
            onClick={() =>
              updateQuantity(item.id, item.quantity + 1)
            }
            className="px-3 py-1 border rounded"
          >
            +
          </button>


        </div>

      </div>


      <button
        onClick={() => removeFromCart(item.id)}
        className="text-red-600 font-semibold"
      >
        Remove
      </button>


    </div>
  );
}


export default CartItem;