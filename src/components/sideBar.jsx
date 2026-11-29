import { React,useState } from 'react'
import '../App.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBarsStaggered  } from "@fortawesome/free-solid-svg-icons";
function SideBar() {
  const [isSidebarOpen,setIsSideBarOpen] =useState(true) ; 
  return (
   <section className="sideBar">
    <div className={`sideBar__container bg-gray-100 shadow  min-h-screen ${isSidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300`}>
      <div className={`sideBar_nav flex  p-3 ${isSidebarOpen?'flex-row ':'flex-col gap-2'} justify-between items-center`}>
       <div className="flex items-center ">
         <span><img className='h-9 w-9' src='/logo.png' /></span>
        <span><h1  className={`text-lg font-semibold ${isSidebarOpen?'':'hidden'}`}>MindMate AI</h1></span>
       </div>
       <div>
       <FontAwesomeIcon onClick={()=>setIsSideBarOpen(!isSidebarOpen)} icon={faBarsStaggered } className="text-xl cursor-pointer p-2 rounded-xl hover:bg-gray-200" />
       </div>
      </div>

    </div>
    </section>
  )
}
export default SideBar