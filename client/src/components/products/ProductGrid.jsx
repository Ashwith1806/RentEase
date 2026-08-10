import ProductCard from "./ProductCard";


function ProductGrid(){


  const products = [

    {
      id:1,
      name:"Premium Queen Bed",
      category:"Bedroom",
      price:2500,
      image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    },

    {
      id:2,
      name:"Luxury Sofa Set",
      category:"Living Room",
      price:1800,
      image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc"
    },

    {
      id:3,
      name:"Smart LED Television",
      category:"Electronics",
      price:1200,
      image:
      "https://images.unsplash.com/photo-1593784991095-a205069470b6"
    },

    {
      id:4,
      name:"Modern Dining Table",
      category:"Dining",
      price:1500,
      image:
      "https://images.unsplash.com/photo-1617098900591-3f90928e8c54"
    },

    {
      id:5,
      name:"Office Work Chair",
      category:"Office",
      price:700,
      image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
    },

    {
      id:6,
      name:"Washing Machine",
      category:"Appliance",
      price:1000,
      image:
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1"
    },

    {
      id:7,
      name:"Refrigerator",
      category:"Appliance",
      price:1300,
      image:
      "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5"
    },

    {
      id:8,
      name:"Study Table",
      category:"Study",
      price:800,
      image:
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45"
    }

  ];



  return (

    <div className="
    grid
    grid-cols-1
    sm:grid-cols-2
    lg:grid-cols-4
    gap-8
    ">


      {
        products.map((product)=>(

          <ProductCard

            key={product.id}

            product={product}

          />

        ))
      }


    </div>

  );

}


export default ProductGrid;