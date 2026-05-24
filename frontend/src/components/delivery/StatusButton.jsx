import React, { useState } from 'react';
import { CheckCircle, Truck, Loader2 } from 'lucide-react';
import { serverUrl } from '../../utils/config';
import { toast } from 'react-toastify';

const StatusButton = ({ orderId, currentStatus, onStatusUpdate }) => {
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    setLoading(true);
    try {
      let endpoint = '';
      if (currentStatus === 'ready') {
        endpoint = `${serverUrl}/api/order/delivery/${orderId}/accept`;
      } else if (currentStatus === 'dispatched') {
        endpoint = `${serverUrl}/api/order/delivery/${orderId}/complete`;
      }

      const res = await fetch(endpoint, {
        method: 'PUT',
        credentials: 'include'
      });

      if (res.ok) {
        const updatedOrder = await res.json();
        onStatusUpdate(updatedOrder);
        toast.success(`Order successfully ${currentStatus === 'ready' ? 'picked up' : 'delivered'}!`);
      } else {
        const errorData = await res.json();
        toast.error(errorData.message || "Failed to update status");
      }
    } catch (error) {
      console.error("Status update error:", error);
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (currentStatus === 'delivered') {
    return (
      <div className="flex items-center gap-2 text-green-600 font-bold bg-green-50 px-4 py-2 rounded-lg">
        <CheckCircle size={18} />
        <span>Delivered</span>
      </div>
    );
  }

  return (
    <button
      onClick={handleUpdate}
      disabled={loading}
      className={`flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all shadow-sm active:scale-95 ${
        currentStatus === 'ready'
          ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-100'
          : 'bg-green-600 text-white hover:bg-green-700 shadow-green-100'
      }`}
    >
      {loading ? (
        <Loader2 className="animate-spin" size={20} />
      ) : currentStatus === 'ready' ? (
        <>
          <Truck size={18} />
          <span>Pick Up Order</span>
        </>
      ) : (
        <>
          <CheckCircle size={18} />
          <span>Mark Delivered</span>
        </>
      )}
    </button>
  );
};

export default StatusButton;
