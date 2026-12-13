import React,{ useState} from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi"
import  SideBar  from "../layout/SideBar.jsx"
import UserDashboard from "../components/UserDashboard.jsx"
import AdminDashboard from "../components/AdminDashboard.jsx"
import BookManagement from "../components/BookManagement.jsx"

const Home =() =>{
  const [isSideBarOpen, setIsSideBarOpen]=useState(false);
  const [selectedComponent, setSelectedComponent]=useState("");

  const { user, isAuthenticated} = useSelector((state)=>state.auth);

  if(!isAuthenticated){
    return <Navigate to ={"/login"}/>
  }

  return (
    <>
<div className="relative md:pl-64 flex min-h-screen bg-gray-100">
        <div className="md:hidden z-10 absolute right-6 top-4 sm:top-6 flex jsutify-center items-center bg-black rounded-md h-9 w-9 text-white">
          <GiHamburgerMenu 
          className="text-2xl" 
          onClick={()=>setIsSideBarOpen(!isSideBarOpen)}/>
        </div>
        <SideBar 
        isSideBarOpen={isSideBarOpen}
        setIsSideBarOpen={setIsSideBarOpen} 
        setSelectedComponent={setSelectedComponent}/>
        {
          (
            ()=>{
              switch (selectedComponent){
                case "Dashboard":
                  return user?.role==="User"?(
                    <UserDashboard/>
                  ):(
                    <AdminDashboard/>
                  )
                  break;
                  case "Books":
                    return <BookManagement/>
                    break;
                  case "Catalog":
                    if(user.role ==="Admin"){
                      return <Catalog/>
                    }
                    break
                    case "Users":
                      if(user.role ==="Admin"){
                        return <Users/>
                      }
                    break;

                     case "My Borrowed Books":
                        return <MyBorrowedBooks/>
                    break;
                 

                default: 
                  return user?.role==="User"?(
                    <UserDashboard/>
                  ):(
                    <AdminDashboard/>
                  );

                  break;
              }
            }
          )
        }
  </div>
     
    </> 

  )

}

export default Home;




// import React, { useState } from "react";
// import { GiHamburgerMenu } from "react-icons/gi";
// import { useSelector } from "react-redux";
// import { Navigate } from "react-router-dom";

// import SideBar from "../layout/SideBar.jsx";

// const Home = () => {
//   const [isSideBarOpen, setIsSideBarOpen] = useState(false);
//   const [selectedComponent, setSelectedComponent] = useState("Dashboard");

//   const { isAuthenticated } = useSelector((state) => state.auth);

//   // Uncomment if authentication is required
//   // if (!isAuthenticated) {
//   //   return <Navigate to="/login" />;
//   // }

//   return (
//     <div className="relative flex min-h-screen bg-gray-100">

//       {/* Sidebar */}
//       <SideBar
//         isSideBarOpen={isSideBarOpen}
//         setIsSideBarOpen={setIsSideBarOpen}
//         setSelectedComponent={setSelectedComponent}
//       />

//       {/* Main Content */}
//       <main className="flex-1 md:ml-64 p-6">

//         {/* Mobile Menu */}
//         <button
//           className="md:hidden mb-5 bg-black text-white p-2 rounded"
//           onClick={() => setIsSideBarOpen(true)}
//         >
//           <GiHamburgerMenu className="text-2xl" />
//         </button>

//         <h1 className="text-2xl font-bold">
//           {selectedComponent}
//         </h1>

//       </main>

//     </div>
//   );
// };

// export default Home;

