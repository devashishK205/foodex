import express from 'express';
import Stripe from 'stripe';
import dotenv from 'dotenv';
dotenv.config();

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;
const paymentRouter = express.Router();

paymentRouter.post('/create-payment-intent', async (req, res) => {
    try {
        if (!stripe) {
            return res.status(500).json({ message: "STRIPE_SECRET_KEY is not configured in backend .env" });
        }
        const { amount } = req.body;

        if (!amount) {
            return res.status(400).json({ message: "Amount is required" });
        }

        // Create a PaymentIntent with the order amount and currency
        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(amount * 100), // Stripe expects amount in subunits (e.g. paisa/cents)
            currency: 'inr', // Using INR for Indian currency based on ₹ symbol in frontend
            automatic_payment_methods: {
                enabled: true,
            },
        });

        res.json({
            clientSecret: paymentIntent.client_secret,
        });
    } catch (error) {
        console.error("Stripe error:", error);
        res.status(500).json({ message: error.message });
    }
});

export default paymentRouter;
