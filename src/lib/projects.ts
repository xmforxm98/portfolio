import { allProjects } from '../data/portfolio';
import type { Project } from '../types/chat';

/** Stable URL slugs and short display names, keyed by project id. */
const META: Record<number, { slug: string; name: string; subtitle?: string }> = {
    0: { slug: 'ai-chat-integration', name: 'AI Chat Integration' },
    1: { slug: 'play2', name: 'PL@Y2' },
    2: { slug: 'chart-system', name: 'Chart System & Dashboard Builder' },
    4: { slug: 'secret-pocket', name: 'Secret Pocket' },
    3: { slug: 'made', name: 'MADE', subtitle: 'AI-based B2B Advertising Marketing Solution' },
    5: { slug: 'innerfive', name: 'InnerFive' },
    6: { slug: 'citroen-gesture-control', name: 'Citroën Gesture Control' },
    7: { slug: 'skoda-vision-e', name: 'SKODA Vision E' },
};

export interface WorkItem {
    project: Project;
    slug: string;
    name: string;
    /** Text after the colon in the full title, if any. */
    subtitle: string;
    /** Two-digit position in the index, e.g. "01". */
    num: string;
}

export const works: WorkItem[] = allProjects.map((project, i) => {
    const meta = META[project.id];
    const [, ...rest] = project.title.split(':');
    return {
        project,
        slug: meta?.slug ?? String(project.id),
        name: meta?.name ?? project.title,
        subtitle: meta?.subtitle ?? (rest.join(':').trim() || project.category),
        num: String(i + 1).padStart(2, '0'),
    };
});

export const findWork = (slug: string | undefined) => works.find((w) => w.slug === slug);

/** Splits "CHAPTER 2: Something" into { label: "Chapter 02", title: "Something" }. */
export const splitChapter = (title: string, index: number) => {
    const m = title.match(/^(CHAPTER\s*(\d+)|EPILOGUE)\s*:\s*(.*)$/i);
    if (!m) return { label: String(index + 1).padStart(2, '0'), title };
    if (m[1].toUpperCase().startsWith('EPILOGUE')) return { label: 'Epilogue', title: m[3] };
    return { label: `Chapter ${m[2].padStart(2, '0')}`, title: m[3] };
};
