import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SiteContact, SiteHeader, SectionLabel, MAILTO } from '../components/site/SiteChrome';
import { works, type WorkItem } from '../lib/projects';
import { experienceData, educationData } from '../data/portfolio';

const SERVICES = [
    {
        title: '2-Week AI UX Sprint',
        desc: 'A focused sprint to define how AI fits a real workflow — from problem framing to a tested, hand-off-ready prototype.',
    },
    {
        title: 'Fractional Design Lead',
        desc: 'Ongoing design leadership for product teams shipping AI features, without a full-time hire.',
    },
    {
        title: 'Design Systems',
        desc: 'Component and data-visualization systems that keep dense B2B products consistent between Figma and code.',
    },
];

const SKILLS = [
    'AI-native workflows',
    'Design systems',
    'Data-dense B2B',
    'AI solutions',
    'UX strategy',
    'Product design',
    'Prototyping & vibe coding',
    'Automotive HMI',
];

const Cover = ({ w, className = '' }: { w: WorkItem; className?: string }) => (
    <div className={`relative overflow-hidden bg-paper ${className}`}>
        {w.project.coverImage && (
            <img
                src={w.project.coverImage}
                alt={w.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
        )}
    </div>
);

const GridView = () => (
    <div className="grid grid-cols-12 gap-x-5 gap-y-16">
        {works.map((w, i) => (
            <Link
                key={w.slug}
                to={`/work/${w.slug}`}
                className={`group block ${i === 0 ? 'col-span-12' : 'col-span-12 md:col-span-6'}`}
            >
                <Cover w={w} className={i === 0 ? 'aspect-[4/3] md:aspect-[21/9]' : 'aspect-[4/3]'} />
                <div className="mt-4 grid grid-cols-12 gap-x-5 text-[14px]">
                    <span className="col-span-2 md:col-span-1 tabular-nums text-mute">{w.num}</span>
                    <div className="col-span-10 md:col-span-7">
                        <h3 className="font-medium tracking-tight group-hover:text-signal transition-colors">{w.name}</h3>
                        <p className="text-mute">{w.subtitle}</p>
                    </div>
                    <span className="hidden md:block col-span-4 text-right text-mute">{w.project.tag}</span>
                </div>
            </Link>
        ))}
    </div>
);

const IndexView = () => {
    const [hover, setHover] = useState<WorkItem | null>(null);
    const [pos, setPos] = useState({ x: 0, y: 0 });

    return (
        <div
            className="relative border-t border-ink"
            onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
            onMouseLeave={() => setHover(null)}
        >
            <div className="hidden md:grid grid-cols-12 gap-x-5 py-3 label text-mute border-b border-rule">
                <span className="col-span-1">No.</span>
                <span className="col-span-5">Project</span>
                <span className="col-span-4">Discipline</span>
                <span className="col-span-2 text-right">Role</span>
            </div>
            {works.map((w) => (
                <Link
                    key={w.slug}
                    to={`/work/${w.slug}`}
                    onMouseEnter={() => setHover(w)}
                    className="group grid grid-cols-12 gap-x-5 py-5 border-b border-rule items-baseline hover:bg-paper transition-colors"
                >
                    <span className="col-span-2 md:col-span-1 tabular-nums text-mute text-[14px]">{w.num}</span>
                    <span className="col-span-10 md:col-span-5 text-[20px] md:text-[26px] tracking-tight leading-tight group-hover:text-signal transition-colors">
                        {w.name}
                    </span>
                    <span className="hidden md:block col-span-4 text-[14px] text-mute">{w.project.category}</span>
                    <span className="hidden md:block col-span-2 text-right text-[14px] text-mute">{w.project.tag}</span>
                </Link>
            ))}
            {hover?.project.coverImage && (
                <img
                    src={hover.project.coverImage}
                    alt=""
                    aria-hidden
                    className="pointer-events-none fixed z-40 hidden lg:block w-[320px] aspect-[4/3] object-cover"
                    style={{ left: "calc(50% + 80px)", top: pos.y - 120 }}
                />
            )}
        </div>
    );
};

const HomePage = () => {
    const [view, setView] = useState<'grid' | 'index'>('grid');
    const { hash } = useLocation();

    useEffect(() => {
        if (!hash) return;
        const el = document.getElementById(hash.slice(1));
        if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }));
    }, [hash]);

    return (
        <div className="min-h-screen">
            <SiteHeader />

            {/* Hero */}
            <section className="wrap pt-20 md:pt-32 pb-20 md:pb-28">
                <h1 className="display text-[clamp(38px,6.6vw,108px)] leading-[0.98] max-w-[14ch] md:max-w-none">
                    AI product designer for AI&#8209;native workflows, design systems and data&#8209;dense B2B products.
                </h1>

                <dl className="mt-16 md:mt-24 grid grid-cols-12 gap-x-5 gap-y-8 border-t border-ink pt-5 text-[14px]">
                    <div className="col-span-6 md:col-span-3">
                        <dt className="label text-mute mb-2">Currently</dt>
                        <dd>Independent / Fractional</dd>
                        <dd className="text-mute">2-week AI UX sprints</dd>
                    </div>
                    <div className="col-span-6 md:col-span-3">
                        <dt className="label text-mute mb-2">Previously</dt>
                        <dd>Presight.ai (G42)</dd>
                        <dd className="text-mute">SmartMind · Citroën ProLab</dd>
                    </div>
                    <div className="col-span-6 md:col-span-3">
                        <dt className="label text-mute mb-2">Experience</dt>
                        <dd>7+ years</dd>
                        <dd className="text-mute">Seoul · Paris · Abu Dhabi</dd>
                    </div>
                    <div className="col-span-6 md:col-span-3">
                        <dt className="label text-mute mb-2">Contact</dt>
                        <dd>
                            <a href={MAILTO} className="link-u">Start a project ↗</a>
                        </dd>
                        <dd className="text-mute">Remote · US / EU / MENA</dd>
                    </div>
                </dl>
            </section>

            {/* Work */}
            <section id="work" className="wrap pb-28 md:pb-40 scroll-mt-20">
                <div className="flex items-end justify-between mb-10">
                    <SectionLabel num="01">Selected work</SectionLabel>
                    <div className="flex gap-4 text-[13px]" role="tablist" aria-label="Work view">
                        {(['grid', 'index'] as const).map((v) => (
                            <button
                                key={v}
                                role="tab"
                                aria-selected={view === v}
                                onClick={() => setView(v)}
                                className={`capitalize ${view === v ? 'text-ink' : 'text-mute hover:text-ink'}`}
                            >
                                {v}
                            </button>
                        ))}
                        <span className="text-mute tabular-nums">({String(works.length).padStart(2, '0')})</span>
                    </div>
                </div>
                {view === 'grid' ? <GridView /> : <IndexView />}
            </section>

            {/* Services */}
            <section className="wrap pb-28 md:pb-40">
                <SectionLabel num="02">How I can help</SectionLabel>
                <div className="mt-10 grid grid-cols-12 gap-x-5 border-t border-ink">
                    {SERVICES.map((s, i) => (
                        <div
                            key={s.title}
                            className={`col-span-12 md:col-span-4 pt-6 pb-10 md:pr-8 border-b md:border-b-0 border-rule ${
                                i > 0 ? 'md:border-l md:pl-5' : ''
                            }`}
                        >
                            <span className="tabular-nums text-mute text-[13px]">{String(i + 1).padStart(2, '0')}</span>
                            <h3 className="mt-8 text-[24px] tracking-tight leading-tight">{s.title}</h3>
                            <p className="mt-3 text-[15px] text-mute leading-relaxed max-w-[38ch]">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* About */}
            <section id="about" className="wrap pb-28 md:pb-40 scroll-mt-20">
                <SectionLabel num="03">About</SectionLabel>

                <div className="mt-10 grid grid-cols-12 gap-x-5 gap-y-10 border-t border-ink pt-8">
                    <p className="col-span-12 md:col-span-8 text-[22px] md:text-[30px] leading-[1.25] tracking-tight">
                        I’m Yongwoo Kim, an AI product designer with 7+ years across Korea, France, the Czech
                        Republic and the UAE. Most recently at Presight.ai (G42), I designed how AI works inside
                        dense intelligence tools. Now I work independently with teams worldwide.
                    </p>
                    <div className="col-span-12 md:col-span-3 md:col-start-10">
                        <div className="label text-mute mb-3">Focus</div>
                        <ul className="text-[15px] leading-[1.9]">
                            {SKILLS.map((s) => (
                                <li key={s}>{s}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-20 grid grid-cols-12 gap-x-5">
                    <h3 className="col-span-12 md:col-span-3 label text-mute mb-4">Experience</h3>
                    <ul className="col-span-12 md:col-span-9 border-t border-rule">
                        {experienceData.map((e) => (
                            <li
                                key={e.year + e.company}
                                className="grid grid-cols-12 gap-x-5 py-4 border-b border-rule text-[15px]"
                            >
                                <span className="col-span-12 md:col-span-2 tabular-nums text-mute">{e.year}</span>
                                <span className="col-span-12 md:col-span-4">{e.role}</span>
                                <span className="col-span-7 md:col-span-3">{e.company}</span>
                                <span className="col-span-5 md:col-span-3 text-right text-mute">{e.location}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-16 grid grid-cols-12 gap-x-5">
                    <h3 className="col-span-12 md:col-span-3 label text-mute mb-4">Education & awards</h3>
                    <ul className="col-span-12 md:col-span-9 border-t border-rule">
                        {educationData.map((e) => (
                            <li key={e.school} className="grid grid-cols-12 gap-x-5 py-4 border-b border-rule text-[15px]">
                                <span className="col-span-12 md:col-span-2 tabular-nums text-mute">{e.year}</span>
                                <span className="col-span-12 md:col-span-4">{e.degree}</span>
                                <span className="col-span-7 md:col-span-3">{e.school}</span>
                                <span className="col-span-5 md:col-span-3 text-right text-mute">{e.location}</span>
                            </li>
                        ))}
                        <li className="grid grid-cols-12 gap-x-5 py-4 border-b border-rule text-[15px]">
                            <span className="col-span-12 md:col-span-2 text-mute">Award</span>
                            <span className="col-span-12 md:col-span-4">BMW Young Design Award</span>
                            <span className="col-span-12 md:col-span-6">BMW France Automobile Festival</span>
                        </li>
                    </ul>
                </div>
            </section>

            <SiteContact />
        </div>
    );
};

export default HomePage;
