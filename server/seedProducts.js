const sequelize = require("./config/database");
const Product = require("./models/Product");


const products = [

    {
        name: "Premium Queen Bed",
        category: "Furniture",
        description: "Comfortable queen size bed for bedrooms",
        price: 2500,
        image: "queen-bed.jpg",
        availability: true
    },

    {
        name: "Modern Sofa Set",
        category: "Furniture",
        description: "Premium 5-seater sofa set",
        price: 3000,
        image: "sofa.jpg",
        availability: true
    },

    {
        name: "Smart LED TV",
        category: "Electronics",
        description: "43 inch smart LED television",
        price: 1500,
        image: "tv.jpg",
        availability: true
    },

    {
        name: "Washing Machine",
        category: "Appliances",
        description: "Fully automatic washing machine",
        price: 1800,
        image: "washing-machine.jpg",
        availability: true
    }

];


const insertProducts = async()=>{

    try{

        await sequelize.sync();

        await Product.bulkCreate(products);

        console.log("Products Added Successfully");

        process.exit();

    }catch(error){

        console.log(error.message);
        process.exit();

    }

};


insertProducts();