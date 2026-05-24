import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser } from '../../store/userSlice';
import { serverUrl } from '../../utils/config';

const Signup = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch(`${serverUrl}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ fullName, email, mobile, password, role })
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || 'Signup failed');
      }

      // Save User Data globally
      dispatch(setUser(data));
      navigate('/home');
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-8 md:pt-16 pb-12 px-4 font-sans text-black">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold mb-10 tracking-tight">FooDeX</h1>
        <h2 className="text-[28px] leading-tight mb-8 font-medium">Create your account</h2>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full name"
              className="w-full bg-[#eeeeee] text-black px-4 py-3.5 border-none outline-none focus:ring-2 focus:ring-black rounded-lg text-lg placeholder:text-gray-500"
            />
          </div>
          <div>
            <input
              type="tel"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Mobile number"
              className="w-full bg-[#eeeeee] text-black px-4 py-3.5 border-none outline-none focus:ring-2 focus:ring-black rounded-lg text-lg placeholder:text-gray-500"
            />
          </div>
          <div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full bg-[#eeeeee] text-black px-4 py-3.5 border-none outline-none focus:ring-2 focus:ring-black rounded-lg text-lg placeholder:text-gray-500"
            />
          </div>
          <div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full bg-[#eeeeee] text-black px-4 py-3.5 border-none outline-none focus:ring-2 focus:ring-black rounded-lg text-lg placeholder:text-gray-500"
            />
          </div>
          
          <div className="pt-2">
            <p className="mb-3 text-base font-medium">I am signing up as a:</p>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="role" 
                  value="user" 
                  checked={role === 'user'}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-4 h-4 text-black bg-gray-100 border-gray-300 focus:ring-black cursor-pointer"
                />
                <span className="text-base font-medium text-gray-800">User</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="role" 
                  value="owner" 
                  checked={role === 'owner'}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-4 h-4 text-black bg-gray-100 border-gray-300 focus:ring-black cursor-pointer"
                />
                <span className="text-base font-medium text-gray-800">Owner</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="role" 
                  value="deliveryboy" 
                  checked={role === 'deliveryboy'}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-4 h-4 text-black bg-gray-100 border-gray-300 focus:ring-black cursor-pointer"
                />
                <span className="text-base font-medium text-gray-800">Delivery</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3.5 mt-6 text-lg font-medium hover:bg-gray-800 transition flex items-center justify-center rounded-lg focus:ring-4 focus:ring-gray-300 disabled:opacity-70"
          >
            <span>{loading ? 'Signing Up...' : 'Sign Up'}</span>
          </button>
        </form>

        <p className="mt-8 text-sm text-gray-500 text-center leading-relaxed">
          By proceeding, you consent to get calls, WhatsApp or SMS messages, including by automated means, from FooDeX and its affiliates to the number provided.
        </p>

        <div className="mt-8 flex items-center justify-between">
          <div className="h-[1px] bg-gray-200 w-full"></div>
        </div>

        <p className="mt-8 text-base text-gray-500 text-center flex flex-col sm:flex-row justify-center gap-1">
          <span>Already have an account?</span>
          <Link to="/" className="text-black font-medium underline underline-offset-2 hover:text-gray-700">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
