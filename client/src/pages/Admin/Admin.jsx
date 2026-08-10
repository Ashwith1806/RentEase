import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../../api/api";

function Admin() {

    const [products, setProducts] = useState([]);
    const [editingProduct, setEditingProduct] = useState(null);

const [form, setForm] = useState({

    name: "",

    category: "",

    description: "",

    price: "",

    image: ""

});
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {

        try {

            const [productRes, orderRes] = await Promise.all([
                API.get("/products"),
                API.get("/orders")
            ]);

            setProducts(productRes.data);
            setOrders(orderRes.data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchData();

    }, []);

    const deleteProduct = async (id) => {

        try {

            await API.delete(`/products/${id}`);

            fetchData();

        } catch (error) {

            console.log(error);

        }

    };
    const editProduct = (product) => {

    setEditingProduct(product.id);

    setForm({

        name: product.name,

        category: product.category,

        description: product.description,

        price: product.price,

        image: product.image

    });

};
const saveProduct = async () => {

    try {

        await API.put(

            `/products/${editingProduct}`,

            form

        );

        setEditingProduct(null);

        fetchData();

    }

    catch (error) {

        console.log(error);

    }

};

    const updateStatus = async (id, status) => {

        try {

            await API.put(`/orders/${id}`, {
                status
            });

            fetchData();

        } catch (error) {

            console.log(error);

        }

    };

    if (loading) {

        return (
            <div className="min-h-screen bg-slate-950 text-white flex justify-center items-center">
                Loading...
            </div>
        );

    }

    return (

        <div className="min-h-screen bg-slate-950 text-white py-20">

            <div className="max-w-7xl mx-auto px-6">

                <h1 className="text-5xl font-bold">
                    Admin Dashboard
                </h1>

                {/* Products */}

                <h2 className="text-3xl font-bold mt-12 mb-6">
                    Products
                </h2>

                <div className="space-y-5">

                    {products.map((product) => (

                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex justify-between items-center"
                        >

                            <div>

                                <h3 className="text-xl font-bold">
                                    {product.name}
                                </h3>

                                <p className="text-gray-400">
                                    {product.category}
                                </p>

                                <p className="text-emerald-400 font-bold">
                                    ₹{product.price}
                                </p>

                            </div>

                            <div className="flex gap-3">

                                <button
    onClick={() => editProduct(product)}
    className="bg-yellow-500 text-black px-5 py-2 rounded-lg"
>
    Edit
</button>

                                <button
                                    onClick={() => deleteProduct(product.id)}
                                    className="bg-red-500 text-white px-5 py-2 rounded-lg"
                                >
                                    Delete
                                </button>

                            </div>

                        </motion.div>

                    ))}

                </div>
                {
editingProduct && (

<div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mt-10">

<h2 className="text-2xl font-bold mb-6">

Edit Product

</h2>

<input

value={form.name}

onChange={(e)=>setForm({

...form,

name:e.target.value

})}

placeholder="Name"

className="w-full mb-4 p-3 rounded bg-slate-950 border border-slate-700"

/>

<input

value={form.category}

onChange={(e)=>setForm({

...form,

category:e.target.value

})}

placeholder="Category"

className="w-full mb-4 p-3 rounded bg-slate-950 border border-slate-700"

/>

<textarea

value={form.description}

onChange={(e)=>setForm({

...form,

description:e.target.value

})}

placeholder="Description"

className="w-full mb-4 p-3 rounded bg-slate-950 border border-slate-700"

/>

<input

value={form.price}

onChange={(e)=>setForm({

...form,

price:e.target.value

})}

placeholder="Price"

className="w-full mb-4 p-3 rounded bg-slate-950 border border-slate-700"

/>

<input

value={form.image}

onChange={(e)=>setForm({

...form,

image:e.target.value

})}

placeholder="Image URL"

className="w-full mb-6 p-3 rounded bg-slate-950 border border-slate-700"

/>

<button

onClick={saveProduct}

className="bg-emerald-500 text-black px-6 py-3 rounded-xl font-bold"

>

Save Changes

</button>

</div>

)
}

                {/* Orders */}

                <h2 className="text-3xl font-bold mt-16 mb-6">
                    Orders
                </h2>

                <div className="space-y-5">

                    {orders.map((order) => (

                        <motion.div
                            key={order.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
                        >

                            <div className="flex justify-between">

                                <h3 className="text-xl font-bold">
                                    Order #{order.id}
                                </h3>

                                <span className="text-emerald-400 font-bold">
                                    ₹{order.totalAmount}
                                </span>

                            </div>

                            <p className="mt-3">
                                Status :
                                <span className="text-emerald-400 ml-2">
                                    {order.status}
                                </span>
                            </p>

                            <div className="flex gap-3 mt-5">

                                <button
                                    onClick={() => updateStatus(order.id, "Approved")}
                                    className="bg-emerald-500 text-black px-4 py-2 rounded-lg"
                                >
                                    Approve
                                </button>

                                <button
                                    onClick={() => updateStatus(order.id, "Delivered")}
                                    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                                >
                                    Delivered
                                </button>

                                <button
                                    onClick={() => updateStatus(order.id, "Cancelled")}
                                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                                >
                                    Cancel
                                </button>

                            </div>

                        </motion.div>

                    ))}

                </div>

            </div>

        </div>

    );

}

export default Admin;