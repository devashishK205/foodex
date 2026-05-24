import React from 'react';
import { History as HistoryIcon, CheckCircle, Package, Calendar, MapPin, Phone, ShoppingBag, ArrowRight } from 'lucide-react';

const History = ({ orders, loading }) => {
  const deliveredOrders = orders?.filter(o => o.status === 'delivered') || [];

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-4">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 border-4 border-green-100 rounded-full animate-pulse"></div>
          <div className="absolute inset-0 border-t-4 border-green-600 rounded-full animate-spin"></div>
        </div>
        <p className="text-gray-400 font-black text-xs uppercase tracking-widest text-center">Recovering history...</p>
      </div>
    );
  }

  if (deliveredOrders.length === 0) {
    return (
      <div className="mt-8 flex flex-col items-center justify-center p-20 bg-white rounded-3-xl border border-dashed border-gray-200 shadow-sm overflow-hidden">
        <div className="p-8 rounded-full bg-green-50 mb-6 group hover:scale-110 transition-transform cursor-pointer">
          <HistoryIcon size={64} className="text-green-200 group-hover:text-green-400 transition-colors" />
        </div>
        <h2 className="text-2xl font-black text-gray-800 mb-2">No history found</h2>
        <p className="text-gray-400 font-medium text-center max-w-sm mb-8">
          You haven't completed any deliveries yet. Once you deliver an order, it will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-12">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-green-600 shadow-lg shadow-green-100">
            <HistoryIcon size={22} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-black text-gray-800">Delivery History</h2>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{deliveredOrders.length} COMPLETED DELIVERIES</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {deliveredOrders.map((order) => (
          <div key={order._id} className="relative bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden hover:shadow-2-xl transition-all duration-300 group">
            {/* Status Strip */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-green-500"></div>

            <div className="p-8">
              <div className="flex justify-between items-start mb-10">
                <div className="bg-green-50 text-green-700 px-4 py-2 rounded-2xl text-[10px] font-black tracking-widest uppercase flex items-center gap-2">
                  <CheckCircle size={14} />
                  COMPLETED
                </div>
                <div className="text-right">
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">{formatDate(order.updatedAt)}</p>
                  <p className="text-[10px] text-gray-400 font-bold tracking-widest">{formatTime(order.updatedAt)}</p>
                </div>
              </div>

              {/* Journey Visualization */}
              <div className="relative mb-10 pl-4 border-l-2 border-dotted border-gray-100">
                <div className="relative space-y-8">
                  <div className="relative">
                    <div className="absolute -left-[1.35rem] top-0.5 w-3 h-3 rounded-full bg-red-400 ring-4 ring-red-50"></div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Picked up from</p>
                      <p className="text-sm font-black text-gray-800 line-clamp-1">{order.shop?.name}</p>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[1.35rem] top-0.5 w-3 h-3 rounded-full bg-green-400 ring-4 ring-green-50"></div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Delivered to</p>
                      <p className="text-sm font-black text-gray-800 line-clamp-1">{order.customer?.fullName}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats Summary */}
              <div className="flex divide-x divide-gray-100 border-t border-b border-gray-50 py-6 mb-8">
                <div className="flex-1 pr-6 space-y-1">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Earned</p>
                  <p className="text-2xl font-black text-gray-900">₹{order.totalAmount}</p>
                </div>
                <div className="flex-1 pl-6 space-y-1">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Items</p>
                  <p className="text-2xl font-black text-gray-900">{order.items?.length}</p>
                </div>
              </div>

              <button className="w-full flex items-center justify-between p-5 rounded-2xl bg-gray-50 text-gray-800 font-black text-xs uppercase tracking-widest hover:bg-gray-100 transition-colors group">
                <span className="flex items-center gap-3">
                  <ShoppingBag size={16} className="text-gray-400" />
                  Order Details
                </span>
                <ArrowRight size={18} className="text-gray-300 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
