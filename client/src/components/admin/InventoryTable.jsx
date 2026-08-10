function InventoryTable(){


const products=[

{
name:"Queen Bed",
category:"Furniture",
status:"Available"
},

{
name:"LED TV",
category:"Appliance",
status:"Rented"
},

{
name:"Washing Machine",
category:"Appliance",
status:"Maintenance"
}

];



return(

<div className="bg-white p-6 rounded-xl shadow mt-8">


<h2 className="text-2xl font-bold mb-5">
Inventory
</h2>


<table className="w-full">


<thead>

<tr className="border-b">

<th className="text-left py-3">
Product
</th>

<th className="text-left">
Category
</th>

<th className="text-left">
Status
</th>

</tr>

</thead>



<tbody>


{
products.map(product=>(

<tr
key={product.name}
className="border-b"
>

<td className="py-3">
{product.name}
</td>


<td>
{product.category}
</td>


<td>
{product.status}
</td>


</tr>

))
}


</tbody>


</table>


</div>

);


}


export default InventoryTable;