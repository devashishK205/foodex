import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser } from '../../store/userSlice';
import { serverUrl } from '../../utils/config';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch(`${serverUrl}/api/auth/signin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password })
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || 'Login failed');
      }

      // Save user to global Redux store
      dispatch(setUser(data));
      
      // Navigate straight to the unified Home component
      navigate('/home');
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-8 md:pt-20 px-4 font-sans text-black">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold mb-10 tracking-tight">FooDeX</h1>
        <h2 className="text-[28px] leading-tight mb-8 font-medium">Log in to your account</h2>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        <form onSubmit={handleLogin} className="space-y-4">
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
          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-sm font-medium text-black hover:underline underline-offset-2">
              Forgot password?
            </Link>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3.5 mt-4 text-lg font-medium hover:bg-gray-800 transition flex items-center justify-center rounded-lg focus:ring-4 focus:ring-gray-300 disabled:opacity-70"
          >
            <span>{loading ? 'Logging in...' : 'Log in'}</span>
          </button>
        </form>

        <p className="mt-8 text-sm text-gray-500 text-center">
          New to the app?{' '}
          <Link to="/signup" className="text-black font-medium underline underline-offset-2 hover:text-gray-700">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
