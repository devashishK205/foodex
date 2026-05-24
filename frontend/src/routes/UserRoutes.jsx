import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

const UserDashboard = lazy(() => import('../pages/user/UserDashboard'));
const Cart = lazy(() => import('../pages/user/Cart'));
const Checkout = lazy(() => import('../pages/user/Checkout'));
const Orders = lazy(() => import('../pages/user/Orders'));

const UserRoutes = () => {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-[50vh]"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div></div>}>
      <Routes>
        <Route path="/" element={<UserDashboard />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/*" element={<UserDashboard />} />
      </Routes>
    </Suspense>
  );
};

export default UserRoutes;
