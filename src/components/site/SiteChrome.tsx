import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { contactInfo } from '../../data/portfolio';

export const MAILTO =
    'mailto:yongwoo.kim@strate.design?subject=AI%20Product%20Design%20%2F%202-Week%20Sprint%20Inquiry';

/** Section label in the Swiss "(01) Title" style. */
export const SectionLabel = ({ num, children }: { num: string; children: React.ReactNode }) => (
    <div className="label flex gap-3">
        <span className="tabular-nums">({num})</span>
        <span>{children}</span>
    </div>
);

export const SiteHeader = () => {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header
            className={`sticky top-0 z-50 bg-white/90 backdrop-blur-md transition-[border-color] ${
                scrolled ? 'border-b border-rule' : 'border-b border-transparent'
            }`}
        >
            <div className="wrap grid grid-cols-12 gap-x-5 h-14 items-center text-[13px]">
                <Link to="/" className="col-span-6 md:col-span-3 font-medium tracking-tight">
                    Yongwoo Kim
                </Link>
                <span className="hidden md:block col-span-3 text-mute">AI Product Designer</span>
                <span className="hidden md:flex col-span-3 items-center gap-2 text-mute">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
                    Available for sprints
                </span>
                <nav className="col-span-6 md:col-span-3 flex justify-end gap-5">
                    <Link to="/#work" className="link-u">Work</Link>
                    <Link to="/#about" className="link-u">About</Link>
                    <Link to="/#contact" className="link-u">Contact</Link>
                </nav>
            </div>
        </header>
    );
};

export const SiteContact = () => (
    <footer id="contact" className="bg-ink text-white">
        <div className="wrap pt-24 md:pt-32 pb-10">
            <div className="label text-white/50 flex gap-3">
                <span>(04)</span>
                <span>Contact</span>
            </div>
            <h2 className="display mt-8 text-[clamp(40px,8vw,128px)] leading-[0.92]">
                Let’s build
                <br />
                something clear.
            </h2>

            <div className="mt-16 md:mt-24 grid grid-cols-12 gap-x-5 gap-y-10 border-t border-white/15 pt-8 text-[15px]">
                <div className="col-span-12 md:col-span-6">
                    <div className="label text-white/50 mb-3">Email</div>
                    <a href={MAILTO} className="text-[22px] md:text-[32px] tracking-tight link-u">
                        {contactInfo.email}
                    </a>
                </div>
                <div className="col-span-6 md:col-span-3">
                    <div className="label text-white/50 mb-3">Elsewhere</div>
                    <a href={contactInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" className="link-u">
                        LinkedIn ↗
                    </a>
                </div>
                <div className="col-span-6 md:col-span-3">
                    <div className="label text-white/50 mb-3">Working hours</div>
                    <p>Remote · UTC+3/+4</p>
                    <p className="text-white/50">US / EU / MENA overlap</p>
                </div>
            </div>

            <div className="mt-24 flex justify-between text-[12px] text-white/40">
                <span>© {new Date().getFullYear()} Yongwoo Kim</span>
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="link-u">
                    Back to top ↑
                </button>
            </div>
        </div>
    </footer>
);
