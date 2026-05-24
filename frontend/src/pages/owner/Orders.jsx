import React, { useState, useEffect } from 'react';
import { Package, Clock, CheckCircle, Truck, ChefHat, RefreshCw, User, Phone, X, PlusSquare } from 'lucide-react';
import { serverUrl } from '../../utils/config';
import { toast } from 'react-toastify';

const getStatusDetails = (status) => {
    switch(status) {
        case 'pending':
            return { label: 'New Order', icon: <Package size={18} />, color: 'bg-red-100 text-red-700', nextStatus: 'preparing', actionText: 'Accept & Prepare' };
        case 'preparing':
            return { label: 'In Kitchen', icon: <ChefHat size={18} />, color: 'bg-yellow-100 text-yellow-700', nextStatus: 'ready', actionText: 'Mark Ready' };
        case 'ready':
            return { label: 'Ready for Pickup', icon: <CheckCircle size={18} />, color: 'bg-green-100 text-green-700', nextStatus: 'dispatched', actionText: 'Assign Delivery' };
        case 'dispatched':
            return { label: 'Out for Delivery', icon: <Truck size={18} />, color: 'bg-blue-100 text-blue-700', nextStatus: null, actionText: null };
        case 'delivered':
            return { label: 'Completed', icon: <CheckCircle size={18} />, color: 'bg-gray-100 text-gray-700', nextStatus: null, actionText: null };
        default:
            return { label: status, icon: <Clock size={18} />, color: 'bg-gray-100 text-gray-600', nextStatus: null, actionText: null };
    }
};

const formatDate = (dateString) => {
    const options = { hour: '2-digit', minute: '2-digit', year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
};

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [deliveryBoys, setDeliveryBoys] = useState([]);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [selectedOrderId, setSelectedOrderId] = useState(null);

    const fetchOrders = async () => {
        setRefreshing(true);
        try {
            const res = await fetch(`${serverUrl}/api/order/shop`, {
                credentials: 'include'
            });
            const data = await res.json();
            if (Array.isArray(data)) {
                setOrders(data);
            }
        } catch (error) {
            console.error("Fetch shop orders error:", error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const fetchDeliveryBoys = async () => {
        try {
            const res = await fetch(`${serverUrl}/api/user/delivery-boys`, {
                credentials: 'include'
            });
            const data = await res.json();
            if (Array.isArray(data)) {
                setDeliveryBoys(data);
            }
        } catch (error) {
            console.error("Fetch delivery boys error:", error);
        }
    };

    useEffect(() => {
        fetchOrders();
        fetchDeliveryBoys();
    }, []);

    const updateOrderStatus = async (orderId, newStatus) => {
        if (newStatus === 'dispatched') {
            setSelectedOrderId(orderId);
            setShowAssignModal(true);
            return;
        }

        try {
            const res = await fetch(`${serverUrl}/api/order/${orderId}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ status: newStatus })
            });
            if (res.ok) {
                // Instantly update UI locally
                setOrders(orders.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
                toast.success(`Order status updated to ${newStatus}`);
            } else {
                toast.error("Failed to update status");
            }
        } catch (error) {
            console.error("Update status error:", error);
            toast.error("Network error while updating status.");
        }
    };

    const assignDeliveryBoy = async (deliveryPartnerId) => {
        try {
            const res = await fetch(`${serverUrl}/api/order/${selectedOrderId}/assign-delivery`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ deliveryPartnerId })
            });
            if (res.ok) {
                const updatedOrder = await res.json();
                setOrders(orders.map(o => o._id === selectedOrderId ? updatedOrder : o));
                setShowAssignModal(false);
                setSelectedOrderId(null);
                toast.success("Delivery partner assigned successfully!");
            } else {
                toast.error("Failed to assign delivery partner");
            }
        } catch (error) {
            console.error("Assign delivery error:", error);
            toast.error("Network error");
        }
    };

    // Filter out delivered/cancelled to focus on active unless they want history
    const activeOrders = orders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled');

    return (
        <div className="p-6 md:p-10 w-full bg-gray-50 min-h-screen relative">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Live Orders Management</h1>
                    <p className="text-gray-500 mt-2">Manage customer orders and dispatch deliveries</p>
                </div>
                
                <button 
                    onClick={fetchOrders}
                    disabled={refreshing}
                    className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
                >
                    <RefreshCw size={18} className={`${refreshing ? 'animate-spin' : ''}`} />
                    Refresh
                </button>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
                </div>
            ) : activeOrders.length > 0 ? (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full">
                    {activeOrders.map(order => {
                        const statusDetails = getStatusDetails(order.status || 'pending');
                        const isPaid = order.paymentStatus === 'paid';
                        
                        return (
                            <div key={order._id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                                {/* Header / Status Strip */}
                                <div className={`flex justify-between items-center px-6 py-4 border-b border-gray-100 ${statusDetails.color.replace('text-', 'bg-').replace('100', '50')}`}>
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2 rounded-full bg-white shadow-sm ${statusDetails.color.split(' ')[1]}`}>
                                            {statusDetails.icon}
                                        </div>
                                        <span className="font-bold uppercase tracking-wider text-sm">{statusDetails.label}</span>
                                    </div>
                                    <span className="text-sm font-medium text-gray-500">{formatDate(order.createdAt)}</span>
                                </div>
                                
                                <div className="p-6">
                                    <div className="flex flex-col sm:flex-row justify-between mb-6 gap-4">
                                        <div>
                                            <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Customer Details</p>
                                            <p className="font-bold text-gray-800">{order.customer?.fullName || "Guest"}</p>
                                            <p className="text-gray-600 text-sm">{order.customer?.mobile || "No Number"}</p>
                                        </div>
                                        <div className="sm:text-right">
                                            <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Delivery Address</p>
                                            <p className="text-gray-800 text-sm max-w-xs">{order.deliveryAddress}</p>
                                        </div>
                                    </div>

                                    {order.deliveryPartner && (
                                        <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-blue-600 rounded-lg text-white">
                                                    <Truck size={20} />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-0.5">Assigned Partner</p>
                                                    <p className="font-bold text-gray-800">{order.deliveryPartner.fullName}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Phone size={14} className="text-gray-400" />
                                                <span className="text-sm font-bold text-gray-600">{order.deliveryPartner.mobile}</span>
                                            </div>
                                        </div>
                                    )}

                                    <div className="bg-gray-50 rounded-xl p-4 mb-6">
                                        <h4 className="font-bold text-gray-800 mb-3 border-b border-gray-200 pb-2">Order Items</h4>
                                        <div className="space-y-3">
                                            {order.items.map((cartItem, idx) => (
                                                <div key={idx} className="flex justify-between items-center text-sm">
                                                    <div className="flex items-center gap-2">
                                                        <span className="bg-orange-100 text-orange-600 font-bold px-2 py-0.5 rounded">
                                                            {cartItem.quantity}x
                                                        </span>
                                                        <span className="font-medium text-gray-700">
                                                            {cartItem.item ? cartItem.item.name : 'Unknown Item'}
                                                        </span>
                                                    </div>
                                                    <span className="text-gray-600 font-medium">₹{cartItem.price * cartItem.quantity}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-xl font-bold text-gray-900">₹{order.totalAmount}</span>
                                                <span className={`text-xs px-2 py-1 rounded-md font-bold uppercase tracking-wider ${isPaid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                    {isPaid ? "Paid via Stripe" : "Cash on Delivery"}
                                                </span>
                                            </div>
                                            {order.orderNotes && (
                                                <p className="text-sm text-yellow-600 bg-yellow-50 p-2 rounded-md border border-yellow-100 inline-block">
                                                    <span className="font-bold">Note:</span> {order.orderNotes}
                                                </p>
                                            )}
                                        </div>
                                        
                                        {statusDetails.nextStatus && (
                                            <button 
                                                onClick={() => updateOrderStatus(order._id, statusDetails.nextStatus)}
                                                className="w-full sm:w-auto bg-black hover:bg-gray-800 text-white font-bold py-3 px-6 rounded-xl transition-colors shadow-md flex items-center justify-center gap-2"
                                            >
                                                {statusDetails.actionText} →
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="bg-white rounded-2xl border border-gray-200 border-dashed p-16 text-center">
                    <Package size={64} className="mx-auto text-gray-300 mb-6" />
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">No Active Orders</h2>
                    <p className="text-gray-500 mb-8 max-w-md mx-auto">Your kitchen stream is clear! New orders placed by customers will automatically appear here.</p>
                </div>
            )}

            {/* Assignment Modal */}
            {showAssignModal && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowAssignModal(false)}></div>
                    <div className="bg-white rounded-[2.5rem] w-full max-w-lg relative z-70 overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="bg-blue-600 p-8 text-white">
                            <div className="flex justify-between items-start mb-4">
                                <Truck size={48} className="text-blue-200" />
                                <button onClick={() => setShowAssignModal(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                                    <X size={24} />
                                </button>
                            </div>
                            <h2 className="text-3xl font-black mb-2">Assign Partner</h2>
                            <p className="text-blue-100 font-medium">Select a delivery partner to dispatch this order immediately.</p>
                        </div>
                        
                        <div className="p-8 max-h-[400px] overflow-y-auto custom-scrollbar">
                            {deliveryBoys.length > 0 ? (
                                <div className="space-y-4">
                                    {deliveryBoys.map(boy => (
                                        <button 
                                            key={boy._id}
                                            onClick={() => assignDeliveryBoy(boy._id)}
                                            className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-blue-50 border border-gray-100 hover:border-blue-200 rounded-2xl transition-all group"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm font-black text-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                                    {boy.fullName.charAt(0).toUpperCase()}
                                                </div>
                                                <div className="text-left">
                                                    <p className="font-bold text-gray-800">{boy.fullName}</p>
                                                    <p className="text-xs text-gray-400 flex items-center gap-1">
                                                        <Phone size={10} /> {boy.mobile}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="bg-white p-2 rounded-full shadow-sm text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <PlusSquare size={20} />
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-10 text-gray-400">
                                    <User size={48} className="mx-auto mb-4 opacity-20" />
                                    <p className="font-bold">No delivery partners available</p>
                                    <p className="text-xs px-10">Make sure you have registered delivery personnel in your system.</p>
                                </div>
                            )}
                        </div>
                        
                        <div className="p-8 bg-gray-50 border-t border-gray-100 flex justify-end">
                            <button 
                                onClick={() => setShowAssignModal(false)}
                                className="px-6 py-3 font-bold text-gray-500 uppercase tracking-widest text-xs hover:text-gray-800 transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Orders;
