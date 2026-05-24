import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';

const CartItem = ({ item, onIncrease, onDecrease, onRemove }) => {
    return (
        <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-4">
            <div className="flex items-center gap-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                <div>
                    <h3 className="font-bold text-gray-800">{item.name}</h3>
                    <p className="text-gray-500 text-sm">{item.category}</p>
                    <p className="font-bold text-orange-500 mt-1">₹{item.price}</p>
                </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="flex items-center bg-gray-100 rounded-full">
                    <button 
                        onClick={() => onDecrease(item.id)}
                        className="p-2 text-gray-600 hover:text-orange-500 transition-colors"
                        disabled={item.quantity <= 1}
                    >
                        <Minus size={16} />
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button 
                        onClick={() => onIncrease(item.id)}
                        className="p-2 text-gray-600 hover:text-orange-500 transition-colors"
                    >
                        <Plus size={16} />
                    </button>
                </div>
                
                <button 
                    onClick={() => onRemove(item.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    aria-label="Remove item"
                >
                    <Trash2 size={20} />
                </button>
            </div>
        </div>
    );
};

export default CartItem;
