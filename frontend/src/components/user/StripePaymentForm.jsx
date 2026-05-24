import React, { useState } from 'react';
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';

const StripePaymentForm = ({ totalAmount, onSuccess }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [isProcessing, setIsProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) {
            // Stripe.js hasn't yet loaded.
            return;
        }

        setIsProcessing(true);
        setErrorMessage(null);

        // Confirm the PaymentIntent with the elements
        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            redirect: 'if_required', // Avoids full page redirect if possible
        });

        if (error) {
            setErrorMessage(error.message);
            setIsProcessing(false);
        } else if (paymentIntent && paymentIntent.status === 'succeeded') {
            // Payment success!
            setIsProcessing(false);
            onSuccess();
        } else {
            setErrorMessage("Unexpected status, contact support.");
            setIsProcessing(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mt-6 border-t pt-6 border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Complete Payment</h3>
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <PaymentElement />
            </div>
            
            {errorMessage && (
                <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm mt-4">
                    {errorMessage}
                </div>
            )}
            
            <button 
                type="submit" 
                disabled={!stripe || isProcessing}
                className="w-full mt-6 bg-black hover:bg-gray-800 text-white font-bold py-4 rounded-xl transition-colors shadow-md disabled:bg-gray-400 flex justify-center items-center gap-2"
            >
                {isProcessing ? (
                    <div className="w-6 h-6 border-2 border-t-white border-gray-400 rounded-full animate-spin"></div>
                ) : (
                    `Pay ₹${totalAmount.toFixed(2)}`
                )}
            </button>
        </form>
    );
};

export default StripePaymentForm;
