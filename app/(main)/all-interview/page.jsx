"use client"
import { useUser } from '@/app/provider'
import { Button } from '@/components/ui/button'
import { Video, Plus, Loader2, RefreshCw, Archive, Calendar, Search, Grid, List, Clock, FileText } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import InterviewCard from '../dashboard/_components/InterviewCard'
import InterviewListSkeleton from '../dashboard/_components/InterviewListSkeleton'
import EmptyInterviewsState from '../dashboard/_components/EmptyInterviewsState'
import { useInterview } from '../dashboard/_components/useInterview'
import Link from 'next/link'

const AllInterview = () => {
    const { user, loading: userLoading } = useUser();
    const [limit, setLimit] = useState(10);
    const [searchTerm, setSearchTerm] = useState('');
    const [viewMode, setViewMode] = useState('grid');
    const [filteredList, setFilteredList] = useState([]);

    const { interviewList = [], loading, isFetching, refetch } = useInterview(user, userLoading, limit);

    useEffect(() => {
        if (searchTerm) {
            const filtered = interviewList.filter(interview =>
                interview.jobPosition?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                interview.jobDescription?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                interview.CompanyName?.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredList(filtered);
        } else {
            setFilteredList(interviewList);
        }
    }, [searchTerm, interviewList]);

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
        const total = interviewList.length;
        const thisMonth = interviewList.filter(interview => {
            const created = new Date(interview.created_at);
            const now = new Date();
            return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear();
        }).length;

        return { total, thisMonth };
    };

    const { total, thisMonth } = getStats();

    return (
        <div className='my-8 space-y-6'>
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 p-6 bg-card rounded-xl border border-border">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/15 rounded-lg">
                        <Archive className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-card-foreground">
                            Interview Archive
                        </h1>
                        <p className="text-muted-foreground">
                            Browse and manage all your created interviews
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

            {/* Stats and Controls */}
            {!loading && interviewList.length > 0 && (
                <div className="space-y-4">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 bg-card rounded-lg border border-border shadow-sm">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary/15 rounded-lg">
                                    <FileText className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-muted-foreground">Total Interviews</p>
                                    <p className="text-2xl font-bold text-card-foreground">{total}</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-card rounded-lg border border-border shadow-sm">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-emerald-500/15 rounded-lg">
                                    <Calendar className="w-5 h-5 text-emerald-400" />
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-muted-foreground">This Month</p>
                                    <p className="text-2xl font-bold text-card-foreground">{thisMonth}</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-card rounded-lg border border-border shadow-sm">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary/15 rounded-lg">
                                    <Clock className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-muted-foreground">Search Results</p>
                                    <p className="text-2xl font-bold text-card-foreground">{filteredList.length}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Search and View Controls */}
                    <div className="flex flex-col sm:flex-row gap-4 p-4 bg-card rounded-lg border border-border">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search interviews by job position or description..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-input-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <Button
                                variant={viewMode === 'grid' ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => setViewMode('grid')}
                            >
                                <Grid className="w-4 h-4" />
                            </Button>
                            <Button
                                variant={viewMode === 'list' ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => setViewMode('list')}
                            >
                                <List className="w-4 h-4" />
                            </Button>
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
                        {interviewList.length === 0 ? (
                            <EmptyInterviewsState />
                        ) : filteredList.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-12 bg-card rounded-xl border border-border">
                                <Search className="w-12 h-12 text-muted-foreground mb-4" />
                                <h3 className="text-lg font-semibold text-card-foreground mb-2">
                                    No Results Found
                                </h3>
                                <p className="text-muted-foreground text-center">
                                    No interviews match your search criteria. Try different keywords.
                                </p>
                                <Button
                                    variant="outline"
                                    onClick={() => setSearchTerm('')}
                                    className="mt-4"
                                >
                                    Clear Search
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                                        <Archive className="w-5 h-5" />
                                        {searchTerm ? `Search Results (${filteredList.length})` : `All Interviews (${interviewList.length})`}
                                    </h2>
                                </div>

                                <div className={`grid gap-6 ${viewMode === 'grid'
                                    ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
                                    : 'grid-cols-1'
                                    }`}>
                                    {filteredList.map((interview, index) => (
                                        <div key={index} className="group hover:scale-[1.02] transition-transform duration-200">
                                            <InterviewCard interview={interview} />
                                        </div>
                                    ))}
                                </div>

                                {/* Incremental Scroll Loading Spinner indicator */}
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
};

export default AllInterview;