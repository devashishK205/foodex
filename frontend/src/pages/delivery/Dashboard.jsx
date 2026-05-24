import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Truck, MapPin, CheckCircle, Package, RefreshCw, LayoutDashboard, History as HistoryIcon, Navigation2, Loader2 } from 'lucide-react';
import { serverUrl } from '../../utils/config';

// Lazy load sub-components
const AssignedOrders = lazy(() => import('./AssignedOrders'));
const History = lazy(() => import('./History'));
const DeliveryCard = lazy(() => import('../../components/delivery/DeliveryCard'));

const ComponentsLoading = () => (
  <div className="flex justify-center items-center h-64 w-full">
    <Loader2 className="animate-spin text-blue-600" size={32}/>
  </div>
);

const DeliveryDashboard = () => {
  const [availableOrders, setAvailableOrders] = useState([]);
  const [myTasks, setMyTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('available');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const [availableRes, tasksRes] = await Promise.all([
        fetch(`${serverUrl}/api/order/delivery/available`, { credentials: 'include' }),
        fetch(`${serverUrl}/api/order/delivery/my-tasks`, { credentials: 'include' })
      ]);

      const availableData = await availableRes.json();
      const tasksData = await tasksRes.json();

      if (Array.isArray(availableData)) setAvailableOrders(availableData);
      if (Array.isArray(tasksData)) setMyTasks(tasksData);
    } catch (error) {
      console.error("Dashboard fetch error:", error);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchData();
  };

  const onStatusUpdate = (updatedOrder) => {
    // If order was accepted (moved from available to my tasks)
    if (updatedOrder.status === 'dispatched') {
      setAvailableOrders(prev => prev.filter(o => o._id !== updatedOrder._id));
      setMyTasks(prev => [updatedOrder, ...prev.filter(o => o._id !== updatedOrder._id)]);
      // Automatically switch to assigned tab
      setActiveTab('assigned');
    } else if (updatedOrder.status === 'delivered') {
      // Update the order in my tasks
      setMyTasks(prev => prev.map(o => o._id === updatedOrder._id ? updatedOrder : o));
    }
  };

  const assignedOrders = myTasks.filter(o => o.status === 'dispatched');
  const historyOrders = myTasks.filter(o => o.status === 'delivered');

  const tabs = [
    { id: 'available', label: 'Available', icon: <Package size={18} />, count: availableOrders.length, color: 'blue' },
    { id: 'assigned', label: 'In Progress', icon: <Navigation2 size={18} />, count: assignedOrders.length, color: 'orange' },
    { id: 'history', label: 'History', icon: <HistoryIcon size={18} />, count: historyOrders.length, color: 'green' }
  ];

  return (
    <div className="bg-[#fcfcff] min-h-screen p-4 md:p-8 lg:p-12 mb-20 md:mb-0">
      <div className="max-w-7-xl mx-auto">
        {/* Top Navigation / Stats */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div className="relative">
            <h1 className="text-4xl font-black text-gray-900 tracking-tight flex items-center gap-4">
              <div className="p-3.5 rounded-[1.5rem] bg-blue-600 shadow-xl shadow-blue-100">
                <Truck className="text-white" size={28} />
              </div>
              Dashboard
            </h1>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] absolute -bottom-5 left-16">
              DELIVERY PARTNER / REAL-TIME UPDATES
            </p>
          </div>

          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="group flex items-center justify-center gap-3 px-8 py-3.5 bg-white border border-gray-100 rounded-2xl font-black text-xs uppercase tracking-widest text-gray-700 hover:text-blue-600 hover:border-blue-50 transition-all shadow-sm active:scale-95"
          >
            <RefreshCw size={16} className={`${isRefreshing ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
            Sync Dashboard
          </button>
        </header>

        {/* Tab Navigation Menu */}
        <div className="flex flex-wrap gap-4 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-4 px-8 py-4 rounded-[2rem] font-black text-xs uppercase tracking-[0.1em] transition-all duration-300 ${activeTab === tab.id
                  ? 'bg-gray-900 text-white shadow-2xl shadow-gray-200 translate-y-[-4px]'
                  : 'bg-white text-gray-400 border border-gray-50 hover:bg-gray-50'
                }`}
            >
              {tab.icon}
              {tab.label}
              {tab.count > 0 && (
                <span className={`flex items-center justify-center min-w-[20px] px-1.5 h-5 rounded-full text-[9px] font-black ${activeTab === tab.id ? 'bg-white text-gray-900' : 'bg-gray-100 text-gray-500'
                  }`}>
                  {tab.count}
                </span>
              )}
              {activeTab === tab.id && (
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-1.5 bg-blue-500 rounded-full"></div>
              )}
            </button>
          ))}
        </div>

        {/* Main Content Area */}
        <main className="transition-all duration-500">
          <Suspense fallback={<ComponentsLoading />}>
            {activeTab === 'available' ? (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-blue-600 shadow-lg shadow-blue-100">
                      <Package size={22} className="text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-gray-800">Nearby Pickups</h2>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{availableOrders.length} ORDERS LOOKING FOR PARTNER</p>
                    </div>
                  </div>
                </div>

                {availableOrders.length > 0 ? (
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {availableOrders.map(order => (
                      <DeliveryCard key={order._id} order={order} onUpdate={onStatusUpdate} />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center p-24 bg-white rounded-[2.5rem] border border-dashed border-gray-100 shadow-sm text-center">
                    <div className="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center mb-6 group hover:scale-110 transition-transform">
                      <Package size={42} className="text-blue-200 group-hover:text-blue-400 transition-colors" />
                    </div>
                    <h3 className="text-2xl font-black text-gray-800 mb-2">Ghost Town...</h3>
                    <p className="text-gray-400 font-medium max-w-sm">
                      No orders are ready for pickup at the moment. Take a break or check back in a few minutes!
                    </p>
                  </div>
                )}
              </div>
            ) : activeTab === 'assigned' ? (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <AssignedOrders orders={assignedOrders} onStatusUpdate={onStatusUpdate} loading={loading} />
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <History orders={myTasks} loading={loading} />
              </div>
            )}
          </Suspense>
        </main>
      </div>
    </div>
  );
};

export default DeliveryDashboard;
