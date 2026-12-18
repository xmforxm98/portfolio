import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SiteContact, SiteHeader } from '../components/site/SiteChrome';
import { findWork, splitChapter, works } from '../lib/projects';
import type { Project } from '../types/chat';

type Impl = NonNullable<Project['implementation']>[number];

/* ---------- small building blocks ---------- */

const Figure = ({ src, alt, onOpen }: { src: string; alt: string; onOpen: (s: string) => void }) => (
    <button type="button" onClick={() => onOpen(src)} className="block w-full bg-paper cursor-zoom-in">
        <img src={src} alt={alt} loading="lazy" className="w-full h-auto" />
    </button>
);

/** A numbered row: label in the left 3 columns, content in the right 9. */
const Row = ({ label, children, id }: { label: React.ReactNode; children: React.ReactNode; id?: string }) => (
    <section id={id} className="grid grid-cols-12 gap-x-5 gap-y-5 border-t border-ink pt-6 pb-20 md:pb-28">
        <div className="col-span-12 md:col-span-3 label text-mute">{label}</div>
        <div className="col-span-12 md:col-span-9">{children}</div>
    </section>
);

const Lead = ({ children }: { children: React.ReactNode }) => (
    <p className="text-[20px] md:text-[26px] leading-[1.3] tracking-tight max-w-[40ch]">{children}</p>
);

const Body = ({ children }: { children: React.ReactNode }) => (
    <p className="text-[16px] leading-[1.65] text-ink/80 max-w-[62ch]">{children}</p>
);

const MotionPreview = ({ type }: { type: string }) => {
    const bubble =
        'M50 5C25.1 5 5 25.1 5 50s20.1 45 45 45c5.5 0 10.7-1 15.6-2.8L80 105l-1.5-14.5C88 82.5 95 70 95 50 95 25.1 74.9 5 50 5Z';
    if (type === 'eye-tracking')
        return (
            <svg viewBox="0 0 100 110" className="w-20 h-20" fill="none">
                <path d={bubble} stroke="#0a0a0a" strokeWidth="4" fill="white" />
                <motion.g
                    animate={{ x: [0, 4, -4, 0], y: [0, 3, -3, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <circle cx="40" cy="45" r="4" fill="#0a0a0a" />
                    <circle cx="60" cy="45" r="4" fill="#0a0a0a" />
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
                <path d={bubble} stroke="#0a0a0a" strokeWidth="4" fill="white" />
                <circle cx="40" cy="45" r="4" fill="#0a0a0a" />
                <circle cx="60" cy="45" r="4" fill="#0a0a0a" />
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
                    <path d={bubble} stroke="#0a0a0a" strokeWidth="5" fill="white" />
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
            <h3 className="text-[28px] md:text-[40px] leading-[1.05] tracking-tight max-w-[22ch]">{title}</h3>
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
                                <div className="aspect-[4/3] bg-paper flex items-center justify-center">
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
    <blockquote className="mt-10 border-l-2 border-signal pl-5 text-[18px] leading-[1.5] tracking-tight max-w-[56ch]">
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
        document.title = `${work.name} — Yongwoo Kim`;
        return () => {
            document.title = 'Yongwoo Kim — AI Product Designer';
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
            <SiteHeader />

            <article className="wrap pt-10 md:pt-16">
                <div className="flex justify-between text-[13px] text-mute">
                    <Link to="/#work" className="link-u">← All work</Link>
                    <span className="tabular-nums">
                        {work.num} / {String(works.length).padStart(2, '0')}
                    </span>
                </div>

                <header className="pt-16 md:pt-24 pb-12">
                    <div className="label text-mute">{p.category}</div>
                    <h1 className="display mt-5 text-[clamp(44px,8vw,128px)] leading-[0.92]">{work.name}</h1>
                    <p className="mt-6 text-[20px] md:text-[26px] tracking-tight text-mute max-w-[36ch]">{work.subtitle}</p>
                </header>

                <dl className="grid grid-cols-12 gap-x-5 gap-y-8 border-t border-ink pt-5 pb-12 text-[14px]">
                    <div className="col-span-12 md:col-span-3">
                        <dt className="label text-mute mb-2">Role</dt>
                        <dd className="max-w-[28ch]">{p.role}</dd>
                    </div>
                    <div className="col-span-6 md:col-span-3">
                        <dt className="label text-mute mb-2">Duration</dt>
                        <dd>{p.duration}</dd>
                        <dd className="text-mute">{p.tag}</dd>
                    </div>
                    <div className="col-span-6 md:col-span-3">
                        <dt className="label text-mute mb-2">Tools</dt>
                        <dd>{p.tools?.join(', ')}</dd>
                    </div>
                    <div className="col-span-12 md:col-span-3">
                        <dt className="label text-mute mb-2">Links</dt>
                        {p.previewUrl || p.appStoreUrl ? (
                            <>
                                {p.previewUrl && (
                                    <dd>
                                        <a href={p.previewUrl} target="_blank" rel="noopener noreferrer" className="link-u">
                                            Live demo ↗
                                        </a>
                                    </dd>
                                )}
                                {p.appStoreUrl && (
                                    <dd>
                                        <a href={p.appStoreUrl} target="_blank" rel="noopener noreferrer" className="link-u">
                                            App Store ↗
                                        </a>
                                    </dd>
                                )}
                            </>
                        ) : (
                            <dd className="text-mute">{p.confidential ? 'Under NDA' : '—'}</dd>
                        )}
                    </div>
                </dl>

                {p.coverImage && (
                    <div className="mb-20 md:mb-28">
                        <Figure src={p.coverImage} alt={work.name} onOpen={setLightbox} />
                    </div>
                )}

                {p.confidentialNotice && (
                    <p className="mb-20 border border-rule p-5 text-[13px] text-mute leading-relaxed max-w-[80ch]">
                        <span className="text-ink font-medium">Confidential. </span>
                        {p.confidentialNotice}
                    </p>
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
                        <h3 className="text-[28px] md:text-[40px] leading-[1.05] tracking-tight">{v.collection.title}</h3>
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
                        <h3 className="text-[28px] md:text-[40px] leading-[1.05] tracking-tight">{v.abandonmentAnalysis.title}</h3>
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
                        <h3 className="text-[28px] md:text-[40px] leading-[1.05] tracking-tight">{v.feedbackAnalysis.title}</h3>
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
                        <h3 className="text-[28px] md:text-[40px] leading-[1.05] tracking-tight">{v.strategyRefinement.title}</h3>
                        <div className="mt-6"><Body>{v.strategyRefinement.desc}</Body></div>
                        {v.strategyRefinement.image && <div className="mt-10"><Figure src={v.strategyRefinement.image} alt={v.strategyRefinement.title} onOpen={setLightbox} /></div>}
                        {v.strategyRefinement.subSections?.map((s) => (
                            <div key={s.title} className="mt-14">
                                <h4 className="text-[20px] tracking-tight font-medium">{s.title}</h4>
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
                        <h3 className="text-[28px] md:text-[40px] leading-[1.05] tracking-tight">{v.finalDirection.title}</h3>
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

            {/* Next project */}
            <Link to={`/work/${next.slug}`} className="group block border-t border-ink">
                <div className="wrap grid grid-cols-12 gap-x-5 py-16 md:py-24 items-end">
                    <div className="col-span-12 md:col-span-8">
                        <div className="label text-mute">Next project — {next.num}</div>
                        <div className="display mt-4 text-[clamp(36px,6vw,96px)] leading-[0.95] group-hover:text-signal transition-colors">
                            {next.name} →
                        </div>
                    </div>
                    <div className="hidden md:block col-span-3 col-start-10 aspect-[4/3] bg-paper overflow-hidden">
                        {next.project.coverImage && (
                            <img src={next.project.coverImage} alt="" className="h-full w-full object-cover" />
                        )}
                    </div>
                </div>
            </Link>

            <SiteContact />

            {lightbox && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Image preview"
                    onClick={() => setLightbox(null)}
                    className="fixed inset-0 z-[100] bg-white/95 flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
                >
                    <img src={lightbox} alt="" className="max-h-full max-w-full object-contain" />
                    <button className="absolute top-4 right-5 text-[13px] link-u" onClick={() => setLightbox(null)}>
                        Close (Esc)
                    </button>
                </div>
            )}
        </div>
    );
};

export default CaseStudyPage;
