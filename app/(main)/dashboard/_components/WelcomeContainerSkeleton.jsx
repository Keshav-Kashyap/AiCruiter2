import React from 'react';

export const UsernameSkeleton = () => (
    <span className='inline-block h-6 w-32 sm:h-7 sm:w-40 bg-secondary rounded-md animate-pulse align-middle ml-1' />
);

export const AvatarSkeleton = ({ size = 'desktop' }) => (
    <div
        className={`relative ${
            size === 'mobile' ? 'w-12 h-12 border-2' : 'w-14 h-14 border-3'
        } bg-secondary rounded-full animate-pulse border-card shadow-lg`}
    />
);

const WelcomeContainerSkeleton = () => {
    return (
        <div className='bg-card p-4 sm:p-8 rounded-2xl shadow-lg border border-border backdrop-blur-sm'>
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-3'>
                    <div className='w-1 h-8 bg-primary rounded-full' />
                    <UsernameSkeleton />
                </div>
                <AvatarSkeleton />
            </div>
        </div>
    );
};

export default WelcomeContainerSkeleton;
