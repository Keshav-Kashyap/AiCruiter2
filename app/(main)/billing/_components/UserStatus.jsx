"use client"
import { useUser } from '@/app/provider'
import { Progress } from '@/components/ui/progress'
import { Loader2Icon, Rocket, Calendar, Zap } from 'lucide-react'
import React, { useEffect, useState } from 'react'

const UserStatus = () => {
    const [loading, setLoading] = useState(true);
    const userObj = useUser();

    useEffect(() => {
        if (userObj) {
            setLoading(false);
        }
    }, [userObj])

    const user = userObj?.user;
    console.log("user credits", user?.credits);
    const creditsUsed = 3 - (user?.credits || 0);
    const progressValue = (creditsUsed / 100) * 100;



    return (
        <>
            {loading && (
                <div className="flex items-center justify-center py-12">
                    <div className="bg-card/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-border">
                        <div className="flex items-center space-x-3">
                            <Loader2Icon className='animate-spin w-6 h-6 text-blue-500' />
                            <span className="text-muted-foreground font-medium">Loading your status...</span>
                        </div>
                    </div>
                </div>
            )}

            {!loading && (
                <div className="bg-card backdrop-blur-sm rounded-2xl shadow-lg p-8 mb-12 border border-border border-l-4 border-l-primary">
                    {/* Header with gradient background */}
                    <div className="flex items-center justify-between flex-wrap gap-6 mb-8">
                        <div className="flex items-center space-x-6">
                            {/* Credits Display */}
                            <div className="relative">
                                <div className="absolute -inset-2 bg-primary/20 rounded-2xl blur-lg"></div>
                                <div className="relative bg-primary/15 p-4 rounded-2xl border border-primary/25">
                                    <Rocket className="w-10 h-10 text-primary mb-2" />
                                </div>
                            </div>

                            <div>
                                <div className="text-4xl font-bold text-primary">
                                    {user?.credits || 0}
                                </div>
                                <div className="text-sm text-muted-foreground font-medium">Credits Remaining</div>
                                <div className="text-xs text-primary mt-1">
                                    {creditsUsed} credits used
                                </div>
                            </div>
                        </div>

                        {/* Expiry Date */}
                        <div className="flex items-center space-x-3 bg-secondary/60 backdrop-blur-sm rounded-xl px-4 py-3 border border-border">
                            <Calendar className="w-5 h-5 text-muted-foreground" />
                            <div className="text-center">
                                <div className="text-sm font-semibold text-card-foreground">
                                    Free Plan
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    30/01/3000
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Credits Progress Bar */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <Zap className="w-4 h-4 text-primary" />
                                <span className="text-sm font-medium text-muted-foreground">Credits Usage</span>
                            </div>
                            <span className="text-sm font-semibold text-card-foreground">
                                {creditsUsed}/3 used
                            </span>
                        </div>

                        {/* Enhanced Progress Bar Container */}
                        <div className="relative">
                            <div className="absolute -inset-1 bg-primary/15 rounded-lg blur"></div>
                            <div className="relative bg-secondary/70 backdrop-blur-sm rounded-lg p-2 border border-border">
                                <Progress
                                    value={progressValue}
                                    className="h-3 bg-muted"
                                />
                            </div>
                        </div>

                        {/* Status indicators */}
                        <div className="flex items-center justify-between text-xs">
                            <span className={`px-2 py-1 rounded-full font-medium ${progressValue < 50
                                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                : progressValue < 80
                                    ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                    : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                }`}>
                                {progressValue < 50 ? 'Plenty of credits' : progressValue < 80 ? 'Moderate usage' : 'Consider upgrading'}
                            </span>
                            <span className="text-muted-foreground">
                                {user?.credits || 0} credits left
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default UserStatus