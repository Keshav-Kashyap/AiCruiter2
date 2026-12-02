"use client"
import { useUser } from '@/app/provider'
import { Button } from '@/components/ui/button'
import { Video, Calendar, Users, Plus, Loader2, RefreshCw, FileText, Clock } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import InterviewCard from '../dashboard/_components/InterviewCard'
import InterviewListSkeleton from '../dashboard/_components/InterviewListSkeleton'
import EmptyInterviewsState from '../dashboard/_components/EmptyInterviewsState'
import { useInterview } from '../dashboard/_components/useInterview'
import Link from 'next/link'

function ScheduledInterview() {
    const { user, loading: userLoading } = useUser();
    const [limit, setLimit] = useState(10);

    const { interviewList = [], loading, isFetching, refetch } = useInterview(user, userLoading, limit);

    // Infinite Scroll handler - Load 10 more on scroll near bottom
    useEffect(() => {
        const handleScroll = () => {
            if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 300) {
                if (!isFetching && interviewList.length >= limit) {
                    setLimit(prev => prev + 10);
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isFetching, interviewList.length, limit]);

    const handleRefresh = async () => {
        await refetch();
    };

    const getStats = () => {
        const totalInterviews = interviewList?.length || 0;
        const interviewsWithFeedback = interviewList?.filter(interview =>
            interview['interview-feedback'] && interview['interview-feedback'].length > 0
        ).length || 0;

        return { totalInterviews, interviewsWithFeedback };
    };

    const { totalInterviews, interviewsWithFeedback } = getStats();

    return (
        <div className=" space-y-6">
            {/* Header Section */}
            <div className="flex items-center justify-between p-6 bg-card rounded-xl border border-border">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/15 rounded-lg">
                        <Calendar className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-card-foreground">
                            Interview Dashboard
                        </h1>
                        <p className="text-muted-foreground">
                            Manage and monitor your scheduled interviews
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <Button
                        variant="outline"
                        onClick={handleRefresh}
                        disabled={isFetching}
                    >
                        <RefreshCw className={`w-4 h-4 mr-2 ${isFetching ? 'animate-spin' : ''}`} />
                        {isFetching ? 'Refreshing...' : 'Refresh'}
                    </Button>
                </div>
            </div>

            {/* Stats Cards */}
            {!loading && interviewList?.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-card rounded-lg border border-border shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary/15 rounded-lg">
                                <FileText className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-muted-foreground">Total Interviews</p>
                                <p className="text-2xl font-bold text-card-foreground">{totalInterviews}</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-card rounded-lg border border-border shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-emerald-500/15 rounded-lg">
                                <Users className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-muted-foreground">With Feedback</p>
                                <p className="text-2xl font-bold text-card-foreground">{interviewsWithFeedback}</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-card rounded-lg border border-border shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-500/15 rounded-lg">
                                <Clock className="w-5 h-5 text-orange-400" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-muted-foreground">Completion Rate</p>
                                <p className="text-2xl font-bold text-card-foreground">
                                    {totalInterviews > 0 ? Math.round((interviewsWithFeedback / totalInterviews) * 100) : 0}%
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Content Section */}
            <div className="space-y-4">
                {loading ? (
                    <InterviewListSkeleton limit={6} />
                ) : (
                    <>
                        {interviewList?.length === 0 ? (
                            <EmptyInterviewsState />
                        ) : (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                                        <FileText className="w-5 h-5" />
                                        Your Interviews ({interviewList.length})
                                    </h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                    {interviewList.map((interview, index) => (
                                        <div key={index} className="group hover:scale-[1.02] transition-transform duration-200">
                                            <InterviewCard
                                                interview={interview}
                                                viewDetail={true}
                                            />
                                        </div>
                                    ))}
                                </div>

                                {/* Incremental Scroll Loading Indicator */}
                                {isFetching && interviewList.length > 0 && (
                                    <div className="flex justify-center items-center py-6 gap-2 text-sm text-muted-foreground">
                                        <Loader2 className="w-5 h-5 animate-spin text-primary" />
                                        <span>Loading more interviews...</span>
                                    </div>
                                )}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default ScheduledInterview;