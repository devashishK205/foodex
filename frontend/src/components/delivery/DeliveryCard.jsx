import React from 'react';
import { Truck, MapPin, Phone, Package, Clock, ShoppingBag } from 'lucide-react';
import StatusButton from './StatusButton';

const DeliveryCard = ({ order, onUpdate }) => {
  const { _id, shop, customer, items, totalAmount, status, deliveryAddress, createdAt } = order;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getStatusDisplay = (status) => {
    switch (status) {
      case 'ready':
        return {
          label: 'Ready for Pickup',
          bgColor: 'bg-green-50',
          textColor: 'text-green-700',
          borderColor: 'border-green-100',
          icon: <Package className="text-green-600" />
        };
      case 'dispatched':
        return {
          label: 'In Transit',
          bgColor: 'bg-blue-50',
          textColor: 'text-blue-700',
          borderColor: 'border-blue-100',
          icon: <Truck className="text-blue-600" />
        };
      case 'delivered':
        return {
          label: 'Delivered',
          bgColor: 'bg-gray-50',
          textColor: 'text-gray-700',
          borderColor: 'border-gray-200',
          icon: <CheckCircle className="text-gray-600" />
        };
      default:
        return {
          label: status,
          bgColor: 'bg-gray-100',
          textColor: 'text-gray-600',
          borderColor: 'border-gray-200',
          icon: <Clock className="text-gray-500" />
        };
    }
  };

  const statusDisplay = getStatusDisplay(status);

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Header */}
      <div className={`${statusDisplay.bgColor} px-6 py-4 border-b ${statusDisplay.borderColor}`}>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-2xl bg-white shadow-sm">
              {statusDisplay.icon}
            </div>
            <div>
              <span className={`text-sm font-bold uppercase tracking-wider ${statusDisplay.textColor}`}>
                {statusDisplay.label}
              </span>
              <p className="text-[10px] text-gray-400 font-semibold tracking-widest mt-0.5">ORDER ID: #{_id.slice(-6).toUpperCase()}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-gray-400 flex items-center justify-end gap-1">
              <Clock size={12} />
              {formatDate(createdAt)}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Pickup Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-red-100 flex items-center justify-center">
                <ShoppingBag size={12} className="text-red-600" />
              </div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Pickup point</h4>
            </div>
            <div className="pl-8 border-l-2 border-dashed border-red-100 ml-3">
              <p className="font-extrabold text-gray-800 leading-tight mb-1">{shop?.name}</p>
              <p className="text-xs text-gray-500 font-medium leading-relaxed">{shop?.address}</p>
            </div>
          </div>

          {/* Delivery Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-green-100 flex items-center justify-center">
                <MapPin size={12} className="text-green-600" />
              </div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Delivery point</h4>
            </div>
            <div className="pl-8 border-l-2 border-dashed border-green-100 ml-3">
              <p className="font-extrabold text-gray-800 leading-tight mb-1">{customer?.fullName}</p>
              <p className="text-xs text-gray-500 font-medium leading-relaxed">{deliveryAddress}</p>
            </div>
          </div>
        </div>

        {/* Order Details Accordion-like Section */}
        <div className="bg-gray-50 rounded-2xl p-5 mb-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Package size={16} className="text-gray-400" />
              <h4 className="text-sm font-bold text-gray-700">Order Summary</h4>
            </div>
            <div className="font-black text-gray-800">
              ₹{totalAmount}
            </div>
          </div>
          
          <div className="space-y-2 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
            {items?.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center bg-white px-3 py-2 rounded-xl text-xs shadow-sm border border-gray-100">
                <span className="font-bold text-gray-600">
                  <span className="text-blue-500">{item.quantity}x</span> {item.item?.name}
                </span>
                <span className="font-black text-gray-900">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-4">
            <a 
              href={`tel:${customer?.mobile}`}
              className="flex items-center justify-center gap-2 bg-blue-50 text-blue-600 h-11 px-5 rounded-xl font-bold hover:bg-blue-100 transition-colors active:scale-95"
            >
              <Phone size={16} />
              <span className="text-sm uppercase tracking-wider">Call Customer</span>
            </a>
          </div>
          
          <StatusButton 
            orderId={_id} 
            currentStatus={status} 
            onStatusUpdate={(updatedOrder) => onUpdate(updatedOrder)} 
          />
        </div>
      </div>
    </div>
  );
};

export default DeliveryCard;
