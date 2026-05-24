import React from 'react';
import CartItem from '../../components/user/CartItem';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { increaseQuantity, decreaseQuantity, removeFromCart, clearCart } from '../../store/cartSlice';
const Cart = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { items: cartItems, shopId } = useSelector((state) => state.cart);

    const handleIncrease = (id) => {
        dispatch(increaseQuantity(id));
    };

    const handleDecrease = (id) => {
        dispatch(decreaseQuantity(id));
    };

    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
    };

    const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const taxes = totalPrice * 0.05; // 5% tax
    const deliveryFee = totalPrice > 0 ? 40 : 0;
    const finalTotal = totalPrice + taxes + deliveryFee;

    const handleCheckout = () => {
        if (!shopId || cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }
        
        navigate('/home/checkout');
    };

    return (
        <div className="p-6 max-w-5xl mx-auto w-full">
            <button 
                onClick={() => navigate('/home')} 
                className="flex items-center gap-2 text-gray-500 hover:text-orange-500 mb-6 transition-colors"
            >
                <ArrowLeft size={20} /> Back to Dashboard
            </button>
            
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-6">
                        <ShoppingBag className="text-orange-500" size={28} />
                        <h1 className="text-3xl font-bold text-gray-800">Your Cart</h1>
                    </div>
                    
                    {cartItems.length > 0 ? (
                        <div>
                            {cartItems.map(item => (
                                <CartItem 
                                    key={item._id} 
                                    item={item} 
                                    onIncrease={handleIncrease} 
                                    onDecrease={handleDecrease}
                                    onRemove={handleRemove}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 bg-white rounded-xl border border-gray-100 shadow-sm">
                            <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
                            <h2 className="text-xl font-bold text-gray-600 mb-2">Your cart is empty</h2>
                            <p className="text-gray-400">Looks like you haven't added anything to your cart yet.</p>
                            <button 
                                onClick={() => navigate('/home')}
                                className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full font-medium transition-colors"
                            >
                                Browse Food
                            </button>
                        </div>
                    )}
                </div>
                
                {cartItems.length > 0 && (
                    <div className="w-full lg:w-80 bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
                        <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-4">Order Summary</h2>
                        
                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span className="font-medium">₹{totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Taxes (5%)</span>
                                <span className="font-medium">₹{taxes.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Delivery Fee</span>
                                <span className="font-medium">₹{deliveryFee.toFixed(2)}</span>
                            </div>
                        </div>
                        
                        <div className="flex justify-between text-lg font-bold text-gray-800 border-t pt-4 mb-6">
                            <span>Total</span>
                            <span className="text-orange-500">₹{finalTotal.toFixed(2)}</span>
                        </div>
                        
                        <button 
                            onClick={handleCheckout}
                            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-bold transition-colors shadow-md hover:shadow-lg"
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
