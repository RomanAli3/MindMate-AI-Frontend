import {useState} from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
function LoginPage() {
    const navigate= useNavigate()
    const [isPasswordVisible, setIsPasswordVisible] = useState(true);
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md w-96">
            <h4 className='flex gap-2 items-center'><img src='/logo.png' className='h-6'/> Welcome Back to MindMate AI</h4>
            <br/>
            <h2 className="text-2xl font-semibold mb-6">Login</h2>
            <form>
                <div className="mb-4">
                    <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
                    <input type="email" id="email" className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300" />
                </div>
                <div className="mb-4">
                    <label htmlFor="password" className="block text-gray-700 font-medium mb-2">Password</label>
                    <span className="flex  items-center relative">
                    <input type={`${isPasswordVisible?"password":"text"}`} id="password" className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300" />
                    <button type="button" onClick={() => setIsPasswordVisible(!isPasswordVisible)} className=" right-2 absolute text-gray-600 cursor-pointer focus:outline-none">
                       <FontAwesomeIcon icon={isPasswordVisible ?faEyeSlash:faEye} />
                    </button>
                    </span>
                </div>
                <button type="submit" className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-300">Login</button>
                <span className='flex mt-2 gap-2 items-center justify-center'>
                <p className='text-center '>Don't have an account </p><p className='text-blue-500 hover:text-blue-600 cursor-pointer' onClick={()=>navigate('/signup')}> Sign Up</p>
                    </span>
            </form>
        </div>
    </div>
  )
}

export default LoginPage