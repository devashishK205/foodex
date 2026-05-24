import React, { useState, useEffect, Suspense, lazy } from 'react';
import { LayoutDashboard, Store, Edit, PlusSquare, UtensilsCrossed, FileText, MapPin, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../../utils/config';

// Individual components (Lazy loaded)
const AddShop = lazy(() => import('../../components/owner/AddShop'));
const EditShop = lazy(() => import('../../components/owner/EditShop'));
const AddFood = lazy(() => import('./AddFood'));
const ManageFood = lazy(() => import('./ManageFood'));
const Orders = lazy(() => import('./Orders'));

const ComponentsLoading = () => (
    <div className="flex justify-center items-center h-64 w-full">
        <Loader2 className="animate-spin text-black" size={32}/>
    </div>
);

const Dashboard = ({ initialTab = 'Overview' }) => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState(initialTab);
    const [myShop, setMyShop] = useState(null);
    const [loadingShop, setLoadingShop] = useState(true);

    // Sync activeTab when initialTab prop changes (due to navigation)
    useEffect(() => {
        setActiveTab(initialTab);
    }, [initialTab]);

    const fetchMyShop = async () => {
        setLoadingShop(true);
        try {
            const res = await fetch(`${serverUrl}/api/shop/get-my`, { credentials: 'include' });
            const data = await res.json();
            
            if (res.ok && data && Object.keys(data).length > 0 && !data.message?.includes("not found")) {
                setMyShop(data.shop || data); // Store actual body logic
            } else {
                setMyShop(null);
            }
        } catch (err) {
            console.error("Failed to fetch shop", err);
            setMyShop(null);
        } finally {
            setLoadingShop(false);
        }
    };

    // Every time we return to Overview, refresh the shop data
    useEffect(() => {
        if (activeTab === 'Overview') {
           fetchMyShop();
        }
    }, [activeTab]);

    // If myShop EXISTS, remove "Add Shop". If NO shop exists, remove everything except "Add Shop".
    const tabs = myShop 
      ? [
         { name: 'Overview', path: '/home', icon: <LayoutDashboard size={20} /> },
         { name: 'Edit Shop', path: '/home/edit-shop', icon: <Edit size={20} /> },
         { name: 'Add Food', path: '/home/add-food', icon: <PlusSquare size={20} /> },
         { name: 'Manage Food', path: '/home/manage-food', icon: <UtensilsCrossed size={20} /> },
         { name: 'Orders', path: '/home/orders', icon: <FileText size={20} /> },
        ]
      : [
        { name: 'Overview', path: '/home', icon: <LayoutDashboard size={20} /> },
        { name: 'Add Shop', path: '/home/add-shop', icon: <Store size={20} /> },
       ];

    const handleTabClick = (tab) => {
        const link = tabs.find(t => t.name === tab);
        if (link && link.path) {
            navigate(link.path);
        } else {
            setActiveTab(tab);
        }
    };

    const renderContent = () => {
        return (
            <Suspense fallback={<ComponentsLoading />}>
                {(() => {
                    switch(activeTab) {
                        case 'Add Shop': return <AddShop />;
                        case 'Edit Shop': return <EditShop />;
                        case 'Add Food': return <AddFood />;
                        case 'Manage Food': return <ManageFood />;
                        case 'Orders': return <Orders />;
                        case 'Overview':
                        default:
                            if (loadingShop) {
                                return <div className="flex justify-center items-center h-full py-24"><Loader2 className="animate-spin text-black" size={40}/></div>;
                            }
                            
                            // If they don't have a shop, show the create shop landing card!
                            if (!myShop || Object.keys(myShop).length === 0) {
                                return (
                                   <div className="max-w-4xl mx-auto w-full font-sans bg-white border border-gray-100 rounded-2xl p-12 flex flex-col items-center justify-center text-center shadow-sm h-96 mt-6">
                                       <div className="bg-gray-50 p-5 rounded-full mb-5">
                                           <Store size={48} className="text-gray-400" />
                                       </div>
                                       <h3 className="text-3xl font-bold text-black mb-3">No Shop Configured</h3>
                                       <p className="text-gray-500 max-w-sm mb-8 text-lg">You must set up your restaurant's storefront before you can upload your menu or accept orders.</p>
                                       <button 
                                         onClick={() => navigate('/home/add-shop')}
                                         className="bg-black text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition shadow-md"
                                       >
                                         Create Your Shop
                                       </button>
                                   </div>
                                );
                            }
            
                            // If they DO have a shop, show their current live storefront snippet!
                            return (
                               <div className="max-w-5xl mx-auto w-full font-sans pb-10">
                                   <h1 className="text-3xl font-bold text-black mb-8 tracking-tight">Your Storefront</h1>
                                   
                                   <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                                       <div className="h-72 w-full bg-gray-100 relative">
                                           {myShop.image ? (
                                               <img src={myShop.image} alt={myShop.name} className="w-full h-full object-cover" />
                                           ) : (
                                               <div className="w-full h-full flex items-center justify-center text-gray-400 font-medium">No Cover Provided</div>
                                           )}
                                           <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-black shadow-sm flex items-center gap-2 uppercase tracking-wider">
                                               <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div> Live
                                           </div>
                                       </div>
                                       
                                       <div className="p-8 md:p-10">
                                           <h2 className="text-5xl font-bold text-black mb-4 tracking-tight">{myShop.name || 'Untitled Shop'}</h2>
                                           <div className="flex items-center gap-2 text-gray-500 font-medium mb-8 text-lg">
                                               <MapPin size={22} />
                                               {myShop.address}, {myShop.city}, {myShop.state}
                                           </div>
                                           
                                           <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-3xl">
                                               Welcome back! Your store is currently live and visible to customers. Use your dashboard sidebar to manage your active food inventory, alter business hours, and fulfill new incoming restaurant deliveries.
                                           </p>
                                           
                                           <div className="pt-8 border-t border-gray-100 flex flex-wrap gap-4">
                                                <button 
                                                  onClick={() => navigate('/home/manage-food')}
                                                  className="bg-black text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition"
                                                >
                                                    Manage Menu
                                                </button>
                                                <button 
                                                  onClick={() => navigate('/home/edit-shop')}
                                                  className="bg-gray-100 text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-200 transition"
                                                >
                                                    Store Settings
                                                </button>
                                           </div>
                                       </div>
                                   </div>
                               </div>
                            );
                    }
                })()}
            </Suspense>
        );
    };

    return (
        <div className="flex w-full min-h-[calc(100vh-72px)] bg-[#f9f9f9]">
            {/* Sidebar */}
            <div className="hidden lg:flex w-64 bg-white border-r border-gray-200 min-h-full flex-col py-6 px-4 font-sans shrink-0 shadow-sm z-10">
               <nav className="flex-1 space-y-2">
                 {tabs.map((tab) => (
                    <button 
                      key={tab.name} 
                      onClick={() => handleTabClick(tab.name)}
                      className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl font-medium transition-all ${
                          activeTab === tab.name 
                            ? 'bg-black text-white shadow-sm' 
                            : 'text-gray-500 hover:bg-gray-50 hover:text-black'
                      }`}
                    >
                     {tab.icon}
                     <span className="text-base">{tab.name}</span>
                   </button>
                 ))}
               </nav>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-10 text-left">
                {renderContent()}
            </div>
        </div>
    )
}

export default Dashboard;