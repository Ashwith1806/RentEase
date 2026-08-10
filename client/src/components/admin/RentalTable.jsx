function RentalTable(){


return(

<div className="bg-white p-6 rounded-xl shadow mt-8">


<h2 className="text-2xl font-bold mb-5">
Recent Rentals
</h2>



<div className="space-y-4">


<div className="flex justify-between border-b pb-3">

<span>
Rahul - Sofa Set
</span>

<span className="text-emerald-600">
Active
</span>

</div>



<div className="flex justify-between border-b pb-3">

<span>
Amit - Smart TV
</span>

<span className="text-yellow-600">
Pending Return
</span>

</div>



</div>


</div>

);


}


export default RentalTable;