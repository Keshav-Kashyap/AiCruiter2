import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Eye, Plus, TrendingUp, Video } from 'lucide-react';

const EmptyInterviewsState = () => {
    return (
        <div className="flex flex-col items-center justify-center py-16 bg-card rounded-xl border-2 border-dashed border-border px-4">
            <div className="p-4 bg-secondary rounded-full mb-6">
                <Video className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-card-foreground mb-2 text-center">
                No Interviews Created Yet
            </h3>
            <p className="text-muted-foreground text-center mb-6 max-w-md">
                Get started by creating your first interview. Design questions, set parameters, and begin your hiring process.
            </p>

            <Link href="/dashboard/create-interview" prefetch>
                <Button className="btn-primary font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 border-0">
                    <Plus className="w-5 h-5 mr-2" />
                    Create Your First Interview
                </Button>
            </Link>

            {/* Getting Started Guide */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl">
                <div className="text-center p-4">
                    <div className="w-12 h-12 bg-primary/15 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <Plus className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-medium text-card-foreground mb-1">Quick Setup</h4>
                    <p className="text-xs text-muted-foreground">Create interviews in minutes</p>
                </div>
                <div className="text-center p-4">
                    <div className="w-12 h-12 bg-emerald-500/15 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <Eye className="w-6 h-6 text-emerald-400" />
                    </div>
                    <h4 className="font-medium text-card-foreground mb-1">Track Progress</h4>
                    <p className="text-xs text-muted-foreground">Monitor candidate responses</p>
                </div>
                <div className="text-center p-4">
                    <div className="w-12 h-12 bg-primary/15 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <TrendingUp className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-medium text-card-foreground mb-1">Get Insights</h4>
                    <p className="text-xs text-muted-foreground">AI-powered feedback</p>
                </div>
            </div>
        </div>
    );
};

export default EmptyInterviewsState;
