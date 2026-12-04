import { React,useEffect,useState } from 'react'
import { PanelLeft, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import '../App.css'
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBarsStaggered,faUser  } from "@fortawesome/free-solid-svg-icons";
import { useContext } from 'react';
import { UserContext } from '../context/user.context.jsx';
function SideBar() {
  const navigate= useNavigate()
  const [isSidebarOpen,setIsSideBarOpen] =useState(false) ; 

  const {user,setUser}=useContext(UserContext)


  const getUser=async()=>{
    try {
      const res = await fetch('http://localhost:3000/user/profile', {
        credentials: 'include',
      }
      );
    
      const data = await res.json();
      if (res.ok) {
        console.log('User fetched successfully:', data.data);
        setUser(data.data)
      } else {
        console.error('Failed to fetch user:', data);
        alert(data.message || 'Failed to fetch user. Please try again.');
      }
    } catch (error) {
        alert('Login your account');
    }}

 

   const [history,setHistory] =useState([])
  const getHistory=async()=>{
    try {
      const res = await fetch('http://localhost:3000/gemini/get-history', {
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        console.log('History fetched successfully:', data.data);
        setHistory(data.data)
      } else {
        console.error('Failed to fetch history:', data);
        alert(data.message || 'Failed to fetch history. Please try again.');
      }  
    }
    catch (error) {
         alert( 'Login your account');

    }
  }

  useEffect(() => {
    getHistory();
    getUser();
  }, []);
  return (
   <section className="sideBar fixed md:static z-50">
    <div className={`sideBar__container bg-gray-100 shadow relative   min-h-screen ${isSidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300`}>
      <div className={`sideBar_nav flex  p-3 ${isSidebarOpen?'flex-row ':'flex-col gap-2'} justify-between items-center`}>
       <div className="flex items-center ">
         <span><img className='h-8 md:h-9 md:w-9 w-8' src='/logo.png' /></span>
        <span><h1  className={`text-md md:text-lg font-semibold ${isSidebarOpen?'':'hidden'}`}>MindMate AI</h1></span>
       </div>
       <div>
        <button title={isSidebarOpen ? "Close sidebar" : "Open sidebar"} onClick={()=>setIsSideBarOpen(!isSidebarOpen)}  className="text-gray-800 h-8 w-8  md:w-10 md:h-10 cursor-pointer p-1 md:p-2 rounded-xl hover:bg-gray-200">
       <PanelLeft     />
        </button>
       </div>
      </div>

       <div className={`flex flex-col gap-2 ${isSidebarOpen?'':'hidden'}  w-full p-3 `}>
              {history.length>0?history.map((item,index)=>(
                  <div key={index} className="bg-gray-100 p-4 rounded-lg shadow-md">
                    <span>{item.title}</span>
                    </div>
              )):<div className="bg-gray-100 p-4 rounded-lg shadow-md">
                <span>No history found</span>
                </div>
                }
              </div>

      <span title={`${user?.email?"Profile setting":"Login/Signup"}`} onClick={()=>{
       if(user?.email){
           navigate('/profile')
          }
          else{
             navigate('/login')
             }
      }} className='absolute flex items-center cursor-pointer gap-2 text-semibold p-4 bottom-10'>
        <FontAwesomeIcon className='text-gray-800 border border-gray-700 rounded-full p-2' icon={faUser}/>
        <p className={` text-xs ${isSidebarOpen?'':'hidden'}`}>{user?.email||'Login/signup'}</p>
      </span>
    </div>
    </section>
  )
}
export default SideBar