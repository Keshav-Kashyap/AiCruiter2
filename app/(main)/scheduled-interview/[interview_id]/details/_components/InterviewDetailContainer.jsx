import { Calendar, Clock, MessageCircleQuestion, Briefcase, FileText, HelpCircle } from 'lucide-react'
import moment from 'moment'
import React from 'react'

function InterviewDetailContainer({ interviewDetail }) {
    return (
        <div className="p-6 bg-card rounded-xl shadow-lg border border-border transition-all duration-300 mt-5">
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <Briefcase className="w-6 h-6 text-primary" />
                    <h1 className="text-2xl font-bold text-card-foreground">{interviewDetail?.jobPosition}</h1>
                </div>
                <div className="w-full h-1 bg-primary rounded-full"></div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <div className="p-4 rounded-lg border border-border bg-secondary/50">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/15">
                            <Clock className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <p className="text-xs font-medium text-muted-foreground">Duration</p>
                            <p className="text-sm font-bold text-card-foreground">{interviewDetail?.duration}</p>
                        </div>
                    </div>
                </div>

                <div className="p-4 rounded-lg border border-border bg-secondary/50">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/15">
                            <Calendar className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <p className="text-xs font-medium text-muted-foreground">Created On</p>
                            <p className="text-sm font-bold text-card-foreground">{moment(interviewDetail?.created_at).format('MMM DD, YYYY')}</p>
                        </div>
                    </div>
                </div>

                {interviewDetail?.type && (
                    <div className="p-4 rounded-lg border border-border bg-secondary/50">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/15">
                                <MessageCircleQuestion className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-muted-foreground">Type</p>
                                <p className="text-sm font-bold text-card-foreground">{JSON.parse(interviewDetail?.type)[0]}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Job Description Section */}
            <div className="p-5 rounded-lg border border-border mb-6 bg-secondary/50">
                <div className="flex items-center gap-3 mb-4">
                    <FileText className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-bold text-card-foreground">Job Description</h2>
                </div>
                <div className="pl-8 border-l-4 border-primary">
                    <p className="text-sm leading-relaxed text-foreground/85">
                        {interviewDetail?.jobDescription}
                    </p>
                </div>
            </div>

            {/* Interview Questions Section */}
            <div className="p-5 rounded-lg border border-border bg-secondary/50">
                <div className="flex items-center gap-3 mb-4">
                    <HelpCircle className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-bold text-card-foreground">Interview Questions</h2>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-primary/15 text-primary">
                        {interviewDetail?.questionList?.length || 0} Questions
                    </span>
                </div>

                <div className="space-y-3">
                    {interviewDetail?.questionList?.map((item, index) => (
                        <div
                            key={index}
                            className="p-4 rounded-lg transition-all duration-200 hover:shadow-md bg-input hover:bg-foreground/[0.06] border border-border"
                        >
                            <div className="flex items-start gap-3">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold bg-primary text-primary-foreground">
                                    {index + 1}
                                </span>
                                <p className="text-sm leading-relaxed text-foreground/85">
                                    {item?.question}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {(!interviewDetail?.questionList || interviewDetail.questionList.length === 0) && (
                    <div className="text-center py-8 text-muted-foreground">
                        <HelpCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No questions available</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default InterviewDetailContainer