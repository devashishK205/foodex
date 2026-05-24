import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

const DeliveryDashboard = lazy(() => import('../pages/delivery/Dashboard'));
const AssignedOrders = lazy(() => import('../pages/delivery/AssignedOrders'));

const DeliveryRoutes = () => {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-[50vh]"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div></div>}>
      <Routes>
        <Route path="/" element={<DeliveryDashboard />} />
        <Route path="/dashboard" element={<DeliveryDashboard />} />
        <Route path="/assigned-orders" element={<AssignedOrders />} />
      </Routes>
    </Suspense>
  );
};

export default DeliveryRoutes;
