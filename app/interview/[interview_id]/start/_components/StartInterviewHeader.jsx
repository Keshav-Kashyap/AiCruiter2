"use client";

import { Code2, Clock, Briefcase, Globe, Hourglass, Sparkles } from 'lucide-react';
import { formatTimer } from './interviewSessionHelpers';

const StartInterviewHeader = ({
    timer,
    remainingSeconds = 0,
    durationMinutes = 5,
    isCallActive = false,
    jobPosition,
    language,
    showCodeEditor,
    onToggleCodeEditor,
    onExtendDuration,
    onPreviewLoader
}) => {
    const isWarning = isCallActive && remainingSeconds <= 60 && remainingSeconds > 0;
    const isTimeUp = isCallActive && remainingSeconds <= 0;

    return (
        <div className='bg-card shadow-sm border-b border-border transition-colors duration-200'>
            <div className='px-4 sm:px-6 py-3'>
                <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-3'>

                    {/* Left: Title & Info Badges */}
                    <div className='flex flex-wrap items-center gap-3'>
                        <div>
                            <h1 className='text-lg lg:text-xl font-bold text-card-foreground flex items-center gap-2'>
                                <Sparkles className='w-5 h-5 text-primary' />
                                AI Interview Session
                            </h1>
                        </div>

                        <div className='h-5 w-[1px] bg-border hidden sm:block mx-1' />

                        {/* Badges for Job Role, Language, and Duration */}
                        <div className='flex flex-wrap items-center gap-2'>
                            {/* Job Role Badge */}
                            <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30 shadow-xs'>
                                <Briefcase className='w-3.5 h-3.5 text-primary' />
                                {jobPosition || 'Software Engineer'}
                            </span>

                            {/* Language Badge */}
                            <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shadow-xs'>
                                <Globe className='w-3.5 h-3.5 text-emerald-400' />
                                {language || 'English'}
                            </span>


                        </div>
                    </div>

                    {/* Right: Timer Watch & Code Editor Toggle */}
                    <div className='flex items-center gap-3 w-full md:w-auto justify-between md:justify-end'>
                        {/* Live Timer Watch Badge - Enabled & Visible from the Start */}
                        <div className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border transition-all ${isTimeUp
                                ? 'bg-red-600 text-white border-red-700 animate-pulse shadow-red-500/30 shadow-md'
                                : isWarning
                                    ? 'bg-amber-500 text-white border-amber-600 animate-pulse shadow-amber-500/30 shadow-md'
                                    : isCallActive
                                        ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30 shadow-xs'
                                        : 'bg-primary/15 text-primary border-primary/30 shadow-xs'
                            }`}>
                            <Clock className={`h-4 w-4 ${isCallActive && !isTimeUp && !isWarning ? 'text-emerald-400' : ''}`} />
                            <span>
                                {isTimeUp ? 'Time Up!' : `${formatTimer(remainingSeconds)} left`}
                            </span>
                        </div>

                        {/* Code Editor Toggle Button */}
                        <button
                            onClick={onToggleCodeEditor}
                            className='btn-primary flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium shadow-sm'
                        >
                            <Code2 className='w-4 h-4' />
                            {showCodeEditor ? 'Hide' : 'Show'} Code Editor
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default StartInterviewHeader;