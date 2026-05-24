import React, { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, CreditCard, CheckCircle, Package, MonitorSmartphone, Banknote } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../../store/cartSlice';
import { serverUrl } from '../../utils/config';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import StripePaymentForm from '../../components/user/StripePaymentForm';

// Make sure to load Stripe outside of the component render to avoid recreating the Stripe object
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_something');

const Checkout = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    const { items: cartItems, shopId } = useSelector((state) => state.cart);
    const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Success
    
    const [address, setAddress] = useState('123, Food Street, New City, India');
    const [notes, setNotes] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('cash'); // 'cash', 'upi', or 'card'
    const [isProcessing, setIsProcessing] = useState(false);
    
    const [clientSecret, setClientSecret] = useState('');

    const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const taxes = totalPrice * 0.05;
    const deliveryFee = totalPrice > 0 ? 40 : 0;
    const finalTotal = totalPrice + taxes + deliveryFee;

    // Safety check - if cart is empty, redirect back
    if (cartItems.length === 0 && step !== 3) {
        return (
            <div className="p-10 text-center">
                <h2 className="text-2xl font-bold">Your cart is empty!</h2>
                <button 
                    onClick={() => navigate('/home')}
                    className="mt-4 bg-orange-500 text-white px-6 py-2 rounded-full"
                >
                    Return Home
                </button>
            </div>
        );
    }

    // Fetch PaymentIntent client secret if card is selected
    useEffect(() => {
        if (step === 2 && paymentMethod === 'card') {
            const fetchClientSecret = async () => {
                try {
                    const res = await fetch(`${serverUrl}/api/payment/create-payment-intent`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        credentials: 'include',
                        body: JSON.stringify({ amount: finalTotal }),
                    });
                    const data = await res.json();
                    setClientSecret(data.clientSecret);
                } catch (error) {
                    console.error("Failed to fetch client secret:", error);
                }
            };
            fetchClientSecret();
        }
    }, [step, paymentMethod, finalTotal]);

    // Handle standard order placement for non-card methods OR after card payment success
    const handlePlaceOrder = async () => {
        if (!address) {
            alert("Please enter a delivery address");
            return;
        }

        setIsProcessing(true);
        try {
            const res = await fetch(`${serverUrl}/api/order/create`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include', // Adjusted to send cookies
                body: JSON.stringify({
                    shopId: shopId,
                    items: cartItems.map(item => ({ itemId: item._id, quantity: item.quantity })),
                    deliveryAddress: address,
                    paymentMethod: paymentMethod,
                    orderNotes: notes
                })
            });

            if (res.status === 201) {
                // Success!
                setStep(3);
                dispatch(clearCart());
            } else {
                alert("Failed to place order. Try again.");
            }
        } catch (error) {
            console.error("Checkout error:", error);
            alert("Network error.");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="p-6 max-w-4xl mx-auto w-full">
            {step !== 3 && (
                <button 
                    onClick={() => step === 2 ? setStep(1) : navigate('/home/cart')} 
                    className="flex items-center gap-2 text-gray-500 hover:text-orange-500 mb-6 transition-colors"
                >
                    <ArrowLeft size={20} /> {step === 2 ? "Back to Address" : "Back to Cart"}
                </button>
            )}

            {/* Stepper Progress */}
            {step !== 3 && (
                <div className="flex items-center justify-center mb-10">
                    <div className={`flex items-center gap-2 ${step >= 1 ? 'text-orange-500' : 'text-gray-400'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}>1</div>
                        <span className="font-semibold hidden sm:inline">Address</span>
                    </div>
                    <div className={`w-16 sm:w-24 h-1 mx-4 ${step >= 2 ? 'bg-orange-500' : 'bg-gray-200'}`}></div>
                    <div className={`flex items-center gap-2 ${step >= 2 ? 'text-orange-500' : 'text-gray-400'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}>2</div>
                        <span className="font-semibold hidden sm:inline">Payment</span>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
                
                {/* Main Content Area */}
                <div className="p-8 flex-1">
                    {step === 1 && (
                        <div className="animate-in fade-in">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                                <MapPin className="text-orange-500" /> Delivery Details
                            </h2>
                            
                            <div className="space-y-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-2">Delivery Address</label>
                                    <textarea 
                                        rows="3"
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                        placeholder="Enter your full street address, apartment number, etc."
                                        className="w-full border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-orange-500 outline-none resize-none bg-gray-50 text-gray-800"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-2">Delivery Notes (Optional)</label>
                                    <input 
                                        type="text"
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                        placeholder="e.g. Leave at the front door, Call upon arrival"
                                        className="w-full border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-orange-500 outline-none bg-gray-50 text-gray-800"
                                    />
                                </div>
                                
                                <button 
                                    onClick={() => setStep(2)}
                                    className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-colors shadow-md"
                                >
                                    Continue to Payment
                                </button>
                            </div>
                        </div>
                    )}
                    
                    {step === 2 && (
                        <div className="animate-in fade-in slide-in-from-right-4">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                                <CreditCard className="text-orange-500" /> Payment Method
                            </h2>
                            
                            <div className="space-y-4">
                                <div 
                                    onClick={() => setPaymentMethod('card')}
                                    className={`p-4 border-2 rounded-xl cursor-pointer flex items-center gap-4 transition-all ${paymentMethod === 'card' ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-gray-300'}`}
                                >
                                    <CreditCard size={24} className={paymentMethod === 'card' ? 'text-orange-500' : 'text-gray-500'} />
                                    <div className="flex-1">
                                        <h3 className="font-bold text-gray-800">Credit / Debit Card (Stripe)</h3>
                                        <p className="text-sm text-gray-500">Pay securely using your card</p>
                                    </div>
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'card' ? 'border-orange-500' : 'border-gray-300'}`}>
                                        {paymentMethod === 'card' && <div className="w-2.5 h-2.5 bg-orange-500 rounded-full"></div>}
                                    </div>
                                </div>

                                <div 
                                    onClick={() => setPaymentMethod('cash')}
                                    className={`p-4 border-2 rounded-xl cursor-pointer flex items-center gap-4 transition-all ${paymentMethod === 'cash' ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-gray-300'}`}
                                >
                                    <Banknote size={24} className={paymentMethod === 'cash' ? 'text-orange-500' : 'text-gray-500'} />
                                    <div className="flex-1">
                                        <h3 className="font-bold text-gray-800">Cash on Delivery</h3>
                                        <p className="text-sm text-gray-500">Pay when your order arrives</p>
                                    </div>
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cash' ? 'border-orange-500' : 'border-gray-300'}`}>
                                        {paymentMethod === 'cash' && <div className="w-2.5 h-2.5 bg-orange-500 rounded-full"></div>}
                                    </div>
                                </div>
                                
                                {paymentMethod === 'card' && clientSecret ? (
                                    <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: 'stripe' } }}>
                                        <StripePaymentForm 
                                            totalAmount={finalTotal} 
                                            onSuccess={handlePlaceOrder} 
                                        />
                                    </Elements>
                                ) : paymentMethod !== 'card' && (
                                    <button 
                                        onClick={handlePlaceOrder}
                                        disabled={isProcessing}
                                        className="w-full mt-8 bg-black hover:bg-gray-800 text-white font-bold py-4 rounded-xl transition-colors shadow-md disabled:bg-gray-400 flex justify-center items-center gap-2"
                                    >
                                        {isProcessing ? (
                                            <div className="w-6 h-6 border-2 border-t-white border-gray-400 rounded-full animate-spin"></div>
                                        ) : (
                                            "Place Order"
                                        )}
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                    
                    {step === 3 && (
                        <div className="py-12 text-center animate-in fade-in zoom-in-95">
                            <div className="mx-auto w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
                                <CheckCircle size={48} className="text-green-500" />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-800 mb-2">Order Confirmed!</h2>
                            <p className="text-gray-500 mb-8 max-w-sm mx-auto">Your delicious food is being prepared. Thank you for ordering with FooDeX.</p>
                            
                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <button 
                                    onClick={() => navigate('/home/orders')}
                                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full transition-colors shadow-md flex items-center justify-center gap-2"
                                >
                                    <Package size={20} /> Track Order
                                </button>
                                <button 
                                    onClick={() => navigate('/home')}
                                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-8 rounded-full transition-colors"
                                >
                                    Browse More
                                </button>
                            </div>
                        </div>
                    )}
                </div>
                
                {/* Order Summary Sidebar (Hidden on Step 3) */}
                {step !== 3 && (
                    <div className="md:w-80 bg-gray-50 p-8 border-t md:border-t-0 md:border-l border-gray-100 flex flex-col justify-center">
                        <h3 className="font-bold text-gray-800 mb-6 text-xl border-b border-gray-200 pb-4">Order Summary</h3>
                        
                        <div className="space-y-4 mb-6 flex-1">
                            {cartItems.map((item, idx) => (
                                <div key={idx} className="flex justify-between items-center text-sm">
                                    <span className="text-gray-600 truncate mr-2"><span className="font-semibold">{item.quantity}x</span> {item.name}</span>
                                    <span className="font-medium">₹{item.price * item.quantity}</span>
                                </div>
                            ))}
                        </div>
                        
                        <div className="space-y-3 pt-6 border-t border-gray-200">
                            <div className="flex justify-between text-sm text-gray-500">
                                <span>Subtotal</span>
                                <span>₹{totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-500">
                                <span>Taxes (5%)</span>
                                <span>₹{taxes.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-500">
                                <span>Delivery Fee</span>
                                <span>₹{deliveryFee.toFixed(2)}</span>
                            </div>
                            
                            <div className="flex justify-between font-bold text-gray-800 text-xl pt-4">
                                <span>Total</span>
                                <span className="text-orange-500">₹{finalTotal.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Checkout;
