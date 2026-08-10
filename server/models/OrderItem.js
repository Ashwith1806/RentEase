const {DataTypes}=require("sequelize");
const sequelize=require("../config/database");


const OrderItem = sequelize.define("OrderItem",{


id:{

type:DataTypes.INTEGER,
autoIncrement:true,
primaryKey:true

},


orderId:{

type:DataTypes.INTEGER,
allowNull:false

},


productId:{

type:DataTypes.INTEGER,
allowNull:false

},


price:{

type:DataTypes.INTEGER,
allowNull:false

},


quantity:{

type:DataTypes.INTEGER,
defaultValue:1

}


});


module.exports=OrderItem;