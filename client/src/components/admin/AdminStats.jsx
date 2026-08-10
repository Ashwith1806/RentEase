function AdminStats(){

  const stats = [

    {
      title:"Total Products",
      value:"120"
    },

    {
      title:"Active Rentals",
      value:"45"
    },

    {
      title:"Monthly Revenue",
      value:"₹85,000"
    },

    {
      title:"Users",
      value:"320"
    }

  ];


  return(

    <div className="grid md:grid-cols-4 gap-6">


      {
        stats.map((item)=>(

          <div
            key={item.title}
            className="bg-white p-6 rounded-xl shadow"
          >

            <h3 className="text-gray-500">
              {item.title}
            </h3>


            <p className="text-3xl font-bold text-emerald-600 mt-3">
              {item.value}
            </p>


          </div>

        ))
      }


    </div>

  );

}


export default AdminStats;