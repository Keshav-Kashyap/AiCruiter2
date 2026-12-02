"use client"
import React, { useState } from 'react';
import { Check, Zap, Users, Star, Crown, Rocket } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import UserStatus from './_components/UserStatus';
import CardContainer from './_components/CardContainer';

const BillingComponent = () => {
    const plans = [
        {
            id: 'basic',
            name: 'Basic Plan',
            price: 12,
            icon: <Zap className="w-6 h-6" />,
            color: 'blue',
            features: [
                '50 AI Interview Credits',
                'Basic Interview Templates',
                'Email Support',
                'Standard Question Bank',
                'Basic Analytics'
            ],
            popular: false
        },
        {
            id: 'professional',
            name: 'Professional Plan',
            price: 15,
            icon: <Users className="w-6 h-6" />,
            color: 'green',
            features: [
                '150 AI Interview Credits',
                'Advanced Interview Templates',
                'Priority Support',
                'Custom Question Bank',
                'Advanced Analytics',
                'Video Recording Feature'
            ],
            popular: true
        },
        {
            id: 'enterprise',
            name: 'Enterprise Plan',
            price: 30,
            icon: <Crown className="w-6 h-6" />,
            color: 'purple',
            features: [
                'Unlimited AI Interview Credits',
                'Premium Templates & Customization',
                '24/7 Dedicated Support',
                'AI-Powered Question Generation',
                'Comprehensive Analytics Dashboard',
                'Multi-format Export',
                'Team Collaboration Tools',
                'White-label Solution'
            ],
            popular: false
        }
    ];

    const getColorClasses = (color, type = 'border') => {
        const themeClasses = {
            border: 'border-primary',
            bg: 'bg-primary',
            bgLight: 'bg-primary/15',
            text: 'text-primary',
            hover: 'hover:bg-primary-hover',
            ring: 'ring-primary'
        };
        return themeClasses[type] || '';
    };

    return (
        <div className="max-w-7xl mx-auto p-6 min-h-screen mt-5 bg-background transition-colors duration-300">
            {/* Header */}
            <div className="mb-12">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-foreground mb-4">
                        Billing & Plans
                    </h1>
                    <p className="text-xl text-muted-foreground">
                        Choose the perfect plan for your interview needs
                    </p>
                    <div className="w-24 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
                </div>
            </div>

            {/* Current Status Container */}
            <UserStatus />

            {/* Plans Section */}
            <CardContainer plans={plans} getColorClasses={getColorClasses} />
        </div>
    );
};

export default BillingComponent;