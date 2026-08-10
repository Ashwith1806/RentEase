import { createContext, useContext, useState } from "react";


const CartContext = createContext();



export function CartProvider({ children }) {


  const [cart, setCart] = useState([]);



  // Add product to cart
  const addToCart = (product) => {

    setCart((previousCart) => {


      const alreadyExists = previousCart.find(
        (item) => item.id === product.id
      );


      if (alreadyExists) {

        return previousCart;

      }


      return [
        ...previousCart,
        product
      ];


    });

  };





  // Remove product from cart
  const removeFromCart = (id) => {


    setCart((previousCart) =>

      previousCart.filter(
        (item) => item.id !== id
      )

    );


  };





  // Empty cart after successful order
  const clearCart = () => {

    setCart([]);

  };





  return (

    <CartContext.Provider

      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart
      }}

    >

      {children}

    </CartContext.Provider>

  );


}





export function useCart() {

  return useContext(CartContext);

}