import React, { useState, useEffect } from 'react';
import { Package, Clock, CheckCircle, Truck, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../../utils/config';

const getStatusDetails = (status) => {
    switch(status) {
        case 'Delivered':
            return { icon: <CheckCircle size={18} />, className: 'bg-green-100 text-green-700' };
        case 'On the way':
        case 'Dispatched':
        case 'Preparing':
            return { icon: <Truck size={18} />, className: 'bg-blue-100 text-blue-700' };
        case 'Pending':
            return { icon: <Clock size={18} />, className: 'bg-yellow-100 text-yellow-700' };
        default:
            return { icon: <Package size={18} />, className: 'bg-gray-100 text-gray-700' };
    }
};

const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-US', options);
};

const Orders = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                // Adjust credentials to send token in cookie
                const res = await fetch(`${serverUrl}/api/order/customer`, {
                    credentials: 'include' 
                });
                const data = await res.json();
                if (Array.isArray(data)) {
                    setOrders(data);
                }
            } catch (error) {
                console.error("Order fetch error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    return (
        <div className="p-6 max-w-4xl mx-auto w-full">
            <button 
                onClick={() => navigate('/home')} 
                className="flex items-center gap-2 text-gray-500 hover:text-orange-500 mb-6 transition-colors"
            >
                <ArrowLeft size={20} /> Back to Dashboard
            </button>
            
            <h1 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                <Package className="text-orange-500" /> My Orders
            </h1>
            
            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
                </div>
            ) : orders.length > 0 ? (
                <div className="space-y-6">
                    {orders.map(order => {
                        const statusInfo = getStatusDetails(order.status || 'Pending');
                        return (
                            <div key={order._id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 mb-4 gap-4">
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-800">
                                            {order.shop ? order.shop.name : "Shop Unknown"}
                                        </h3>
                                        <p className="text-sm text-gray-500">Order #{order._id.substring(order._id.length - 8)} • {formatDate(order.createdAt)}</p>
                                    </div>
                                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${statusInfo.className}`}>
                                        {statusInfo.icon}
                                        {order.status || 'Pending'}
                                    </div>
                                </div>
                                
                                <div className="space-y-2 mb-4">
                                    {order.items.map((cartItem, idx) => {
                                        // Handle either populated item format or manual subdocuments
                                        const itemName = cartItem.item ? cartItem.item.name : 'Unknown Item';
                                        return (
                                            <div key={idx} className="flex justify-between text-gray-700">
                                                <span><span className="font-medium">{cartItem.quantity}x</span> {itemName}</span>
                                                <span>₹{cartItem.price * cartItem.quantity}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                                
                                <div className="flex justify-between items-center border-t pt-4">
                                    <span className="font-medium text-gray-600">Total Amount</span>
                                    <span className="font-bold text-lg text-gray-900">₹{order.totalAmount}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="text-center py-16 bg-white rounded-xl border border-gray-100 shadow-sm border-dashed">
                    <Package size={64} className="mx-auto text-gray-300 mb-4" />
                    <h2 className="text-xl font-bold text-gray-600 mb-2">No orders yet</h2>
                    <p className="text-gray-400 mb-6">Looks like you haven't placed an order yet.</p>
                    <button 
                        onClick={() => navigate('/home')}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full font-medium transition-colors"
                    >
                        Browse Restaurants
                    </button>
                </div>
            )}
        </div>
    );
};

export default Orders;
