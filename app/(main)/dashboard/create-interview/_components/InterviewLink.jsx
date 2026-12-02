import { useUser } from '@/app/provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Calendar, Clock, Copy, List, Mail, Plus, Slack, MessageCircle, Check, ExternalLink, Share2 } from 'lucide-react';
import Link from 'next/link';
import React from 'react'
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { joinInterviewSession } from '@/services/interviewSession';

const InterviewLink = ({ interview_id, formData }) => {
    console.log("Your Interview Id", interview_id);
	console.log("Form Data:",formData)

    const url = process.env.NEXT_PUBLIC_HOST_URL + '/' + interview_id;
    const router = useRouter();
    const { user } = useUser();

    const onCopyLink = async () => {
        await navigator.clipboard.writeText(url);
        toast.success('Link copied to clipboard!');
    }
    const handleJoinInterview = async () => {
        try {
            if (!interview_id) {
                toast.error('Interview id is missing.');
                return;
            }

            if (!user) {
                toast.error('Please sign in before starting the interview.');
                return;
            }

            await joinInterviewSession({
                interviewId: interview_id,
                userName: user?.name || user?.full_name || user?.email,
                userEmail: user?.email,
                router,
            });

            toast.success('Starting interview...');
        } catch (error) {
            console.error('Error starting interview from InterviewLink:', error);
            toast.error('Failed to start interview. Please try again.');
        }
    };

    return (
        <div className='flex flex-col items-center w-full justify-center mt-10 space-y-8 max-w-4xl mx-auto px-4'>
            {/* Success Icon & Header */}
            <div className='flex flex-col items-center text-center'>
                <div className='relative mb-6'>
                    <div className='absolute -inset-4 bg-green-100 dark:bg-green-900/20 rounded-full blur-xl opacity-50'></div>
                    <div className='relative bg-green-100 dark:bg-green-900/30 p-6 rounded-full border-4 border-green-200 dark:border-green-700'>
                        <Check className='w-16 h-16 text-green-600 dark:text-green-400' />
                    </div>
                </div>
                <h2 className='font-bold text-3xl mb-3 text-foreground'>
                    Your AI Interview is Ready!
                </h2>
                <p className='text-muted-foreground max-w-lg text-lg leading-relaxed'>
                    Share this link with your candidate to start the interview process. The link will remain active for 30 days.
                </p>
            </div>

            {/* Interview Link Card */}
            <div className='w-full p-8 rounded-2xl bg-card shadow-xl border border-border transition-all duration-200'>
                <div className='flex justify-between items-center mb-6 flex-wrap gap-3'>
                    <h3 className='font-bold text-xl flex items-center gap-3 text-card-foreground'>
                        <div className='w-10 h-10 bg-primary/15 rounded-xl flex items-center justify-center'>
                            <Copy className='h-5 w-5 text-primary' />
                        </div>
                        Interview Link
                    </h3>
                    <div className='flex items-center gap-2 px-4 py-2 text-sm font-semibold text-emerald-400 bg-emerald-500/15 rounded-xl border border-emerald-500/30'>
                        <div className='w-2 h-2 bg-emerald-500 rounded-full animate-pulse'></div>
                        Valid for 30 Days
                    </div>
                </div>

                <div className='space-y-4'>
                    <div className='p-4 bg-input rounded-xl border border-input-border'>
                        <Input
                            defaultValue={url}
                            disabled={true}
                            className='w-full bg-transparent border-none text-sm font-mono text-foreground focus:outline-none cursor-text'
                        />
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                        <Button
                            onClick={() => handleJoinInterview()}
                            className='btn-primary flex items-center gap-3 py-3 px-6 transition-all duration-200 hover:scale-105 hover:shadow-lg group rounded-xl'
                        >
                            <ExternalLink className='h-5 w-5 group-hover:scale-110 transition-transform' />
                            Join Interview
                        </Button>
                        <Button
                            onClick={() => onCopyLink()}
                            variant='secondary'
                            className='btn-secondary flex items-center gap-3 py-3 px-6 transition-all duration-200 hover:scale-105 hover:shadow-lg group rounded-xl'
                        >
                            <Copy className='h-5 w-5 group-hover:scale-110 transition-transform' />
                            Copy Link
                        </Button>
                    </div>
                </div>

                <hr className='my-6 border-border' />

                {/* Interview Details */}
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
                    <div className='flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-700/50'>
                        <div className='w-8 h-8 bg-blue-100 dark:bg-blue-800/50 rounded-lg flex items-center justify-center'>
                            <Clock className='h-4 w-4 text-blue-600 dark:text-blue-400' />
                        </div>
                        <div>
                            <p className='text-xs text-blue-700 dark:text-blue-300 font-medium'>Duration</p>
                            <p className='text-sm font-bold text-blue-800 dark:text-blue-200'>{formData?.duration || '30 min'}</p>
                        </div>
                    </div>

                    <div className='flex items-center gap-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-200 dark:border-purple-700/50'>
                        <div className='w-8 h-8 bg-purple-100 dark:bg-purple-800/50 rounded-lg flex items-center justify-center'>
                            <List className='h-4 w-4 text-purple-600 dark:text-purple-400' />
                        </div>
                        <div>
                            <p className='text-xs text-purple-700 dark:text-purple-300 font-medium'>Questions</p>
                            <p className='text-sm font-bold text-purple-800 dark:text-purple-200'>10 Questions</p>
                        </div>
                    </div>

                    <div className='flex items-center gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-700/50'>
                        <div className='w-8 h-8 bg-emerald-100 dark:bg-emerald-800/50 rounded-lg flex items-center justify-center'>
                            <Calendar className='h-4 w-4 text-emerald-600 dark:text-emerald-400' />
                        </div>
                        <div>
                            <p className='text-xs text-emerald-700 dark:text-emerald-300 font-medium'>Type</p>
                            <p className='text-sm font-bold text-emerald-800 dark:text-emerald-200'>AI Powered</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Share Options */}
            <div className='w-full p-8 rounded-2xl bg-card shadow-xl border border-border'>
                <h3 className='font-bold text-xl mb-6 flex items-center gap-3 text-card-foreground'>
                    <div className='w-10 h-10 bg-primary/15 rounded-xl flex items-center justify-center'>
                        <Share2 className='h-5 w-5 text-primary' />
                    </div>
                    Share Interview Link
                </h3>
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
                    <Button
                        variant='outline'
                        className='flex items-center justify-center gap-3 py-6 rounded-xl'
                    >
                        <Mail className='h-5 w-5 text-primary' />
                        <span className='font-medium'>Email</span>
                    </Button>
                    <Button
                        variant='outline'
                        className='flex items-center justify-center gap-3 py-6 rounded-xl'
                    >
                        <Slack className='h-5 w-5 text-primary' />
                        <span className='font-medium'>Slack</span>
                    </Button>
                    <Button
                        variant='outline'
                        className='flex items-center justify-center gap-3 py-6 rounded-xl'
                    >
                        <MessageCircle className='h-5 w-5 text-primary' />
                        <span className='font-medium'>WhatsApp</span>
                    </Button>
                </div>
            </div>

            {/* Action Buttons */}
            <div className='flex w-full gap-6 flex-wrap justify-between items-center'>
                <Link href='/dashboard'>
                    <Button
                        variant='outline'
                        className='flex items-center gap-3 py-3 px-6 transition-all duration-200 hover:scale-105 rounded-xl'
                    >
                        <ArrowLeft className='h-5 w-5' />
                        Back to Dashboard
                    </Button>
                </Link>
                <Link href='/dashboard/create-interview'>
                    <Button
                        className='btn-primary flex items-center gap-3 py-3 px-6 transition-all duration-200 hover:scale-105 hover:shadow-lg group rounded-xl'
                    >
                        <Plus className='h-5 w-5 group-hover:rotate-90 transition-transform duration-200' />
                        Create New Interview
                    </Button>
                </Link>
            </div>
        </div>
    )
}

export default InterviewLink