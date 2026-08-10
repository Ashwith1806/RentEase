import { createContext, useContext, useState } from "react";


const ProductContext = createContext();



const defaultProducts = [

  {
    id:1,
    name:"Premium Sofa Set",
    category:"Furniture",
    price:999,
    image:
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc",
    description:
    "Comfortable premium sofa set for your home"
  },


  {
    id:2,
    name:"Smart LED TV",
    category:"Electronics",
    price:799,
    image:
    "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1",
    description:
    "Smart television with modern features"
  },


  {
    id:3,
    name:"Washing Machine",
    category:"Appliances",
    price:699,
    image:
    "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1",
    description:
    "Fully automatic washing machine"
  }


];






export function ProductProvider({children}) {



  const [products,setProducts] = useState(

    JSON.parse(
      localStorage.getItem("products")
    )
    ||
    defaultProducts

  );








  const addProduct = (product)=>{


    const newProduct = {

      ...product,

      id: Date.now()

    };



    const updatedProducts = [

      ...products,

      newProduct

    ];



    setProducts(updatedProducts);



    localStorage.setItem(

      "products",

      JSON.stringify(updatedProducts)

    );



  };








  const deleteProduct = (id)=>{


    const updatedProducts = products.filter(

      product => product.id !== id

    );



    setProducts(updatedProducts);



    localStorage.setItem(

      "products",

      JSON.stringify(updatedProducts)

    );


  };








  return (

    <ProductContext.Provider

      value={{

        products,

        addProduct,

        deleteProduct

      }}

    >

      {children}


    </ProductContext.Provider>

  );


}








export function useProducts(){


  return useContext(ProductContext);


}