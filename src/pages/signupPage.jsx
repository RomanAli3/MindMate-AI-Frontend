import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SignupPage() {
    const navigate = useNavigate();
    const [isPasswordVisible, setIsPasswordVisible] = useState(true);

    // Form states
    const [email, setEmail] = useState('');
    const [userName, setUserName] = useState('');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');

    // UI states
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch('http://localhost:3000/user/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({
                    email,
                    userName,
                    name,
                    password,
                }),
            });

            const data = await res.json();

            if (res.ok) {
                alert(data.message || 'Account created successfully! Please login.');
                navigate('/login');
            } else {
                setError(data.message || 'Registration failed. Please try again.');
            }
        } catch (err) {
            setError('Server error. Please check your connection.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <button 
                onClick={() => navigate('/')} 
                className="absolute cursor-pointer top-4 left-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-300"
            >
                Back
            </button>

            <div className="bg-white p-8 rounded-lg m-2 shadow-md w-96">
                <h4 className="flex gap-2 items-center">
                    <img src="/logo.png" className="h-6" alt="MindMate AI Logo" /> Welcome to MindMate AI
                </h4>
                <br />
                <h2 className="text-2xl font-semibold mb-4">Sign Up</h2>

                {/* Backend se aane wala exact error yahan show hoga */}
                {error && (
                    <div className="mb-4 p-2.5 bg-red-100 border border-red-400 text-red-700 text-sm rounded-lg">
                        {error}
                    </div>
                )}

                <form onSubmit={handleRegister}>
                    <div className="mb-2">
                        <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
                        <input 
                            type="email" 
                            id="email" 
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300" 
                        />
                    </div>

                    <div className="mb-2">
                        <label htmlFor="userName" className="block text-gray-700 font-medium mb-2">Username</label>
                        <input 
                            type="text" 
                            id="userName" 
                            required
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300" 
                        />
                    </div>

                    <div className="mb-2">
                        <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Name</label>
                        <input 
                            type="text" 
                            id="name" 
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300" 
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="password" className="block text-gray-700 font-medium mb-2">Password</label>
                        <span className="flex items-center relative">
                            <input 
                                type={isPasswordVisible ? "password" : "text"} 
                                id="password" 
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300" 
                            />
                            <button 
                                type="button" 
                                onClick={() => setIsPasswordVisible(!isPasswordVisible)} 
                                className="right-2 absolute text-gray-600 cursor-pointer focus:outline-none"
                            >
                                <FontAwesomeIcon icon={isPasswordVisible ? faEyeSlash : faEye} />
                            </button>
                        </span>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-300 disabled:opacity-50 cursor-pointer"
                    >
                        {loading ? 'Signing Up...' : 'Sign Up'}
                    </button>

                    <span className="flex gap-2 mt-3 items-center justify-center text-sm">
                        <p className="text-center">Already have an account?</p>
                        <p className="text-blue-500 hover:text-blue-600 cursor-pointer font-medium" onClick={() => navigate('/login')}>
                            Login
                        </p>
                    </span>
                </form>
            </div>
        </div>
    );
}

export default SignupPage;
