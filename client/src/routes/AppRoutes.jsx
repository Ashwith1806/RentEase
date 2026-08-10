import { Routes, Route } from "react-router-dom";


import MainLayout from "../components/layout/MainLayout";


import ProtectedRoute from "./ProtectedRoute";



import Admin from "../pages/Admin/Admin";
import Home from "../pages/Home/Home";
import Products from "../pages/Products/Products";
import ProductDetails from "../pages/ProductDetails/ProductDetails";

import Cart from "../pages/Cart/Cart";
import Checkout from "../pages/Checkout/Checkout";


import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";


import Dashboard from "../pages/Dashboard/Dashboard";


import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";


import NotFound from "../pages/NotFound/NotFound";




function AppRoutes(){


return (

<Routes>


<Route element={<MainLayout/>}>



<Route

path="/"

element={<Home/>}

/>



<Route

path="/products"

element={<Products/>}

/>



<Route

path="/products/:id"

element={<ProductDetails/>}

/>



<Route

path="/cart"

element={<Cart/>}

/>



<Route

path="/checkout"

element={<Checkout/>}

/>



<Route

path="/login"

element={<Login/>}

/>



<Route

path="/register"

element={<Register/>}

/>





{/* Protected Dashboard */}


<Route

path="/dashboard"

element={


<ProtectedRoute>

    <Dashboard/>

</ProtectedRoute>


}

/>





{/* Protected Admin */}


<Route

path="/admin"

element={


<ProtectedRoute>

    <Admin/>

</ProtectedRoute>


}

/>






<Route

path="/about"

element={<About/>}

/>



<Route

path="/contact"

element={<Contact/>}

/>




<Route

path="*"

element={<NotFound/>}

/>



</Route>


</Routes>

);


}



export default AppRoutes;