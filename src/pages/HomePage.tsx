import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SiteContact, SectionLabel, BottomBlur, MAILTO } from '../components/site/SiteChrome';
import { Reveal } from '../components/site/Reveal';
import { works, type WorkItem } from '../lib/projects';
import { experienceData, educationData } from '../data/portfolio';

const SERVICES = [
    {
        icon: '🧩',
        title: 'Product interfaces',
        desc: 'Designing AI products with founders, from the first workflow to the shipped interface.',
    },
    {
        icon: '🎨',
        title: 'Brand design',
        desc: 'Identity and brand systems for the companies built at the Studio.',
    },
    {
        icon: '🧱',
        title: 'Design systems',
        desc: 'Created Ceramic, the design system the Studio uses to build consistent interfaces.',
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

const PROPS: { icon: string; label: string; value: React.ReactNode }[] = [
    {
        icon: '◎',
        label: 'Currently',
        value: (
            <>
                Lead Designer at{' '}
                <a href="https://www.utopia-studio.co" target="_blank" rel="noopener noreferrer" className="text-signal link-u">
                    The Utopia Studio ↗
                </a>
            </>
        ),
    },
    { icon: '◷', label: 'Experience', value: '7+ years · Seoul, Paris, Abu Dhabi, Doha' },
    { icon: '↺', label: 'Previously', value: 'Presight.ai (G42) · SmartMind · Citroën ProLab' },
    { icon: '⌖', label: 'Location', value: 'Doha, Qatar' },
    {
        icon: '@',
        label: 'Contact',
        value: (
            <a href={MAILTO} className="text-signal link-u">
                Say hello ↗
            </a>
        ),
    },
];

const Pill = ({ children }: { children: React.ReactNode }) => (
    <span className="inline-flex items-center rounded px-1.5 py-0.5 text-[12px] leading-none bg-ink/[0.08] text-ink/75 whitespace-nowrap">
        {children}
    </span>
);

const GalleryView = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {works.map((w, i) => (
            <Reveal key={w.slug} delay={(i % 3) * 0.12}>
                <Link
                    to={`/work/${w.slug}`}
                    className="group block h-full overflow-hidden rounded-lg border border-rule bg-paper transition-colors duration-500 hover:bg-raise"
                >
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-rule bg-raise">
                        {w.project.coverImage && (
                            <img
                                src={w.project.coverImage}
                                alt={w.name}
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover slow-zoom group-hover:scale-[1.04]"
                            />
                        )}
                    </div>
                    <div className="p-3.5">
                        <h3 className="text-[15px] font-medium text-ink/90">{w.name}</h3>
                        <p className="mt-0.5 text-[13px] text-mute line-clamp-1">{w.subtitle}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                            <Pill>{w.project.tag}</Pill>
                            <Pill>{w.project.category}</Pill>
                        </div>
                    </div>
                </Link>
            </Reveal>
        ))}
    </div>
);

const ListView = () => {
    const [hover, setHover] = useState<WorkItem | null>(null);
    const [y, setY] = useState(0);

    return (
        <div className="relative" onMouseMove={(e) => setY(e.clientY)} onMouseLeave={() => setHover(null)}>
            <div className="hidden md:grid grid-cols-12 gap-x-4 px-2 py-2 text-[13px] text-mute border-b border-rule">
                <span className="col-span-5">Aa Name</span>
                <span className="col-span-4">Discipline</span>
                <span className="col-span-3">Role</span>
            </div>
            {works.map((w, i) => (
                <Reveal key={w.slug} delay={i * 0.06} y={14}>
                    <Link
                        to={`/work/${w.slug}`}
                        onMouseEnter={() => setHover(w)}
                        className="grid grid-cols-12 gap-x-4 px-2 py-3 border-b border-rule items-center text-[14px] transition-colors duration-300 hover:bg-ink/[0.04]"
                    >
                        <span className="col-span-12 md:col-span-5 flex items-center gap-2.5 font-medium text-ink/90">
                            <span className="text-mute tabular-nums text-[12px] w-5">{w.num}</span>
                            {w.name}
                        </span>
                        <span className="hidden md:block col-span-4 text-mute">{w.project.category}</span>
                        <span className="hidden md:block col-span-3">
                            <Pill>{w.project.tag}</Pill>
                        </span>
                    </Link>
                </Reveal>
            ))}
            {hover?.project.coverImage && (
                <img
                    src={hover.project.coverImage}
                    alt=""
                    aria-hidden
                    className="pointer-events-none fixed z-40 hidden lg:block w-[300px] aspect-[16/10] object-cover rounded-lg border border-rule shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
                    style={{ left: 'calc(50% + 120px)', top: y - 110 }}
                />
            )}
        </div>
    );
};

const HomePage = () => {
    const [view, setView] = useState<'gallery' | 'list'>('gallery');
    const { hash } = useLocation();

    useEffect(() => {
        if (!hash) return;
        const el = document.getElementById(hash.slice(1));
        if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }));
    }, [hash]);

    return (
        <div className="min-h-screen">
            <main id="main">
            {/* Hero — a Notion page header */}
            <section className="wrap pt-24 md:pt-32 pb-24">
                <Reveal onMount y={20}>
                    <img
                        src="/images/aiden_face.webp"
                        alt="Aiden Kim"
                        width={96}
                        height={96}
                        className="h-20 w-20 md:h-24 md:w-24 rounded-full object-cover bg-[#E6E6E4] ring-1 ring-ink/10"
                    />
                </Reveal>
                <Reveal onMount delay={0.06}>
                    <h1 className="display mt-6 text-[clamp(40px,6vw,72px)] leading-[1.05]">Hello, I’m Aiden.</h1>
                </Reveal>
                <Reveal onMount delay={0.12}>
                    <p className="mt-5 max-w-[44ch] text-[19px] md:text-[22px] leading-[1.45] text-ink/75">
                        AI product designer for AI-native workflows, design systems and data-dense B2B products.
                    </p>
                </Reveal>

                <Reveal onMount delay={0.18}>
                    <dl className="mt-12 max-w-[640px] text-[14px]">
                        {PROPS.map((p) => (
                            <div key={p.label} className="grid grid-cols-[130px_1fr] md:grid-cols-[150px_1fr] items-center py-1.5">
                                <dt className="flex items-center gap-2 text-mute">
                                    <span className="w-4 text-center text-[13px]" aria-hidden>
                                        {p.icon}
                                    </span>
                                    {p.label}
                                </dt>
                                <dd className="text-ink/85">{p.value}</dd>
                            </div>
                        ))}
                    </dl>
                </Reveal>
            </section>

            {/* About */}
            <section id="about" className="wrap pb-28 md:pb-36 scroll-mt-16">
                <Reveal>
                    <SectionLabel icon="🙂">About</SectionLabel>
                </Reveal>
                <Reveal delay={0.1}>
                    <p className="mt-6 max-w-[60ch] text-[17px] md:text-[19px] leading-[1.65] text-ink/80">
                        I’m Aiden Kim, an AI product designer with 7+ years across Korea, France, the Czech Republic
                        and the UAE. Most recently at Presight.ai (G42), I designed how AI works inside dense
                        intelligence tools. Today I’m Lead Designer at The Utopia Studio in Doha, working with
                        founders on product interfaces and brand design. I also created Ceramic, the design system
                        the Studio builds with.
                    </p>
                </Reveal>
                <Reveal delay={0.2}>
                    <div className="mt-6 flex flex-wrap gap-1.5">
                        {SKILLS.map((s) => (
                            <Pill key={s}>{s}</Pill>
                        ))}
                    </div>
                </Reveal>

                <Reveal delay={0.1}>
                    <h3 className="mt-16 mb-3 text-[17px] font-semibold text-ink/90">Experience</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[640px] text-[14px] border-collapse">
                            <tbody>
                                {experienceData.map((e) => (
                                    <tr key={e.year + e.company} className="border-y border-rule">
                                        <td className="py-2.5 pr-4 w-[130px] text-mute tabular-nums whitespace-nowrap">{e.year}</td>
                                        <td className="py-2.5 px-4 border-l border-rule text-ink/90">{e.role}</td>
                                        <td className="py-2.5 px-4 border-l border-rule">{e.company}</td>
                                        <td className="py-2.5 pl-4 border-l border-rule text-mute">{e.location}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Reveal>

                <Reveal delay={0.1}>
                    <h3 className="mt-14 mb-3 text-[17px] font-semibold text-ink/90">Education & awards</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[640px] text-[14px] border-collapse">
                            <tbody>
                                {educationData.map((e) => (
                                    <tr key={e.school} className="border-y border-rule">
                                        <td className="py-2.5 pr-4 w-[130px] text-mute tabular-nums whitespace-nowrap">{e.year}</td>
                                        <td className="py-2.5 px-4 border-l border-rule text-ink/90">{e.degree}</td>
                                        <td className="py-2.5 px-4 border-l border-rule">{e.school}</td>
                                        <td className="py-2.5 pl-4 border-l border-rule text-mute">{e.location}</td>
                                    </tr>
                                ))}
                                {[
                                    ['BMW Young Design Award', 'BMW France Automobile Festival'],
                                    ['Culture Platform UX Grand Prize', 'MoneyToday Newspaper Corp'],
                                ].map(([award, by]) => (
                                    <tr key={award} className="border-y border-rule">
                                        <td className="py-2.5 pr-4 text-mute">🏆 Award</td>
                                        <td className="py-2.5 px-4 border-l border-rule text-ink/90">{award}</td>
                                        <td className="py-2.5 px-4 border-l border-rule" colSpan={2}>
                                            {by}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Reveal>
            </section>

            {/* Work — a Notion database */}
            <section id="work" className="wrap pb-28 md:pb-36 scroll-mt-16">
                <Reveal>
                    <SectionLabel icon="🗂️">Selected work</SectionLabel>
                    <div className="mt-5 mb-5 flex items-center gap-1 border-b border-rule text-[14px]" role="tablist" aria-label="Work view">
                        {([
                            ['gallery', '▦ Gallery'],
                            ['list', '☰ List'],
                        ] as const).map(([v, label]) => (
                            <button
                                key={v}
                                id={`tab-${v}`}
                                role="tab"
                                aria-selected={view === v}
                                aria-controls="work-panel"
                                onClick={() => setView(v)}
                                className={`-mb-px px-2 pb-2 pt-1 border-b-2 transition-colors duration-300 ${
                                    view === v ? 'border-ink/80 text-ink/90' : 'border-transparent text-mute hover:text-ink/80'
                                }`}
                            >
                                {label}
                            </button>
                        ))}
                        <span className="ml-auto pb-2 text-[13px] text-mute">{works.length} projects</span>
                    </div>
                </Reveal>
                <div id="work-panel" role="tabpanel" aria-labelledby={`tab-${view}`}>
                    {view === 'gallery' ? <GalleryView /> : <ListView />}
                </div>
            </section>

            {/* Services — callouts */}
            <section className="wrap pb-28 md:pb-36">
                <Reveal>
                    <SectionLabel icon="🛠️">What I do</SectionLabel>
                </Reveal>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
                    {SERVICES.map((s, i) => (
                        <Reveal key={s.title} delay={i * 0.12}>
                            <div className="flex h-full gap-3 rounded-lg bg-paper p-4">
                                <span className="text-[20px] leading-6" aria-hidden>
                                    {s.icon}
                                </span>
                                <div>
                                    <h3 className="text-[15px] font-semibold text-ink/90">{s.title}</h3>
                                    <p className="mt-1.5 text-[14px] leading-relaxed text-mute">{s.desc}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            </main>

            <SiteContact />
            <BottomBlur />
        </div>
    );
};

export default HomePage;
