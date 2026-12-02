import { Loader2, Loader2Icon, Brain, CheckCircle, Sparkles, AlertTriangle, RefreshCw, LayoutDashboard } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner';
import axios from "axios";
import { Button } from '@/components/ui/button';
import QuestionListContainer from './QuestionListContainer';
import { supabase } from '@/services/supaBaseClient';
import { useUser } from '@/app/provider';
import { v4 as uuidv4 } from 'uuid';
import { useRouter } from 'next/navigation';

const QuestionList = ({ formData, onCreateLink }) => {
    console.log("FORMDATA in QuestionList:", formData);

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [questionList, setQuestionList] = useState([]);
    const [saveLoading, setSaveLoading] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [retryAttempt, setRetryAttempt] = useState(0);
    const { user } = useUser();

    useEffect(() => {
        if (formData && Object.keys(formData).length > 0) {
            GenerateQuestionList();
        }
    }, [formData])

    const GenerateQuestionList = async () => {
        setLoading(true);
        setHasError(false);
        setQuestionList([]);
        
        const MAX_RETRIES = 2; // total 3 attempts (attempt 0, 1, 2)
        
        for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
            setRetryAttempt(attempt + 1);
            try {
                if (attempt > 0) {
                    toast.info(`Retrying AI question generation... (Attempt ${attempt + 1}/${MAX_RETRIES + 1})`);
                    await new Promise(resolve => setTimeout(resolve, 2000));
                }

                const result = await axios.post('/api/ai-model', {
                    ...formData
                });

                if (result.status !== 200 || !result.data) {
                    throw new Error(result.data?.error || "Failed to fetch AI response");
                }

                const rawContent = result.data.content;
                if (!rawContent) {
                    throw new Error(result.data?.error || "AI returned an empty response.");
                }

                let content = rawContent.replace(/```json|```/g, '').trim();

                const jsonStart = content.indexOf('{');
                if (jsonStart !== -1) {
                    content = content.substring(jsonStart);
                }

                const parsed = JSON.parse(content);
                if (!parsed?.interviewQuestions || parsed.interviewQuestions.length === 0) {
                    throw new Error("No questions returned in valid format.");
                }

                setQuestionList(parsed.interviewQuestions);
                setLoading(false);
                setHasError(false);
                toast.success("Interview questions generated!");
                return; // Successfully finished
            } catch (e) {
                console.error(`AI Generation attempt ${attempt + 1} failed:`, e);
                if (attempt === MAX_RETRIES) {
                    toast.error("Failed to generate questions after retries.");
                    setHasError(true);
                    setLoading(false);
                }
            }
        }
    }

    const onFinish = async () => {
        // Early return if questions are not loaded or already saving
        if (loading || saveLoading || !questionList || questionList.length === 0) {
            return;
        }

        setSaveLoading(true);

        try {
            const interview_id = uuidv4();

            const { data, error } = await supabase
                .from('interviews')
                .insert([
                    {
                        ...formData,
                        questionList: questionList,
                        created_by: user?.id,
                        interview_id: interview_id
                    },
                ])
                .select()

            if (error) {
                throw error;
            }

            const userUpdate = await supabase
                .from('Users')
                .update({ credits: Number(user?.credits) - 1 })
                .eq('email', user?.email)
                .select()

            if (userUpdate.error) {
                throw userUpdate.error;
            }

            onCreateLink(interview_id);
        } catch (error) {
            console.error("Error saving interview:", error);
            toast.error("Failed to save interview. Please try again.");
        } finally {
            setSaveLoading(false);
        }
    }

    return (
        <div className="space-y-8">
            {/* Loading State */}
            {loading && (
                <div className='p-8 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl border border-blue-200 dark:border-blue-700/50 shadow-lg'>
                    <div className='flex gap-6 items-center'>
                        <div className='relative'>
                            <div className='absolute -inset-2 bg-blue-500 rounded-full blur opacity-20 animate-pulse'></div>
                            <div className='relative w-16 h-16 bg-blue-100 dark:bg-blue-800/50 rounded-full flex items-center justify-center'>
                                <Brain className='w-8 h-8 text-primary animate-pulse' />
                            </div>
                        </div>

                        <div className='flex-1'>
                            <div className='flex items-center gap-2 mb-2'>
                                <Loader2Icon className='animate-spin w-5 h-5 text-primary' />
                                <h2 className='text-xl font-bold text-card-foreground'>
                                    Generating Interview Questions...
                                </h2>
                                <Sparkles className='w-5 h-5 text-primary animate-pulse' />
                            </div>
                            <p className='text-muted-foreground text-sm leading-relaxed'>
                                Our AI is analyzing your job requirements and creating personalized interview questions tailored to your specific needs.
                                {retryAttempt > 1 && (
                                    <span className="block mt-1 font-medium text-amber-400">
                                        (Attempt {retryAttempt} of 3...)
                                    </span>
                                )}
                            </p>

                            {/* Progress Steps */}
                            <div className='mt-4 flex items-center gap-4 text-xs text-muted-foreground'>
                                <div className='flex items-center gap-1'>
                                    <div className='w-2 h-2 bg-primary rounded-full animate-pulse'></div>
                                    <span>Analyzing job description</span>
                                </div>
                                <div className='flex items-center gap-1'>
                                    <div className='w-2 h-2 bg-primary/70 rounded-full animate-pulse' style={{ animationDelay: '0.5s' }}></div>
                                    <span>Creating questions</span>
                                </div>
                                <div className='flex items-center gap-1'>
                                    <div className='w-2 h-2 bg-primary/40 rounded-full animate-pulse' style={{ animationDelay: '1s' }}></div>
                                    <span>Finalizing</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Error State */}
            {hasError && !loading && (
                <div className='p-8 bg-card rounded-2xl border border-destructive/40 shadow-lg text-center space-y-6'>
                    <div className='mx-auto w-16 h-16 bg-destructive/15 rounded-full flex items-center justify-center'>
                        <AlertTriangle className='w-8 h-8 text-destructive' />
                    </div>
                    <div>
                        <h3 className='text-xl font-bold text-card-foreground mb-2'>
                            Failed to Generate Questions
                        </h3>
                        <p className='text-muted-foreground text-sm max-w-md mx-auto leading-relaxed'>
                            The AI server couldn't generate interview questions right now. Please try again after some time or return to the dashboard.
                        </p>
                    </div>
                    <div className='flex flex-wrap justify-center gap-4 pt-2'>
                        <Button
                            onClick={() => GenerateQuestionList()}
                            className='btn-primary flex items-center gap-2 px-6 py-2.5 rounded-xl transition-all duration-200 hover:scale-105 shadow-md'
                        >
                            <RefreshCw className='w-4 h-4' />
                            Try Again
                        </Button>
                        <Button
                            variant='outline'
                            onClick={() => router.push('/dashboard')}
                            className='flex items-center gap-2 px-6 py-2.5 rounded-xl transition-all duration-200 hover:scale-105'
                        >
                            <LayoutDashboard className='w-4 h-4' />
                            Go to Dashboard
                        </Button>
                    </div>
                </div>
            )}

            {/* Questions Generated State */}
            {questionList?.length > 0 && !loading && !hasError && (
                <div className="space-y-6">
                    {/* Success Header */}
                    <div className='p-6 bg-card rounded-2xl border border-border shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
                        <div className='flex items-center gap-4'>
                            <div className='w-12 h-12 bg-emerald-500/15 rounded-full flex items-center justify-center shrink-0'>
                                <CheckCircle className='w-6 h-6 text-emerald-400' />
                            </div>
                            <div>
                                <h3 className='text-lg font-bold text-card-foreground mb-1'>
                                    Questions Generated Successfully!
                                </h3>
                                <p className='text-sm text-muted-foreground'>
                                    {questionList.length} personalized questions ready for your interview
                                </p>
                            </div>
                        </div>

                        <Button
                            onClick={onFinish}
                            disabled={saveLoading || loading || questionList.length === 0}
                            className='btn-primary py-2.5 px-5 transition-all duration-200 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 group rounded-xl shrink-0'
                        >
                            {saveLoading ? (
                                <>
                                    <Loader2 className='animate-spin mr-2 h-4 w-4' />
                                    <span>Creating...</span>
                                </>
                            ) : (
                                <>
                                    <CheckCircle className='mr-2 h-4 w-4 group-hover:scale-110 transition-transform duration-200' />
                                    <span className='font-semibold text-sm'>Create Interview & Finish</span>
                                </>
                            )}
                        </Button>
                    </div>

                    {/* Questions Container */}
                    <div className='bg-card rounded-2xl shadow-lg border border-border'>
                        <QuestionListContainer questionList={questionList} />
                    </div>
                </div>
            )}

            {/* Create Interview Button */}
            {questionList?.length > 0 && !loading && !hasError && (
                <div className='flex justify-center pt-6'>
                    <div className='bg-card p-6 rounded-2xl shadow-lg border border-border w-full max-w-md'>
                        <div className='text-center mb-4'>
                            <h4 className='text-lg font-semibold text-card-foreground mb-2'>
                                Ready to Create Interview?
                            </h4>
                            <p className='text-sm text-muted-foreground'>
                                This will save your questions and generate a shareable interview link
                            </p>
                        </div>

                        <Button
                            onClick={onFinish}
                            disabled={saveLoading || loading || questionList.length === 0}
                            className='btn-primary w-full py-3 px-6 transition-all duration-200 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-lg group rounded-xl'
                        >
                            {saveLoading ? (
                                <>
                                    <Loader2 className='animate-spin mr-3 h-5 w-5' />
                                    <span>Creating Interview...</span>
                                </>
                            ) : (
                                <>
                                    <CheckCircle className='mr-3 h-5 w-5 group-hover:scale-110 transition-transform duration-200' />
                                    <span className='font-semibold'>Create Interview & Finish</span>
                                </>
                            )}
                        </Button>

                        {saveLoading && (
                            <div className='mt-4 text-center'>
                                <p className='text-xs text-muted-foreground'>
                                    Saving interview questions and generating link...
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default QuestionList