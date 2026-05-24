import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';

const OwnerLayout = () => {
  return (
    <div className="flex w-full h-[calc(100vh-72px)] overflow-hidden">
        <Sidebar role="owner" />
        
        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-gray-50">
            <Outlet />
        </div>
    </div>
  );
};

export default OwnerLayout;
