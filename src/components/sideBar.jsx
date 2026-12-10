import { React,useEffect,useState } from 'react'
import { PanelLeft, PanelLeftClose, PanelLeftOpen, User } from "lucide-react";
import '../App.css'
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBarsStaggered,faUser,faTrashCan,faPenToSquare,faMessage,faGear,faSignOut  } from "@fortawesome/free-solid-svg-icons";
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
         getHistory();
      } else {
        console.error('Failed to fetch user:', data);
      }
    } catch (error) {
        alert('Login your account');
    }}

      const handleLogout = async () => {
    const confirmLogout = window.confirm('Are you sure you want to log out?');
    if (!confirmLogout) return;
    try {
      const res = await fetch(`http://localhost:3000/user/logout`, {
        method: 'POST',
        credentials: 'include',
      });

      if (res.ok) {
        setUser(null);
        navigate('/login');
      } else {
        alert({ type: 'error', text: 'Failed to log out.' });
      }
    } catch (err) {
      alert({ type: 'error', text: 'Server error during logout.' });
    }
  };
 
    const DeleteChat=async(id)=>{
      const confirmDelete = window.confirm("Are you sure you want to delete this chat?");
      if (!confirmDelete) {
        return; // Exit the function if the user cancels the deletion
      }
      try {
        const res = await fetch(`http://localhost:3000/gemini/delete-history/${id}`, {
          method: 'DELETE',
          credentials: 'include',
        });
        const data = await res.json();
        if (res.ok) {
          console.log('Chat deleted successfully:', data);
          getHistory();
        } else {
          console.error('Failed to delete chat:', data);
          alert(data.message || 'Failed to delete chat. Please try again.');
        }
      } catch (error) {
        console.error('An error occurred while deleting chat:', error);
        alert('An error occurred while deleting chat. Please try again later.');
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
    getUser();
  }, []);
  return (
   <section className="sideBar fixed md:static z-50">
    <div className={`sideBar__container bg-gray-100  relative  border-r border-gray-200  min-h-screen ${isSidebarOpen ? 'w-70' : 'w-20'} transition-all duration-300`}>
      <div className={`sideBar_nav flex  p-3 ${isSidebarOpen?'flex-row ':'flex-col gap-2'} justify-between items-center`}>
       <div onClick={()=>navigate("/")} className="flex cursor-pointer items-center ">
         <span><img className='h-8 md:h-9 md:w-9 w-8' src='/logo.png' /></span>
        <span><h1  className={`text-md md:text-lg font-bold ${isSidebarOpen?'':'hidden'}`}>MindMate AI</h1></span>
       </div>
       <div>
        <button title={isSidebarOpen ? "Close sidebar" : "Open sidebar"} onClick={()=>setIsSideBarOpen(!isSidebarOpen)}  className="text-gray-800 h-8 w-8  md:w-10 md:h-10 cursor-pointer p-1 md:p-2 rounded-xl hover:bg-gray-200">
       <PanelLeft     />
        </button>
       </div>
      </div>


      <div className={`p-3 ${isSidebarOpen?'':'hidden'}`}><button onClick={()=>navigate('/')} className="bg-white flex items-center cursor-pointer border justify-between p-3 rounded-lg border-gray-300 w-full">
        New Chat <FontAwesomeIcon icon={faPenToSquare}/></button></div>
      <br/>
      <div className={`flex flex-col gap-2 ${isSidebarOpen?'':'hidden'}  w-full p-3 `}>
              {history.length>0?history.map((item,index)=>(
                  <div key={index} onClick={()=>navigate(`/chat/${item._id}`)} className="bg-gray-100 flex text-lg justify-between p-2 hover:bg-gray-200 cursor-pointer rounded-lg">
                    <span>
                      <FontAwesomeIcon icon={faMessage} className='mr-2  text-gray-300'/> 
                      {item.title}</span>
                    <span className='text-gray-600' onClick={()=>DeleteChat(item._id)} ><FontAwesomeIcon icon={faTrashCan}/></span>
                    </div>
              )):<div className="bg-gray-100 p-4 rounded-lg shadow-md">
                <span>No history found</span>
                </div>
                }
              </div>

      <span  className='absolute flex items-center cursor-pointer gap-2 text-semibold p-4 bottom-10'>
        <div onClick={()=>{
       if(user?.email){
           navigate('/profile')
          }
          else{
             navigate('/login')
             }
      }}
      title={`${user?.email?"Profile setting":"Login/Signup"}`}
        className='w-10 h-10 rounded-full flex l text-gray-800 justify-center items-center text-bold text-xl bg-gray-300'>{user?.name.slice(0,1).toUpperCase() || <FontAwesomeIcon icon={faUser}/> }</div>
       <div  onClick={()=>{
       if(user?.email){
           navigate('/profile')
          }
          else{
             navigate('/login')
             }
      }} className={`flex items-center gap-4 justify-between flex-1 min-w-0 ${isSidebarOpen?'':'hidden'}`}>
         <p className={` text-xs font-bold truncate max-w-24 ${isSidebarOpen?'':'hidden'}`}>{user?.email||'Login/signup'}</p>
       {user?.email&&
        <span className={`text-gray-600 gap-2 text-lg flex ${isSidebarOpen?'':'hidden'}`}><FontAwesomeIcon
        
        onClick={()=>{
          if(user?.email){
           navigate('/profile')
          }
         
      }
        } icon={faGear}/>
        <FontAwesomeIcon onClick={()=>handleLogout()} icon={faSignOut} />
        </span>
       }
       </div>
      </span>
    </div>
    </section>
  )
}
export default SideBar