import React from 'react';

export const InterviewCardSkeleton = () => {
    return (
        <div className='p-6 bg-card border border-border rounded-2xl animate-pulse space-y-4 shadow-sm'>
            <div className='flex items-center justify-between mb-4'>
                <div className='w-14 h-14 bg-secondary rounded-full' />
                <div className='h-8 w-28 bg-muted rounded-xl' />
            </div>
            <div className='space-y-3'>
                <div className='flex justify-between items-center gap-2'>
                    <div className='h-6 w-36 bg-secondary rounded-md' />
                    <div className='h-7 w-20 bg-muted rounded-xl' />
                </div>
                <div className='flex items-center gap-4'>
                    <div className='h-4 w-16 bg-muted rounded' />
                    <div className='h-4 w-20 bg-muted rounded' />
                </div>
            </div>
            <div className='bg-muted/60 rounded-xl p-4 border border-border'>
                <div className='grid grid-cols-2 gap-4'>
                    <div className='flex flex-col items-center space-y-1.5'>
                        <div className='h-5 w-8 bg-secondary rounded' />
                        <div className='h-3 w-12 bg-muted rounded' />
                    </div>
                    <div className='flex flex-col items-center space-y-1.5'>
                        <div className='h-5 w-10 bg-secondary rounded' />
                        <div className='h-3 w-12 bg-muted rounded' />
                    </div>
                </div>
            </div>
            <div className='flex gap-3 pt-2'>
                <div className='h-11 flex-1 bg-secondary rounded-xl' />
                <div className='h-11 flex-1 bg-muted rounded-xl' />
                <div className='h-11 w-11 bg-muted rounded-xl' />
            </div>
        </div>
    );
};

export const StatsSkeleton = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[1, 2, 3].map((i) => (
            <div key={i} className="p-4 bg-card rounded-lg border border-border shadow-sm animate-pulse flex items-center gap-3">
                <div className="w-9 h-9 bg-secondary rounded-lg" />
                <div className="space-y-2">
                    <div className="h-3 w-24 bg-muted rounded" />
                    <div className="h-6 w-12 bg-secondary rounded" />
                </div>
            </div>
        ))}
    </div>
);

const InterviewListSkeleton = ({ limit = 6, showStats = false }) => {
    return (
        <div className="space-y-4">
            {showStats && <StatsSkeleton />}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: limit }).map((_, index) => (
                    <InterviewCardSkeleton key={index} />
                ))}
            </div>
        </div>
    );
};

export default InterviewListSkeleton;
