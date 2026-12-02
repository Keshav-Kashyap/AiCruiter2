"use client"
import { Check, Star } from 'lucide-react';
import React, { useState } from 'react'

const CardContainer = ({ plans, getColorClasses }) => {
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [loading, setLoading] = useState(false);

    const handlePayment = async (plan) => {
        setLoading(true);
        
        try {
            // Create order on server
            const res = await fetch("/api/payment", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ amount: plan.price }), // amount in USD, will be converted to INR in API
            });
            
            if (!res.ok) {
                throw new Error("Failed to create order");
            }
            
            const order = await res.json();

            // Load Razorpay script
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.async = true;
            script.onload = () => {
                const rzp = new window.Razorpay({
                    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
                    amount: order.amount,
                    currency: order.currency,
                    order_id: order.id,
                    name: "AI Interview Scheduler",
                    description: `${plan.name} - Premium Interview Credits`,
                    image: "/logo.png", // Your logo
                    handler: function (response) {
                        // Payment successful
                        alert(`Payment successful! Welcome to ${plan.name}! Payment ID: ${response.razorpay_payment_id}`);
                        console.log("Payment Response:", response);
                        // Here you can:
                        // 1. Update user subscription in database
                        // 2. Redirect to dashboard
                        // 3. Show success message
                        setSelectedPlan(null);
                    },
                    prefill: {
                        name: "User Name",
                        email: "user@example.com",
                        contact: "9999999999",
                    },
                    theme: {
                        color: "#000000",
                    },
                    modal: {
                        ondismiss: function() {
                            setLoading(false);
                        }
                    }
                });
                rzp.open();
                setLoading(false);
            };
            script.onerror = () => {
                alert("Failed to load Razorpay SDK");
                setLoading(false);
            };
            document.body.appendChild(script);
        } catch (error) {
            console.error("Payment error:", error);
            alert("Payment failed. Please try again.");
            setLoading(false);
        }
    };

    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
                {plans.map((plan) => (
                    <div
                        key={plan.id}
                        className={`relative bg-card/90 backdrop-blur-sm border border-border rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${plan.popular
                                ? `ring-2 ${getColorClasses(plan.color, 'ring')} scale-105`
                                : 'hover:scale-102'
                            }`}
                    >
                        {plan.popular && (
                            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                                <div className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-2 shadow-lg">
                                    <Star className="w-4 h-4 fill-current" />
                                    <span>Most Popular</span>
                                </div>
                            </div>
                        )}

                        {/* Gradient overlay for popular plan */}
                        {plan.popular && (
                            <div className="absolute inset-0 bg-primary/5 rounded-2xl pointer-events-none"></div>
                        )}

                        <div className="relative p-8">
                            {/* Plan Header */}
                            <div className="text-center mb-8">
                                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl ${getColorClasses(plan.color, 'bgLight')} mb-6 shadow-lg`}>
                                    <div className={getColorClasses(plan.color, 'text')}>
                                        {plan.icon}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold text-card-foreground mb-3">{plan.name}</h3>
                                <div className="text-5xl font-bold text-card-foreground">
                                    ${plan.price}
                                    <span className="text-xl text-muted-foreground font-normal">/month</span>
                                </div>
                            </div>

                            {/* Features */}
                            <div className="space-y-4 mb-8">
                                {plan.features.map((feature, index) => (
                                    <div key={index} className="flex items-start space-x-3">
                                        <div className={`p-1.5 rounded-full ${getColorClasses(plan.color, 'bg')} flex-shrink-0 mt-1 shadow-sm`}>
                                            <Check className="w-3 h-3 text-primary-foreground" />
                                        </div>
                                        <span className="text-foreground/85 text-sm leading-relaxed">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Purchase Button */}
                            <button
                                onClick={() => setSelectedPlan(plan.id)}
                                className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 shadow-lg transform hover:-translate-y-1 ${selectedPlan === plan.id
                                        ? `${getColorClasses(plan.color, 'bg')} text-primary-foreground shadow-xl`
                                        : `bg-input border-2 ${getColorClasses(plan.color, 'border')} ${getColorClasses(plan.color, 'text')} hover:bg-primary hover:text-primary-foreground`
                                    }`}
                            >
                                {selectedPlan === plan.id ? '✓ Selected' : 'Choose Plan'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Purchase Confirmation */}
            {selectedPlan && (
                <div className="mt-12 bg-card backdrop-blur-sm border border-border rounded-2xl shadow-lg p-8 border-l-4 border-l-primary">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-primary/15 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Check className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-3xl font-bold text-card-foreground mb-4">
                            Ready to upgrade to {plans.find(p => p.id === selectedPlan)?.name}?
                        </h3>
                        <p className="text-muted-foreground mb-8 text-lg">
                            Click below to proceed with your purchase and unlock all features
                        </p>
                        <button className="btn-primary font-semibold py-4 px-10 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={() => handlePayment(plans.find(p => p.id === selectedPlan))}
                            disabled={loading}
                        >
                            {loading ? "Processing Payment..." : "Proceed to Payment"}
                        </button>
                    </div>
                </div>
            )}
        </>
    )
}

export default CardContainer