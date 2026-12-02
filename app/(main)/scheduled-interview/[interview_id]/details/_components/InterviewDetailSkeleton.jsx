import React from 'react';

export const InterviewContainerSkeleton = () => {
    return (
        <div className="p-6 bg-card rounded-xl shadow-lg border border-border space-y-6 mt-5 animate-pulse">
            {/* Header Skeleton */}
            <div className="space-y-3">
                <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-secondary rounded" />
                    <div className="h-7 w-48 bg-secondary rounded-md" />
                </div>
                <div className="w-full h-1 bg-muted rounded-full" />
            </div>

            {/* Stats Cards Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="p-4 rounded-lg border border-border bg-secondary/50 flex items-center gap-3">
                        <div className="w-9 h-9 bg-secondary rounded-lg" />
                        <div className="space-y-1.5 flex-1">
                            <div className="h-3 w-16 bg-muted rounded" />
                            <div className="h-4 w-24 bg-secondary rounded" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Job Description Skeleton */}
            <div className="p-5 rounded-lg border border-border bg-secondary/50 space-y-3">
                <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-secondary rounded" />
                    <div className="h-5 w-32 bg-secondary rounded" />
                </div>
                <div className="space-y-2 pl-4 border-l-4 border-border">
                    <div className="h-4 w-full bg-muted rounded" />
                    <div className="h-4 w-3/4 bg-muted rounded" />
                </div>
            </div>

            {/* Questions Section Skeleton */}
            <div className="p-5 rounded-lg border border-border bg-secondary/50 space-y-4">
                <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-secondary rounded" />
                    <div className="h-5 w-40 bg-secondary rounded" />
                    <div className="h-5 w-20 bg-muted rounded-full ml-auto" />
                </div>

                <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="p-4 rounded-lg bg-input border border-border flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-secondary flex-shrink-0" />
                            <div className="h-4 w-5/6 bg-muted rounded" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export const CandidateListSkeleton = () => {
    return (
        <div className="mt-8 space-y-6 animate-pulse">
            {/* Header */}
            <div className="flex items-center gap-3 p-4 bg-secondary rounded-lg border border-border">
                <div className="w-9 h-9 bg-muted rounded-lg" />
                <div className="h-6 w-36 bg-muted rounded" />
            </div>

            {/* Candidate Cards Skeleton */}
            <div className="space-y-4">
                {[1, 2].map((i) => (
                    <div key={i} className="p-6 bg-card rounded-xl border border-border shadow-sm flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-secondary rounded-full" />
                            <div className="space-y-2">
                                <div className="h-5 w-32 bg-secondary rounded" />
                                <div className="h-3 w-40 bg-muted rounded" />
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="h-9 w-24 bg-muted rounded-lg" />
                            <div className="h-9 w-28 bg-secondary rounded-lg" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const InterviewDetailSkeleton = () => {
    return (
        <div className="space-y-6">
            <InterviewContainerSkeleton />
            <CandidateListSkeleton />
        </div>
    );
};

export default InterviewDetailSkeleton;
