const sequelize = require("../config/database");
const Product = require("../models/Product");

require("../models");


const products = [

{
    name:"Premium Queen Bed",
    category:"Furniture",
    description:"Comfortable queen size bed suitable for bedrooms",
    price:2500,
    image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    availability:true
},


{
    name:"Modern Sofa Set",
    category:"Furniture",
    description:"Elegant sofa set for living rooms",
    price:3000,
    image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc",
    availability:true
},


{
    name:"Smart LED TV",
    category:"Electronics",
    description:"Smart television with high quality display",
    price:1800,
    image:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1",
    availability:true
},


{
    name:"Washing Machine",
    category:"Appliances",
    description:"Automatic washing machine for home use",
    price:1500,
    image:"https://images.unsplash.com/photo-1626806787461-102c1bfaaea1",
    availability:true
},


{
    name:"Office Chair",
    category:"Furniture",
    description:"Ergonomic chair for office and study",
    price:800,
    image:"https://images.unsplash.com/photo-1580480055273-228ff5388ef8",
    availability:true
},


{
    name:"Study Table",
    category:"Furniture",
    description:"Minimal study table for students",
    price:700,
    image:"https://images.unsplash.com/photo-1497215842964-222b430dc094",
    availability:true
},


{
    name:"Refrigerator",
    category:"Appliances",
    description:"Energy efficient refrigerator",
    price:2200,
    image:"https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5",
    availability:true
},


{
    name:"Microwave Oven",
    category:"Appliances",
    description:"Compact microwave oven",
    price:900,
    image:"https://images.unsplash.com/photo-1585659722983-3a675dabf23d",
    availability:true
},


{
    name:"Double Bed",
    category:"Furniture",
    description:"Spacious double bed",
    price:2800,
    image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace",
    availability:true
},


{
    name:"Coffee Table",
    category:"Furniture",
    description:"Stylish center table",
    price:500,
    image:"https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e",
    availability:true
}

];



const seedProducts = async()=>{


try{


await sequelize.sync();


await Product.bulkCreate(products);


console.log("Products seeded successfully");


process.exit();


}

catch(error){


console.log("Seeding error:",error);


process.exit(1);


}


};



seedProducts();