import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg']);

function formatTemplateName(filename) {
    const base = path.parse(filename).name;
    return base
        .replace(/([a-zA-Z])(\d+)/g, '$1 $2')
        .replace(/[-_]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
}

export async function GET() {
    try {
        const templatesDir = path.join(process.cwd(), 'public', 'resume_templates');
        if (!fs.existsSync(templatesDir)) {
            return NextResponse.json({ templates: [] });
        }

        const files = fs.readdirSync(templatesDir)
            .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
            .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

        const templates = files.map((file) => {
            const id = path.parse(file).name;
            return {
                id,
                name: formatTemplateName(file),
                imageUrl: `/resume_templates/${encodeURIComponent(file)}`,
            };
        });

        return NextResponse.json({ templates });
    } catch (error) {
        console.error('Error reading resume_templates directory:', error);
        return NextResponse.json(
            { error: 'Failed to load resume templates', templates: [] },
            { status: 500 }
        );
    }
}
