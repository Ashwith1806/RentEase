const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");


const Order = sequelize.define("Order", {


    id: {

        type: DataTypes.INTEGER,

        autoIncrement:true,

        primaryKey:true

    },



    userId: {

        type: DataTypes.INTEGER,

        allowNull:false

    },



    totalAmount: {

        type: DataTypes.INTEGER,

        allowNull:false

    },



    rentalDuration: {

        type: DataTypes.INTEGER,

        allowNull:false

    },



    deliveryAddress: {

        type: DataTypes.STRING,

        allowNull:false

    },



    status: {

        type: DataTypes.STRING,

        defaultValue:"Pending"

    }


});


module.exports = Order;