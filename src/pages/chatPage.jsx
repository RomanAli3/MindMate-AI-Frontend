import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faArrowDown,faArrowUp,faSpinner  } from "@fortawesome/free-solid-svg-icons";
import ReactMarkdown from 'react-markdown';

import { useEffect ,useState} from "react";
import { useContext,useRef } from "react";
import { UserContext } from "../context/user.context.jsx";
import { useParams } from 'react-router-dom';
import TypingIndicator from "../components/typingLoding.jsx";
function ChatPage() {
    const [isLoading, setIsLoading] = useState(false);

  const {user,setUser}=useContext(UserContext)
   const [prompt,setPrompt]=useState('')
   const [error,setError]=useState('')
   const [response,setResponse]=useState([])

   const chatEndRef = useRef(null);

const scrollToBottom = () => {
  chatEndRef.current?.scrollIntoView({
    behavior: "smooth",
  });
};
   
useEffect(() => {
  chatEndRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "end",
  });
}, [response, isLoading]);
   const {conversetionId}=useParams()
   
   const getChatHistory=async()=>{
    try {
      const res = await fetch(`http://localhost:3000/gemini/get-conversetion/${conversetionId}`, {
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        console.log('Chat history fetched successfully:', data.data);
        setResponse(data.data?.chat || []);
      } else {
        console.error('Failed to fetch chat history:', data);
      }
    } catch (error) {
      console.error('An error occurred while fetching chat history:', error);
    } 
    finally{
         scrollToBottom()
    }

   }

    useEffect(()=>{
    getChatHistory();
   
   },[conversetionId])
  
   
   const handleChatSubmit=async(e)=>{
    e.preventDefault();
    if(!prompt.trim()){
    setError('Please enter a prompt');
    }
    try {
        setIsLoading(true);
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
         getChatHistory();
        
      } else {
        console.error('Failed to generate message:', data);
        setError(data.message || 'Failed to generate message. Please try again.');
      }
      

    }
  catch (error) {
    console.error('An error occurred while generating message:', error);
    }
    finally{
        setIsLoading(false);
        scrollToBottom()
        setPrompt('')
    }

   }
  return (
    <main className='h-screen flex flex-col flex-1   md:ml-0 ml-21 '>
<button
  onClick={scrollToBottom}
  className="fixed bottom-28 h-10 w-10 right-8 border
   p-2 cursor-pointer rounded-full shadow-lg 
  hover:bg-gray-200 transition-all"
  title="Scroll to bottom"
>
  <FontAwesomeIcon icon={faArrowDown} />
</button>
        <br/>
       <div className="flex  flex-1 flex-col overflow-y-auto  gap-2 p-4 text-sm">
      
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
)}
       {response.length > 0 ? (
  <div className="p-4 rounded-lg ml-0 md:ml-20 pb-12 flex gap-5 flex-col">
    {response?.map((item) => (
      <div
        key={item._id}
        className={`mb-2 p-3 rounded-lg w-full md:w-3/4 ${
          item.role === 'user' ? 'text-right' : 'bg-gray-50 text-left'
        }`}
      >
        <p className={`${item.role === 'user' ? 'justify-end' : 'justify-start'} flex font-semibold`}>
          {item.role !== 'user' && (
            <div className="bg-white font-bold">
              <img className="h-5 w-5" src="/logo.png" alt="logo" />
            </div>
          )}
          {item.role === 'user' ? '' : 'MindMate'}
        </p>

        {/* Yahan ml-auto add kiya gaya hai taake blue box right side par chala jaye */}
        <div
          className={`font-mono text-lg ${
            item.role === 'user'
              ? 'ml-auto bg-blue-100 p-2 px-3 rounded-lg w-fit text-left'
              : 'ml-4 text-left'
          }`}
        >
          <ReactMarkdown>{item.text}</ReactMarkdown>
        </div>
      </div>
    ))}
    <div ref={chatEndRef}></div>
  </div>
) : (
  <div className="flex justify-center w-full items-center p-4 text-3xl text-center font-bold text-gray-600">
    <h5 className="text-center capitalize">
      Hi {user?.name || 'User'}, what's on your mind?
    </h5>
  </div>
)}


        </div>
       <div className="flex pb-15  justify-center ">
         <form onSubmit={handleChatSubmit} className="flex bg-white/90 w-70  rounded-2xl shadow-lg border border-gray-200 md:w-140 p-3 gap-2 items-center">
          <input placeholder="Ask MindMate" value={prompt} onChange={(e)=>setPrompt(e.target.value)} className="w-50  md:w-130 p-5 py-1.5 active:outline-none focus:outline-none rounded-2xl" />
        <button type="submit" className="h-9 w-9 bg-blue-500 shadow cursor-pointer  text-white rounded-full"><FontAwesomeIcon icon={faArrowUp} /></button>
         </form>
        </div>
  
    </main>
  );
}

export default ChatPage;