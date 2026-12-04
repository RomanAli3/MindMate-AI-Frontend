import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faArrowUp  } from "@fortawesome/free-solid-svg-icons";
import { useEffect ,useState} from "react";
function HomePage() {

   
  return (
    <main className='min-h-screen md:ml-0 ml-21 flex justify-center    '>

        <div className="p-4 text-lg"><h3>👋 Welcome to MindMate AI</h3></div>
       
        <div className="flex absolute left-15 md:left-0 right-0 justify-center bottom-14 ">
         <form className="flex gap-2 items-center">
          <input placeholder="Ask MindMate" className="w-50 shadow-lg md:w-130 p-5 py-1.5 outline active:outline-gray-400 rounded-2xl" />
        <button className="h-9 w-9 bg-blue-500 shadow cursor-pointer  text-white rounded-full"><FontAwesomeIcon icon={faArrowUp} /></button>
         </form>
        </div>
  
    </main>
  );
}

export default HomePage;