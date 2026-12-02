const BASE_SAMPLE = {
    personalInfo: {
        fullName: 'Aarav Sharma',
        email: 'aarav.sharma@example.com',
        phone: '+91 98765 43210',
        location: 'Bengaluru, India',
        linkedin: 'linkedin.com/in/aaravsharma',
        portfolio: 'aarav.dev',
    },
    summary: 'Results-driven professional with 4+ years of experience building scalable products, leading cross-functional initiatives, and delivering measurable impact.',
    experience: [
        {
            company: 'TechNova Labs',
            position: 'Senior Product Engineer',
            duration: 'Jan 2023 - Present',
            description: 'Architected core platform workflows serving 50k+ monthly active users and improved page performance by 42%.',
        },
        {
            company: 'CloudScale Systems',
            position: 'Software Engineer',
            duration: 'Jul 2021 - Dec 2022',
            description: 'Built reusable UI systems and automated CI/CD pipelines across 3 product teams.',
        },
    ],
    education: [
        {
            institution: 'NIT Karnataka',
            degree: 'B.Tech in Computer Science',
            year: '2021',
            gpa: '8.9/10',
        },
    ],
    skills: ['TypeScript', 'React', 'Next.js', 'Node.js', 'System Design', 'UI/UX'],
    projects: [
        {
            name: 'AI Interviewer Pro',
            description: 'Voice-enabled technical interview simulator with automated rubric scoring.',
            technologies: 'Next.js, Supabase, OpenAI',
            link: 'github.com/aaravsharma/ai-interviewer',
        },
    ],
};

export const RESUME_TEMPLATES = [
    {
        id: 'editorial-crimson',
        name: 'Editorial Bold',
        category: 'Creative',
        accent: '#b91c1c',
        bg: '#f3f2ef',
        sampleData: BASE_SAMPLE,
    },
    {
        id: 'sky-serif',
        name: 'Sky Serif',
        category: 'Creative',
        accent: '#3b82f6',
        bg: '#ffffff',
        sampleData: BASE_SAMPLE,
    },
    {
        id: 'sage-studio',
        name: 'Sage Studio',
        category: 'Minimal',
        accent: '#4d5d4e',
        bg: '#e5e7df',
        sampleData: BASE_SAMPLE,
    },
    {
        id: 'noir-minimal',
        name: 'Noir Minimal',
        category: 'Minimal',
        accent: '#111827',
        bg: '#f8fafc',
        sampleData: BASE_SAMPLE,
    },
    {
        id: 'charcoal-split',
        name: 'Charcoal Split',
        category: 'Tech',
        accent: '#27272a',
        bg: '#ffffff',
        sampleData: BASE_SAMPLE,
    },
    {
        id: 'violet-ats',
        name: 'Violet Clean',
        category: 'ATS-Friendly',
        accent: '#7c3aed',
        bg: '#ffffff',
        sampleData: BASE_SAMPLE,
    },
    {
        id: 'slate-header',
        name: 'Slate Header',
        category: 'Minimal',
        accent: '#475569',
        bg: '#ffffff',
        sampleData: BASE_SAMPLE,
    },
    {
        id: 'classic-ats',
        name: 'Classic ATS',
        category: 'ATS-Friendly',
        accent: '#0f172a',
        bg: '#ffffff',
        sampleData: BASE_SAMPLE,
    },
];

export const TEMPLATE_CATEGORIES = ['All', 'Tech', 'ATS-Friendly', 'Minimal', 'Creative'];
