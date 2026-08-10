import products from "../../data/products";

import ProductGrid from "./ProductGrid";


function FeaturedProducts(){


  const featured = products.slice(0,3);


  return (

    <section className="max-w-7xl mx-auto px-6 py-20">


      <div className="text-center mb-12">


        <h2 className="text-4xl font-bold">

          Featured Products

        </h2>


        <p className="text-slate-400 mt-3">

          Explore our most popular rental items

        </p>


      </div>



      <ProductGrid

        products={featured}

      />


    </section>

  );


}


export default FeaturedProducts;