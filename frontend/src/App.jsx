import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Lazy load components
const Login = lazy(() => import("./pages/auth/Login"));
const Signup = lazy(() => import("./pages/auth/Signup"));
const ForgetPassword = lazy(() => import("./pages/auth/ForgetPassword"));
const AppRoutes = lazy(() => import("./routes/AppRoutes"));

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
  </div>
);

const App = () => {
  return (
    <>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
            {/* Authentication Options */}
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgetPassword />} />

            {/* Dynamic Route Handled Inside AppRoutes */}
            <Route path="/home/*" element={<AppRoutes />} />
        </Routes>
      </Suspense>
    <ToastContainer 
        position="bottom-right" 
        autoClose={3000} 
        hideProgressBar={false} 
        newestOnTop={false} 
        closeOnClick 
        rtl={false} 
        pauseOnFocusLoss 
        draggable 
        pauseOnHover 
        theme="colored"
    />
    </>
  );
};

export default App;