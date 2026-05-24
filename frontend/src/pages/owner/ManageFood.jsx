import React, { useState, useEffect } from 'react';
import { serverUrl } from '../../utils/config';
import { Edit2, Trash2, Loader2, Plus, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ManageFood = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [actingItem, setActingItem] = useState(null);
    const navigate = useNavigate();

    const fetchItems = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${serverUrl}/api/item/get-all-items`, { credentials: 'include' });
            const data = await res.json();
            if (res.ok && data.success) {
                setItems(data.items);
            } else {
                setError(data.message || "Failed to load items");
            }
        } catch (err) {
            setError("Could not connect to the server.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleDelete = async (itemId) => {
        if (!window.confirm("Are you sure you want to delete this specific item?")) return;

        setActingItem(itemId);
        try {
             const res = await fetch(`${serverUrl}/api/item/delete-item`, {
                 method: 'DELETE',
                 headers: { 'Content-Type': 'application/json' },
                 body: JSON.stringify({ itemId }),
                 credentials: 'include'
             });
             if (res.ok) {
                 setItems(items.filter(item => item._id !== itemId));
             } else {
                 alert("Failed to delete item.");
             }
        } catch(e) {
            alert("Error deleting item.");
        } finally {
            setActingItem(null);
        }
    }

    return (
        <div className="max-w-6xl mx-auto py-8 font-sans">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-black tracking-tight mb-1">Your Menu</h1>
                    <p className="text-gray-500">Manage, edit, or remove your shop's listed food items.</p>
                </div>
                <button 
                  onClick={() => navigate('/home/add-food')}
                  className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-lg font-medium hover:bg-gray-800 transition shrink-0"
                >
                    <Plus size={20} />
                    Add New Food
                </button>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 text-red-600 flex items-center gap-2 rounded-lg text-sm font-medium border border-red-100">
                    <AlertTriangle size={18} />
                    {error}
                </div>
            )}

            {loading ? (
                <div className="flex justify-center items-center py-20"><Loader2 className="animate-spin text-black" size={40}/></div>
            ) : items.length === 0 ? (
                <div className="bg-white border border-gray-100 rounded-2xl p-12 flex flex-col items-center justify-center text-center shadow-sm">
                    <div className="bg-gray-50 p-4 rounded-full mb-4">
                        <Plus size={32} className="text-gray-400" />
                    </div>
                    <h3 className="text-lg font-bold text-black mb-2">No items listed</h3>
                    <p className="text-gray-500 max-w-sm mb-6">Your menu is currently empty. Click the button above to add your very first food item.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((item) => (
                        <div key={item._id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col">
                            <div className="h-48 w-full bg-gray-100 relative overflow-hidden">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className={`absolute top-3 left-3 px-2 py-1 text-[10px] uppercase tracking-wider font-bold rounded-sm ${item.type.foodType === 'veg' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {item.type.foodType}
                                </div>
                            </div>
                            <div className="p-5 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-lg font-bold text-black truncate pr-4">{item.name}</h3>
                                    <span className="font-semibold text-black">${parseFloat(item.price).toFixed(2)}</span>
                                </div>
                                <div className="text-sm font-medium text-gray-500 bg-gray-100 w-fit px-2 py-0.5 rounded-md mb-4 mt-auto">
                                    {item.category}
                                </div>
                                
                                <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                                    <button 
                                      className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-black transition"
                                      onClick={() => alert(`Edit feature incoming! Use /add-food logic if you wish to hook this up to edit-item endpoint.`)}
                                    >
                                        <Edit2 size={16} /> Edit
                                    </button>
                                    <button 
                                      className="flex items-center gap-1.5 text-sm font-medium text-red-500 hover:text-red-700 transition disabled:opacity-50"
                                      onClick={() => handleDelete(item._id)}
                                      disabled={actingItem === item._id}
                                    >
                                        {actingItem === item._id ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />} 
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default ManageFood;
