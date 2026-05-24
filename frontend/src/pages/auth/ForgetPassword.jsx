import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { serverUrl } from '../../utils/config';

const ForgetPassword = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${serverUrl}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to send OTP');
      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${serverUrl}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Invalid OTP');
      setStep(3);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${serverUrl}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to reset password');
      navigate('/');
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
        
        {step === 1 && (
          <>
            <h2 className="text-[28px] leading-tight mb-4 font-medium">Reset your password</h2>
            <p className="text-gray-600 mb-6 text-base">
              Enter the email address associated with your account, and we'll send you an OTP to reset your password.
            </p>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <form onSubmit={handleSendOtp} className="space-y-4">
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
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-3.5 mt-4 text-lg font-medium hover:bg-gray-800 transition flex items-center justify-center focus:ring-4 focus:ring-gray-300 rounded-lg disabled:opacity-70"
              >
                <span>{loading ? 'Sending...' : 'Send OTP'}</span>
              </button>
            </form>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="text-[28px] leading-tight mb-4 font-medium">Enter OTP</h2>
            <p className="text-gray-600 mb-6 text-base">
              We've sent a 4-digit code to {email}.
            </p>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <input
                  type="text"
                  required
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="4-digit OTP"
                  className="w-full bg-[#eeeeee] text-black px-4 py-3.5 border-none outline-none focus:ring-2 focus:ring-black rounded-lg text-lg placeholder:text-gray-500 tracking-widest text-center"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-3.5 mt-4 text-lg font-medium hover:bg-gray-800 transition flex items-center justify-center focus:ring-4 focus:ring-gray-300 rounded-lg disabled:opacity-70"
              >
                <span>{loading ? 'Verifying...' : 'Verify OTP'}</span>
              </button>
            </form>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="text-[28px] leading-tight mb-4 font-medium">Create New Password</h2>
            <p className="text-gray-600 mb-6 text-base">
              Please enter your new password below.
            </p>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New Password"
                  className="w-full bg-[#eeeeee] text-black px-4 py-3.5 border-none outline-none focus:ring-2 focus:ring-black rounded-lg text-lg placeholder:text-gray-500"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-3.5 mt-4 text-lg font-medium hover:bg-gray-800 transition flex items-center justify-center focus:ring-4 focus:ring-gray-300 rounded-lg disabled:opacity-70"
              >
                <span>{loading ? 'Resetting...' : 'Reset Password'}</span>
              </button>
            </form>
          </>
        )}

        <p className="mt-8 text-base text-gray-500 text-center flex flex-col sm:flex-row justify-center gap-1">
          <span>Remembered your password?</span>
          <Link to="/" className="text-black font-medium underline underline-offset-2 hover:text-gray-700">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgetPassword;
