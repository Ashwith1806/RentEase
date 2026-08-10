import { Link } from "react-router-dom";



function NotFound(){


return (

<section className="min-h-[80vh] flex items-center justify-center px-6">


<div className="text-center">


<h1 className="text-8xl font-bold text-emerald-400">

404

</h1>



<h2 className="text-4xl font-bold mt-5">

Page Not Found

</h2>




<p className="text-slate-400 mt-4">

The page you are looking for does not exist.

</p>




<Link

to="/"

className="inline-block mt-8 bg-emerald-500 px-8 py-4 rounded-xl font-semibold"

>

Go Home

</Link>



</div>


</section>

);


}


export default NotFound;