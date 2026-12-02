"use client"

import { useUser } from '@/app/provider'
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Edit, User } from 'lucide-react';
import React, { useState, useEffect } from 'react'

const WelcomeContainer = () => {
    const { user, loading } = useUser();
    const router = useRouter();
    const [cachedName, setCachedName] = useState(null);

    useEffect(() => {
        router.prefetch("/settings");
        if (typeof window !== 'undefined') {
            const storedName = localStorage.getItem('userName');
            if (storedName) {
                setCachedName(storedName);
            }
        }
    }, [router]);

    const displayName = user?.name || cachedName;

    const getCurrentGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 17) return 'Good Afternoon';
        return 'Good Evening';
    };

    const getCurrentDate = () => {
        return new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const handleProfileClick = () => {
        router.push('/settings');
    };

    return (
        <div className='bg-card p-4 sm:p-8 rounded-2xl shadow-lg border border-border backdrop-blur-sm transition-all duration-300 hover:shadow-xl'>

            {/* Mobile: Profile & Theme at top, Desktop: Normal layout */}
            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 sm:gap-0'>

                {/* Mobile: Profile and Theme Toggle Row */}
                <div className='flex sm:hidden justify-between items-center mb-4'>
                    {/* Profile Picture or Default Icon with Edit */}
                    <div className='relative group cursor-pointer' onClick={handleProfileClick}>
                        <div className='absolute -inset-0.5 bg-primary/40 rounded-full blur opacity-30 group-hover:opacity-50 transition duration-300'></div>

                        {loading && !user?.picture ? (
                            <div className='relative w-12 h-12 bg-muted rounded-full animate-pulse border-2 border-card shadow-lg' />
                        ) : user?.picture ? (
                            <Image
                                src={user.picture}
                                alt="User Avatar"
                                width={48}
                                height={48}
                                className='relative rounded-full border-3 border-card shadow-lg hover:scale-105 transition-transform duration-200'
                            />
                        ) : (
                            <div className='relative w-12 h-12 bg-secondary rounded-full flex items-center justify-center border-3 border-card shadow-lg hover:scale-105 transition-transform duration-200'>
                                <User className='w-6 h-6 text-secondary-foreground' />
                            </div>
                        )}

                        {/* Online Status Indicator */}
                        <div className='absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-card rounded-full shadow-sm'>
                            <div className='w-full h-full bg-emerald-400 rounded-full animate-pulse'></div>
                        </div>

                        {/* Edit Icon on Hover */}
                        {!loading && (
                            <div className='absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200'>
                                <Edit className='w-3 h-3 text-white' />
                            </div>
                        )}
                    </div>
                </div>

                {/* Greeting Section - Full width on mobile, flex-1 on desktop */}
                <div className='flex-1'>
                    <div className='flex items-center gap-3 mb-2'>
                        <div className='w-1 h-6 sm:h-8 bg-primary rounded-full'></div>
                        <div>
                            <h1 className='text-xl sm:text-2xl font-bold text-card-foreground flex items-center flex-wrap gap-1.5'>
                                <span>{getCurrentGreeting()}</span>
                                {displayName ? (
                                    <span>, {displayName}</span>
                                ) : loading ? (
                                    <span className='inline-block h-6 w-32 sm:h-7 sm:w-40 bg-muted rounded-md animate-pulse align-middle ml-1'></span>
                                ) : null}
                            </h1>
                            <p className='text-xs text-muted-foreground font-medium mt-1'>
                                {getCurrentDate()}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Desktop Profile & Theme Toggle */}
                <div className='hidden sm:flex items-center gap-4'>
                    {/* Profile Picture or Default Icon with Edit */}
                    <div className='relative group cursor-pointer' onClick={handleProfileClick}>
                        <div className='absolute -inset-0.5 bg-primary/40 rounded-full blur opacity-30 group-hover:opacity-50 transition duration-300'></div>

                        {loading && !user?.picture ? (
                            <div className='relative w-14 h-14 bg-muted rounded-full animate-pulse border-3 border-card shadow-lg' />
                        ) : user?.picture ? (
                            <Image
                                src={user.picture}
                                alt="User Avatar"
                                width={56}
                                height={56}
                                className='relative rounded-full border-3 border-card shadow-lg hover:scale-105 transition-transform duration-200'
                            />
                        ) : (
                            <div className='relative w-14 h-14 bg-secondary rounded-full flex items-center justify-center border-3 border-card shadow-lg hover:scale-105 transition-transform duration-200'>
                                <User className='w-7 h-7 text-secondary-foreground' />
                            </div>
                        )}

                        {/* Online Status Indicator */}
                        <div className='absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 border-3 border-card rounded-full shadow-sm'>
                            <div className='w-full h-full bg-emerald-400 rounded-full animate-pulse'></div>
                        </div>

                        {/* Edit Icon on Hover */}
                        {!loading && (
                            <div className='absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200'>
                                <Edit className='w-4 h-4 text-white' />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default WelcomeContainer