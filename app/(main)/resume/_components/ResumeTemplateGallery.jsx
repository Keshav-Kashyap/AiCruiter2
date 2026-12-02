"use client"

import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { RESUME_TEMPLATES } from './resumeTemplates';

const DEFAULT_SAMPLE_DATA = RESUME_TEMPLATES[0]?.sampleData;

const ResumeTemplateGallery = ({ onSelectTemplate }) => {
    const [templates, setTemplates] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTemplates = async () => {
            try {
                const res = await fetch('/api/resume-templates', { cache: 'no-store' });
                const data = await res.json();
                setTemplates(
                    (data.templates || []).map((item) => ({
                        ...item,
                        sampleData: DEFAULT_SAMPLE_DATA,
                    }))
                );
            } catch (error) {
                console.error('Failed to fetch resume templates:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchTemplates();
    }, []);

    return (
        <div className="space-y-6">
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-foreground tracking-tight">Resumes</h2>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Choose a template to start building your resume
                    </p>
                </div>
                {!loading && (
                    <span className="text-xs font-medium text-muted-foreground">
                        {templates.length} {templates.length === 1 ? 'Template' : 'Templates'} Available
                    </span>
                )}
            </div>

            {/* Loading State */}
            {loading ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                    {Array.from({ length: 4 }).map((_, idx) => (
                        <div key={idx} className="space-y-2.5 animate-pulse">
                            <div className="aspect-[1/1.38] w-full rounded-xl border border-border bg-secondary" />
                            <div className="h-3.5 w-24 rounded bg-muted mx-1" />
                        </div>
                    ))}
                </div>
            ) : templates.length === 0 ? (
                <div className="rounded-xl border border-border bg-card p-10 text-center">
                    <Loader2 className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                        No templates found in <code className="text-foreground">public/resume_templates</code>
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                    {templates.map((template) => (
                        <button
                            key={template.id}
                            type="button"
                            onClick={() => onSelectTemplate(template, false)}
                            className="group flex flex-col text-left cursor-pointer focus:outline-none"
                        >
                            {/* Portrait A4 Image Card */}
                            <div className="relative aspect-[1/1.38] w-full overflow-hidden rounded-xl border border-border bg-white shadow-md transition-all duration-200 group-hover:-translate-y-1 group-hover:border-primary group-hover:shadow-xl">
                                <img
                                    src={template.imageUrl}
                                    alt={template.name}
                                    className="h-full w-full object-cover object-top"
                                    loading="lazy"
                                />
                            </div>

                            {/* Minimal Title Below */}
                            <div className="mt-2.5 flex items-center justify-between px-1">
                                <span className="text-xs font-medium text-foreground truncate group-hover:text-primary transition-colors">
                                    {template.name}
                                </span>
                            </div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ResumeTemplateGallery;
