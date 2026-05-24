import React from 'react';
import { Truck, Package, Clock, Filter, List } from 'lucide-react';
import DeliveryCard from '../../components/delivery/DeliveryCard';

const AssignedOrders = ({ orders, onStatusUpdate, loading }) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-4">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 border-4 border-blue-100 rounded-full animate-pulse"></div>
          <div className="absolute inset-0 border-t-4 border-blue-600 rounded-full animate-spin"></div>
        </div>
        <p className="text-gray-400 font-black text-xs uppercase tracking-widest">Fetching assignments...</p>
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-20 bg-white rounded-3xl border border-dashed border-gray-200 mt-8 shadow-sm">
        <div className="p-8 rounded-full bg-blue-50 mb-6 group hover:scale-110 transition-transform cursor-pointer">
          <Package size={64} className="text-blue-200 group-hover:text-blue-400 transition-colors" />
        </div>
        <h2 className="text-2xl font-black text-gray-800 mb-2">No active tasks</h2>
        <p className="text-gray-400 font-medium text-center max-w-sm mb-8">
          You don't have any deliveries assigned to you right now. Pick up some orders from the "Available" tab!
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-blue-600 shadow-lg shadow-blue-100">
            <List size={22} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-black text-gray-800">Assigned Tasks</h2>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{orders.length} ACTIVE DELIVERIES</p>
          </div>
        </div>
        <button className="p-2.5 rounded-2xl bg-white border border-gray-100 text-gray-400 hover:text-blue-500 hover:border-blue-50 transition-all shadow-sm">
          <Filter size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {orders.map((order) => (
          <DeliveryCard 
            key={order._id} 
            order={order} 
            onUpdate={onStatusUpdate} 
          />
        ))}
      </div>
    </div>
  );
};

export default AssignedOrders;
