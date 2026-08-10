const express = require("express");
const cors = require("cors");
require("dotenv").config();
const sequelize = require("./config/database");
require("./models");
const app = express();
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
const productRoutes = require("./routes/productRoutes");
const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");
// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use(
"/api/admin",
adminRoutes
);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// Test Route
app.get("/", (req, res) => {
    res.send("RentEase Backend Running 🚀");
});

sequelize.sync({alter: true})
.then(() => {
    console.log("Database Connected");
    console.log("Tables Created");
})
.catch((error) => {
    console.log("Database Error:", error.message);
});
// Server Port
const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});