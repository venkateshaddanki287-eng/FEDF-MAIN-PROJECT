import React, { useState } from 'react'

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Login attempted with Username: ${username}`);
    };

    return (
        <div>
            <div className='bg-red-700 border-2 border-white p-8 shadow-lg max-w-md mx-auto mt-10'>
                <h2 className='text-2xl font-bold mb-4 text-white'>Login</h2>
                <form onSubmit={handleSubmit} className="mt-4">


                    <div className='flex items-center mb-4'>
                        <label htmlFor="username" className='w-24 font-semibold text-white'>User Name</label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className='flex-1 border-2 border-white p-1 bg-transparent focus:outline-none text-white'
                        />
                    </div>


                    <div className='flex items-center mb-4'>
                        <label htmlFor="pass" className='w-24 font-semibold text-white'>Password</label>
                        <input
                            id="pass"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className='flex-1 border-2 border-white p-1 bg-transparent focus:outline-none text-white'
                        />
                    </div>

                    <div className="flex justify-end">
                        <button className="bg-emerald-950 text-white px-4 py-2 rounded hover:bg-emerald-800 transition">
                            Submit
                        </button>
                    </div>

                </form>
            </div>
        </div>
    )
}

export default Login