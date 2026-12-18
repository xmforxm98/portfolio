import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SiteContact, BottomBlur } from '../components/site/SiteChrome';
import { Reveal } from '../components/site/Reveal';
import { findWork, splitChapter, works } from '../lib/projects';
import type { Project } from '../types/chat';

type Impl = NonNullable<Project['implementation']>[number];

/* ---------- small building blocks ---------- */

const Figure = ({ src, alt, onOpen }: { src: string; alt: string; onOpen: (s: string) => void }) => (
    <Reveal y={36} duration={1.4}>
        <button
            type="button"
            onClick={() => onOpen(src)}
            className="block w-full overflow-hidden rounded-lg border border-rule bg-paper cursor-zoom-in"
        >
            <img
                src={src}
                alt={alt}
                loading="lazy"
                className="w-full h-auto slow-zoom hover:scale-[1.015]"
            />
        </button>
    </Reveal>
);

/** A numbered row: label in the left 3 columns, content in the right 9. */
const Row = ({ label, children, id }: { label: React.ReactNode; children: React.ReactNode; id?: string }) => (
    <section id={id} className="grid grid-cols-12 gap-x-5 gap-y-4 border-t border-rule pt-6 pb-20 md:pb-24">
        <Reveal className="col-span-12 md:col-span-3">
            <div className="label">{label}</div>
        </Reveal>
        <Reveal className="col-span-12 md:col-span-9" delay={0.1}>
            {children}
        </Reveal>
    </section>
);

const Lead = ({ children }: { children: React.ReactNode }) => (
    <p className="text-[20px] md:text-[24px] leading-[1.4] tracking-[-0.01em] text-ink/90 max-w-[42ch]">{children}</p>
);

const Body = ({ children }: { children: React.ReactNode }) => (
    <p className="text-[16px] leading-[1.7] text-ink/75 max-w-[64ch]">{children}</p>
);

const MotionPreview = ({ type }: { type: string }) => {
    const bubble =
        'M50 5C25.1 5 5 25.1 5 50s20.1 45 45 45c5.5 0 10.7-1 15.6-2.8L80 105l-1.5-14.5C88 82.5 95 70 95 50 95 25.1 74.9 5 50 5Z';
    if (type === 'eye-tracking')
        return (
            <svg viewBox="0 0 100 110" className="w-20 h-20" fill="none">
                <path d={bubble} stroke="#E6E6E5" strokeWidth="4" fill="#252525" />
                <motion.g
                    animate={{ x: [0, 4, -4, 0], y: [0, 3, -3, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <circle cx="40" cy="45" r="4" fill="#E6E6E5" />
                    <circle cx="60" cy="45" r="4" fill="#E6E6E5" />
                </motion.g>
            </svg>
        );
    if (type === 'status-motion')
        return (
            <motion.svg
                viewBox="0 0 100 110"
                className="w-20 h-20"
                fill="none"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
                <path d={bubble} stroke="#E6E6E5" strokeWidth="4" fill="#252525" />
                <circle cx="40" cy="45" r="4" fill="#E6E6E5" />
                <circle cx="60" cy="45" r="4" fill="#E6E6E5" />
            </motion.svg>
        );
    if (type === 'drag-drop')
        return (
            <div className="relative w-24 h-24 flex items-center justify-center">
                <motion.div
                    animate={{ scale: [1, 1.15, 1], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 border-2 border-dashed border-signal"
                />
                <svg viewBox="0 0 100 110" className="w-12 h-12" fill="none">
                    <path d={bubble} stroke="#E6E6E5" strokeWidth="5" fill="#252525" />
                </svg>
            </div>
        );
    return null;
};

const Chapter = ({ c, i, onOpen }: { c: Impl; i: number; onOpen: (s: string) => void }) => {
    const { label, title } = splitChapter(c.title, i);
    const items = c.items ?? [];
    const grid = c.layout === 'grid' || (items.length > 0 && items.every((it) => it.isAnimation));
    return (
        <Row label={label}>
            <h2 className="text-[26px] md:text-[34px] leading-[1.15] font-semibold tracking-[-0.015em] text-ink/90 max-w-[22ch]">{title}</h2>
            {c.desc && (
                <div className="mt-6">
                    <Body>{c.desc}</Body>
                </div>
            )}
            {c.image && (
                <div className="mt-10">
                    <Figure src={c.image} alt={title} onOpen={onOpen} />
                </div>
            )}
            {items.length > 0 && (
                <div
                    className={`mt-10 grid gap-x-5 ${
                        grid ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10' : 'grid-cols-1 gap-y-14'
                    }`}
                >
                    {items.map((it, k) => (
                        <div key={k}>
                            {it.image && <Figure src={it.image} alt={it.title} onOpen={onOpen} />}
                            {it.isAnimation && (
                                <div className="aspect-[4/3] rounded-lg border border-rule bg-paper flex items-center justify-center">
                                    <MotionPreview type={it.isAnimation} />
                                </div>
                            )}
                            <div className={`${it.image || it.isAnimation ? 'mt-3' : 'border-t border-rule pt-4'} text-[14px]`}>
                                <div className="flex gap-3">
                                    <span className="tabular-nums text-mute">{String(k + 1).padStart(2, '0')}</span>
                                    <span className="font-medium">{it.title.trim()}</span>
                                </div>
                                {it.desc && <p className="mt-1 pl-8 text-mute leading-relaxed max-w-[56ch]">{it.desc}</p>}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </Row>
    );
};

const ListCols = ({ cols }: { cols: { heading: string; items: { title: string; desc?: string }[] }[] }) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-5 gap-y-10">
        {cols.map((col) => (
            <div key={col.heading}>
                <div className="label text-mute mb-4">{col.heading}</div>
                <ol className="border-t border-rule">
                    {col.items.map((it, k) => (
                        <li key={k} className="py-4 border-b border-rule text-[14px] leading-relaxed">
                            <span className="tabular-nums text-mute mr-3">{String(k + 1).padStart(2, '0')}</span>
                            {it.title ? (
                                <>
                                    <span className="font-medium">{it.title}</span>
                                    {it.desc && <p className="mt-1 text-mute">{it.desc}</p>}
                                </>
                            ) : (
                                <span>{it.desc}</span>
                            )}
                        </li>
                    ))}
                </ol>
            </div>
        ))}
    </div>
);

const Quote = ({ children }: { children: React.ReactNode }) => (
    <blockquote className="mt-10 border-l-[3px] border-ink/80 pl-4 text-[17px] leading-[1.6] text-ink/85 max-w-[60ch]">
        {children}
    </blockquote>
);

/* ---------- page ---------- */

const CaseStudyPage = () => {
    const { slug } = useParams();
    const work = findWork(slug);
    const [lightbox, setLightbox] = useState<string | null>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    useEffect(() => {
        if (!work) return;
        document.title = `${work.name} — Aiden Kim`;
        return () => {
            document.title = 'Aiden Kim — AI Product Designer';
        };
    }, [work]);

    useEffect(() => {
        if (!lightbox) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setLightbox(null);
        window.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [lightbox]);

    if (!work) return <Navigate to="/" replace />;

    const p = work.project;
    const idx = works.indexOf(work);
    const next = works[(idx + 1) % works.length];
    const v = p.validation;

    const solutionItems = (p.strategy?.solutions ?? []).map((s) => ({
        title: '',
        desc: s.charAt(0).toUpperCase() + s.slice(1),
    }));

    return (
        <div className="min-h-screen">
            <main id="main">
            <article className="wrap pt-10 md:pt-16">
                <Reveal onMount y={12}>
                    <div className="flex items-center justify-between text-[14px] text-mute">
                        <nav className="flex items-center gap-1">
                            <Link to="/#work" className="-ml-2 px-2 py-1 block-hover hover:text-ink/90">Selected work</Link>
                            <span>/</span>
                            <span className="px-2 py-1 text-ink/80">{work.name}</span>
                        </nav>
                        <span className="tabular-nums">
                            {work.num} / {String(works.length).padStart(2, '0')}
                        </span>
                    </div>
                </Reveal>

                {p.coverImage && (
                    <Reveal onMount delay={0.05} y={24} duration={1.4}>
                        <button
                            type="button"
                            onClick={() => setLightbox(p.coverImage!)}
                            className="mt-6 block w-full overflow-hidden rounded-lg border border-rule bg-paper cursor-zoom-in"
                        >
                            <img src={p.coverImage} alt={work.name} className="w-full aspect-[16/9] md:aspect-[21/8] object-cover" />
                        </button>
                    </Reveal>
                )}

                <header className="pt-12 md:pt-16 pb-6 max-w-[900px]">
                    <Reveal onMount delay={0.1}>
                        <h1 className="display text-[clamp(40px,6vw,64px)] leading-[1.05]">{work.name}</h1>
                    </Reveal>
                    <Reveal onMount delay={0.15}>
                        <p className="mt-3 text-[19px] md:text-[22px] text-mute">{work.subtitle}</p>
                    </Reveal>
                </header>

                <Reveal onMount delay={0.2}>
                    <dl className="max-w-[760px] pb-10 text-[14px]">
                        {[
                            ['◎', 'Role', p.role],
                            ['◷', 'Duration', p.duration],
                            ['▤', 'Category', p.category],
                            ['⚑', 'Tag', p.tag],
                            ['⚒', 'Tools', p.tools?.join(', ')],
                        ]
                            .filter(([, , val]) => val)
                            .map(([icon, label, val]) => (
                                <div key={label} className="grid grid-cols-[130px_1fr] md:grid-cols-[150px_1fr] py-1.5">
                                    <dt className="flex items-center gap-2 text-mute">
                                        <span className="w-4 text-center text-[13px]" aria-hidden>{icon}</span>
                                        {label}
                                    </dt>
                                    <dd className="text-ink/85">{val}</dd>
                                </div>
                            ))}
                        <div className="grid grid-cols-[130px_1fr] md:grid-cols-[150px_1fr] py-1.5">
                            <dt className="flex items-center gap-2 text-mute">
                                <span className="w-4 text-center text-[13px]" aria-hidden>↗</span>
                                Links
                            </dt>
                            <dd className="flex flex-wrap gap-x-4">
                                {p.previewUrl && (
                                    <a href={p.previewUrl} target="_blank" rel="noopener noreferrer" className="text-signal link-u">
                                        Live demo ↗
                                    </a>
                                )}
                                {p.appStoreUrl && (
                                    <a href={p.appStoreUrl} target="_blank" rel="noopener noreferrer" className="text-signal link-u">
                                        App Store ↗
                                    </a>
                                )}
                                {!p.previewUrl && !p.appStoreUrl && (
                                    <span className="text-mute">{p.confidential ? 'Under NDA' : 'Empty'}</span>
                                )}
                            </dd>
                        </div>
                    </dl>
                </Reveal>

                {p.confidentialNotice && (
                    <Reveal>
                        <div className="mb-16 flex gap-3 rounded-lg bg-paper p-4 text-[14px] leading-relaxed max-w-[860px]">
                            <span className="text-[18px] leading-6" aria-hidden>🔒</span>
                            <p className="text-ink/75">
                                <span className="font-semibold text-ink/90">Confidential. </span>
                                {p.confidentialNotice}
                            </p>
                        </div>
                    </Reveal>
                )}

                {p.overview && (
                    <Row label="Overview">
                        <Lead>{p.overview}</Lead>
                        {p.overviewImage && (
                            <div className="mt-10">
                                <Figure src={p.overviewImage} alt="Overview" onOpen={setLightbox} />
                            </div>
                        )}
                    </Row>
                )}

                {p.challenge && (
                    <Row label="Challenge">
                        <Body>{p.challenge}</Body>
                    </Row>
                )}

                {p.collaboration && (
                    <Row label="Team">
                        <Body>{p.collaboration.myRole}</Body>
                        <ul className="mt-8 border-t border-rule">
                            {p.collaboration.teams.map((t) => (
                                <li key={t.name} className="grid grid-cols-12 gap-x-5 py-4 border-b border-rule text-[14px]">
                                    <span className="col-span-12 md:col-span-4 font-medium">{t.name}</span>
                                    <span className="col-span-12 md:col-span-8 text-mute">{t.contribution}</span>
                                </li>
                            ))}
                        </ul>
                    </Row>
                )}

                {p.strategy && (
                    <Row label="Strategy">
                        <ListCols
                            cols={[
                                { heading: 'Goals', items: p.strategy.goals },
                                { heading: 'Hypotheses', items: p.strategy.hypotheses },
                                ...(solutionItems.length ? [{ heading: 'Solutions', items: solutionItems }] : []),
                            ]}
                        />
                    </Row>
                )}

                {p.implementation?.map((c, i) => (
                    <Chapter key={i} c={c} i={i} onOpen={setLightbox} />
                ))}

                {v?.collection && (
                    <Row label="Validation · Data">
                        <h2 className="text-[26px] md:text-[34px] leading-[1.15] font-semibold tracking-[-0.015em] text-ink/90">{v.collection.title}</h2>
                        <div className="mt-6"><Body>{v.collection.desc}</Body></div>
                        {v.collection.image && <div className="mt-10"><Figure src={v.collection.image} alt={v.collection.title} onOpen={setLightbox} /></div>}
                        {v.collection.details && (
                            <ul className="mt-8 border-t border-rule">
                                {v.collection.details.map((d) => (
                                    <li key={d.label} className="grid grid-cols-12 gap-x-5 py-4 border-b border-rule text-[14px]">
                                        <span className="col-span-12 md:col-span-4 font-medium">{d.label}</span>
                                        <span className="col-span-12 md:col-span-8 text-mute">{d.value}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {v.collection.insight && <Quote>{v.collection.insight}</Quote>}
                    </Row>
                )}

                {v?.abandonmentAnalysis && (
                    <Row label="Validation · Patience">
                        <h2 className="text-[26px] md:text-[34px] leading-[1.15] font-semibold tracking-[-0.015em] text-ink/90">{v.abandonmentAnalysis.title}</h2>
                        <div className="mt-6"><Body>{v.abandonmentAnalysis.desc}</Body></div>
                        {v.abandonmentAnalysis.image && <div className="mt-10"><Figure src={v.abandonmentAnalysis.image} alt={v.abandonmentAnalysis.title} onOpen={setLightbox} /></div>}
                        {v.abandonmentAnalysis.results && (
                            <div className="mt-10"><ListCols cols={[{ heading: 'Findings', items: v.abandonmentAnalysis.results }]} /></div>
                        )}
                        {v.abandonmentAnalysis.quote && <Quote>{v.abandonmentAnalysis.quote}</Quote>}
                    </Row>
                )}

                {v?.feedbackAnalysis && (
                    <Row label="Validation · Behaviour">
                        <h2 className="text-[26px] md:text-[34px] leading-[1.15] font-semibold tracking-[-0.015em] text-ink/90">{v.feedbackAnalysis.title}</h2>
                        <div className="mt-6"><Body>{v.feedbackAnalysis.desc}</Body></div>
                        {v.feedbackAnalysis.image && <div className="mt-10"><Figure src={v.feedbackAnalysis.image} alt={v.feedbackAnalysis.title} onOpen={setLightbox} /></div>}
                        <div className="mt-10">
                            <ListCols
                                cols={[
                                    ...(v.feedbackAnalysis.metrics ? [{ heading: 'Signals', items: v.feedbackAnalysis.metrics }] : []),
                                    ...(v.feedbackAnalysis.results ? [{ heading: 'Results', items: v.feedbackAnalysis.results }] : []),
                                ]}
                            />
                        </div>
                        {v.feedbackAnalysis.quote && <Quote>{v.feedbackAnalysis.quote}</Quote>}
                    </Row>
                )}

                {v?.strategyRefinement && (
                    <Row label="Evaluation">
                        <h2 className="text-[26px] md:text-[34px] leading-[1.15] font-semibold tracking-[-0.015em] text-ink/90">{v.strategyRefinement.title}</h2>
                        <div className="mt-6"><Body>{v.strategyRefinement.desc}</Body></div>
                        {v.strategyRefinement.image && <div className="mt-10"><Figure src={v.strategyRefinement.image} alt={v.strategyRefinement.title} onOpen={setLightbox} /></div>}
                        {v.strategyRefinement.subSections?.map((s) => (
                            <div key={s.title} className="mt-14">
                                <h3 className="text-[20px] tracking-tight font-medium">{s.title}</h3>
                                <div className="mt-3"><Body>{s.desc}</Body></div>
                                {s.images && (
                                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                                        {s.images.map((src) => <Figure key={src} src={src} alt={s.title} onOpen={setLightbox} />)}
                                    </div>
                                )}
                            </div>
                        ))}
                    </Row>
                )}

                {v?.finalDirection && (
                    <Row label="Direction">
                        <h2 className="text-[26px] md:text-[34px] leading-[1.15] font-semibold tracking-[-0.015em] text-ink/90">{v.finalDirection.title}</h2>
                        <div className="mt-6"><Body>{v.finalDirection.desc}</Body></div>
                    </Row>
                )}

                {p.insights && (
                    <Row label="Takeaways">
                        <ol>
                            {p.insights.map((s, k) => (
                                <li key={k} className="grid grid-cols-12 gap-x-5 py-5 border-b border-rule">
                                    <span className="col-span-2 md:col-span-1 tabular-nums text-mute text-[14px]">{String(k + 1).padStart(2, '0')}</span>
                                    <span className="col-span-10 md:col-span-11 text-[18px] md:text-[22px] tracking-tight leading-snug">{s}</span>
                                </li>
                            ))}
                        </ol>
                    </Row>
                )}
            </article>
            </main>

            {/* Next project */}
            <div className="wrap pb-8">
                <Reveal>
                    <Link
                        to={`/work/${next.slug}`}
                        className="group flex items-center gap-5 rounded-lg border border-rule bg-paper p-4 md:p-5 transition-colors duration-500 hover:bg-raise"
                    >
                        <div className="h-16 w-24 md:h-20 md:w-32 shrink-0 overflow-hidden rounded-md bg-raise">
                            {next.project.coverImage && (
                                <img
                                    src={next.project.coverImage}
                                    alt=""
                                    className="h-full w-full object-cover slow-zoom group-hover:scale-[1.06]"
                                />
                            )}
                        </div>
                        <div className="min-w-0">
                            <div className="label">Next project · {next.num}</div>
                            <div className="mt-1 text-[20px] md:text-[26px] font-semibold tracking-[-0.015em] text-ink/90 truncate">
                                {next.name}
                            </div>
                        </div>
                        <span className="ml-auto text-[22px] text-mute transition-transform duration-500 group-hover:translate-x-1">→</span>
                    </Link>
                </Reveal>
            </div>

            <SiteContact />
            <BottomBlur />

            {lightbox && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Image preview"
                    onClick={() => setLightbox(null)}
                    className="fixed inset-0 z-[100] bg-canvas/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
                >
                    <img src={lightbox} alt="" className="max-h-full max-w-full object-contain rounded-lg" />
                    <button className="absolute top-4 right-5 rounded-md px-2 py-1 text-[13px] text-mute block-hover hover:text-ink/90" onClick={() => setLightbox(null)}>
                        Close (Esc)
                    </button>
                </div>
            )}
        </div>
    );
};

export default CaseStudyPage;
