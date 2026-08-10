import { Outlet, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  User,
  LogOut
} from "lucide-react";


function DashboardLayout() {


  return (

    <div className="
      min-h-screen
      bg-slate-50
      flex
    ">



      {/* Sidebar */}

      <aside className="
        w-64
        bg-white
        border-r
        p-6
        hidden
        md:block
      ">


        <h2 className="
          text-2xl
          font-bold
          text-emerald-600
        ">

          RentEase

        </h2>





        <nav className="
          mt-10
          space-y-4
        ">


          <Link
            to="/dashboard"
            className="
              flex
              items-center
              gap-3
              text-slate-600
              hover:text-emerald-600
            "
          >

            <LayoutDashboard size={20}/>

            Dashboard

          </Link>





          <Link
            to="/dashboard/rentals"
            className="
              flex
              items-center
              gap-3
              text-slate-600
              hover:text-emerald-600
            "
          >

            <Package size={20}/>

            Rentals

          </Link>





          <Link
            to="/dashboard/profile"
            className="
              flex
              items-center
              gap-3
              text-slate-600
              hover:text-emerald-600
            "
          >

            <User size={20}/>

            Profile

          </Link>





          <button
            className="
              flex
              items-center
              gap-3
              text-red-500
            "
          >

            <LogOut size={20}/>

            Logout

          </button>


        </nav>


      </aside>









      {/* Content */}


      <main className="
        flex-1
        p-8
      ">

        <Outlet />

      </main>




    </div>

  );

}


export default DashboardLayout;