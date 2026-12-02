"use client";

const InterviewParticipantCard = ({ name, isActive, statusText = 'Speaking...', idleText = 'Listening', children }) => {
    return (
        <div className='bg-card flex items-center justify-center rounded-xl h-65 shadow-lg border border-border'>
            <div className='p-6 flex items-center flex-col gap-4'>
                {children}

                <div className='flex-1 min-w-0 items-center justify-center flex flex-col'>
                    <h3 className='text-lg font-semibold text-card-foreground truncate'>
                        {name}
                    </h3>
                    <div className='flex items-center gap-2 mt-1'>
                        <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-emerald-500 animate-pulse' : 'bg-muted-foreground'}`} />
                        <span className='text-xs text-muted-foreground'>
                            {isActive ? statusText : idleText}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InterviewParticipantCard;