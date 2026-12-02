"use client"
import { useUser } from '@/app/provider'
import { Button } from '@/components/ui/button'
import { Video, Plus, Clock, TrendingUp, ChevronRight, FileText, Calendar, Eye, ArrowRight } from 'lucide-react'
import React from 'react'
import InterviewCard from './InterviewCard'
import { useRouter } from 'next/navigation'
import Link from "next/link";
import { useInterview } from './useInterview'
import InterviewListSkeleton, { StatsSkeleton } from './InterviewListSkeleton'
import EmptyInterviewsState from './EmptyInterviewsState'

const LatestInterviewsList = () => {
    const router = useRouter();
    const { user, loading: userLoading } = useUser();
    const { interviewList = [], loading } = useInterview(user, userLoading, 6);

    const getRecentStats = () => {
        const today = new Date();
        const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

        const recentCount = interviewList.filter(interview => {
            const created = new Date(interview.created_at);
            return created >= lastWeek;
        }).length;

        return { recentCount, totalShown: interviewList.length };
    }

    const { recentCount, totalShown } = getRecentStats();

    return (
        <div className='my-8 space-y-6'>
            {/* Header Section */}
            <div className="flex items-center justify-between p-6 bg-card rounded-xl border border-border">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/15 rounded-lg">
                        <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-card-foreground">
                            Recent Interviews
                        </h2>
                        <p className="text-muted-foreground">
                            Your latest Created interviews
                        </p>
                    </div>
                </div>

                {!loading && interviewList.length > 0 && (
                    <Link href="/all-interview">
                        <Button variant="outline" className="group">
                            View All
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                )}
            </div>

            {/* Quick Stats */}
            {loading ? (
                <StatsSkeleton />
            ) : interviewList.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-card rounded-lg border border-border shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary/15 rounded-lg">
                                <FileText className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-muted-foreground">Recent Interviews</p>
                                <p className="text-2xl font-bold text-card-foreground">{totalShown}</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-card rounded-lg border border-border shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-emerald-500/15 rounded-lg">
                                <TrendingUp className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-muted-foreground">This Week</p>
                                <p className="text-2xl font-bold text-card-foreground">{recentCount}</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-card rounded-lg border border-border shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary/15 rounded-lg">
                                <Calendar className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-muted-foreground">Active Status</p>
                                <p className="text-sm font-bold text-emerald-400">All Active</p>
                            </div>
                        </div>
                    </div>
                </div>
            ) : null}

            {/* Content Section */}
            <div className="space-y-4">
                {loading ? (
                    <InterviewListSkeleton limit={6} />
                ) : (
                    <>
                        {interviewList.length === 0 ? (
                            <EmptyInterviewsState />
                        ) : (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                                        <FileText className="w-5 h-5" />
                                        Latest Interviews
                                    </h3>
                                    {interviewList.length === 6 && (
                                        <Link href="/dashboard/interviews">
                                            <Button variant="ghost" size="sm" className="text-link hover:text-link-hover">
                                                See All Interviews
                                                <ChevronRight className="w-4 h-4 ml-1" />
                                            </Button>
                                        </Link>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                    {interviewList.map((interview, index) => (
                                        <div
                                            key={index}
                                            className="group hover:scale-[1.02] transition-all duration-200 hover:shadow-lg"
                                        >
                                            <InterviewCard interview={interview} />
                                        </div>
                                    ))}
                                </div>

                                {/* Load More Section */}
                                {interviewList.length === 6 && (
                                    <div className="flex justify-center pt-6">
                                        <Link href="/all-interview">
                                            <Button
                                                variant="outline"
                                                className="px-8 py-3 font-medium"
                                            >
                                                <Eye className="w-4 h-4 mr-2" />
                                                View All {totalShown}+ Interviews
                                                <ArrowRight className="w-4 h-4 ml-2" />
                                            </Button>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}

export default LatestInterviewsList