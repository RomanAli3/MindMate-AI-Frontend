import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faArrowUp,faSpinner  } from "@fortawesome/free-solid-svg-icons";
import { Sparkle } from "lucide-react";
import { useEffect ,useState} from "react";
import ReactMarkdown from 'react-markdown';

import { useContext } from "react";

import { UserContext } from "../context/user.context.jsx";
import { useParams,useNavigate } from 'react-router-dom';
function HomePage() {
    const [isLoading, setIsLoading] = useState(false);

  const navigate=useNavigate()
  const {user,setUser}=useContext(UserContext)
   const [prompt,setPrompt]=useState('')
   const [error,setError]=useState('')
   const [response,setResponse]=useState([])


   const {conversetionId}=useParams()
   const getChatHistory=async()=>{
    try {
      const res = await fetch(`http://localhost:3000/gemini/get-conversetion/${conversetionId}`, {
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        console.log('Chat history fetched successfully:', data.data);
        setResponse(data.data[0]?.chat || []);
      } else {
        console.error('Failed to fetch chat history:', data);
      }
    } catch (error) {
      console.error('An error occurred while fetching chat history:', error);
    }}

   const handleChatSubmit=async(e)=>{
    e.preventDefault();
    if(!prompt.trim()){
    setError('Please enter a prompt');
    }
    try {
      setIsLoading(true)
      const res = await fetch('http://localhost:3000/gemini/chat', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt,HistoryId:conversetionId }),
      });
      const data = await res.json();
      if (res.ok) {
        console.log('Message generated successfully:', data);
        setResponse(data.data.Message)
        setPrompt('')
        navigate(`/chat/${data.data.history._id}`)
      } else {
        console.error('Failed to generate message:', data);
        setError(data.message || 'Failed to generate message. Please try again.');
      }

    }
  catch (error) {
    console.error('An error occurred while generating message:', error);
    }
    finally {
      setIsLoading(false);
    }

   }
  return (
    <main className='h-screen flex bg-linear-to-br  flex-col flex-1  md:ml-0 ml-21 '>


{isLoading && (
  <div className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center">
    <div className="bg-white p-4 rounded-xl shadow-lg">
      <FontAwesomeIcon
        icon={faSpinner}
        spin
        className="text-blue-500 animate-spin text-3xl"
      />
    </div>
  </div>
)}        <div className="p-4  text-lg"><h3 className="flex items-center gap-2"><Sparkle className="w-5 h-5 text-blue-500" />Welcome to MindMate AI</h3></div>
        <br/>
       <div className="flex  flex-1 flex-col gap-2 p-4 text-sm">
        {response.length>0 ?
        <div className="overflow-y-auto p-4 rounded-lg shadow-md">
          {response?.map((item=>(
            <div key={item._id} className={`mb-2   p-3 rounded-lg ${item.role === 'user' ?'text-right ':'bg-gray-100 text-left shadow-md'} `}>
              <p className={`${item.role === 'user' ?'text-right':'text-left'} font-semibold`}>{item.role === 'user' ? 'You' : 'MindMate'}</p>
                           <p className={`ml-4 ${item.role === 'user' ?'text-right':'text-left'} text-lg `}><ReactMarkdown>{item.text}</ReactMarkdown></p>
             
              </div>)))}
          </div>
          :
          <div className='flex justify-center w-full items-center p-4 text-2xl md:text-4xl text-center font-bold text-gray-600'>
            <h5 className="text-cemter plus-jakarta-sans capitalize">Hi {user?.name||"User"}, what's on your mind?</h5>
          </div>
        }

        </div>
        <div className="flex pb-15  justify-center ">
         <form onSubmit={handleChatSubmit} className="flex bg-white/90 w-70  rounded-2xl shadow-lg border border-gray-200 md:w-140 p-2 md:p-3 gap-2 items-center">
          <input placeholder="Ask MindMate" value={prompt} onChange={(e)=>setPrompt(e.target.value)} className="w-50  md:w-130 p-5 py-1.5 active:outline-none focus:outline-none rounded-2xl" />
        <button type="submit" className="h-9 w-9 bg-blue-500 shadow cursor-pointer  text-white rounded-full"><FontAwesomeIcon icon={faArrowUp} /></button>
         </form>
        </div>
  
    </main>
  );
}

export default HomePage;