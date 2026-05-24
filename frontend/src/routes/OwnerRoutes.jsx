import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

const Dashboard = lazy(() => import('../pages/owner/Dashboard'));
const AddFood = lazy(() => import('../pages/owner/AddFood'));
const ManageFood = lazy(() => import('../pages/owner/ManageFood'));
const Orders = lazy(() => import('../pages/owner/Orders'));

const OwnerRoutes = () => {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-[50vh]"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div></div>}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add-food" element={<Dashboard initialTab="Add Food" />} />
        <Route path="/manage-food" element={<Dashboard initialTab="Manage Food" />} />
        <Route path="/orders" element={<Dashboard initialTab="Orders" />} />
        <Route path="/edit-shop" element={<Dashboard initialTab="Edit Shop" />} />
        <Route path="/add-shop" element={<Dashboard initialTab="Add Shop" />} />
      </Routes>
    </Suspense>
  );
};

export default OwnerRoutes;
