import { Outlet, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Settings,
  LogOut
} from "lucide-react";



function AdminLayout() {


  const menu = [

    {
      name: "Dashboard",
      path: "/admin",
      icon: LayoutDashboard
    },

    {
      name: "Products",
      path: "/admin/products",
      icon: Package
    },

    {
      name: "Orders",
      path: "/admin/orders",
      icon: ShoppingCart
    },

    {
      name: "Users",
      path: "/admin/users",
      icon: Users
    },

    {
      name: "Settings",
      path: "/admin/settings",
      icon: Settings
    }

  ];




  return (

    <div className="
      min-h-screen
      bg-slate-50
      flex
    ">




      {/* Sidebar */}


      <aside className="
        hidden
        md:flex
        flex-col
        w-72
        bg-white
        border-r
        p-6
      ">



        <h1 className="
          text-3xl
          font-bold
          text-emerald-600
        ">

          RentEase Admin

        </h1>







        <nav className="
          mt-10
          space-y-3
        ">


          {
            menu.map((item)=>(


              <NavLink

                key={item.name}

                to={item.path}


                className={({isActive}) =>

                  `
                  flex
                  items-center
                  gap-3
                  px-4
                  py-3
                  rounded-xl
                  transition

                  ${
                    isActive

                    ?

                    "bg-emerald-600 text-white"

                    :

                    "text-slate-600 hover:bg-emerald-50 hover:text-emerald-600"

                  }

                  `

                }

              >

                <item.icon size={20}/>


                {item.name}


              </NavLink>


            ))
          }


        </nav>







        <button className="
          mt-auto
          flex
          items-center
          gap-3
          text-red-500
          px-4
          py-3
        ">


          <LogOut size={20}/>

          Logout


        </button>




      </aside>









      {/* Main Content */}


      <main className="
        flex-1
        p-8
      ">


        <Outlet />


      </main>




    </div>

  );

}


export default AdminLayout;