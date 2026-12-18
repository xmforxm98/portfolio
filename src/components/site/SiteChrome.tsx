import GradualBlur from '../GradualBlur';
import { Reveal } from './Reveal';
import { contactInfo } from '../../data/portfolio';

export const MAILTO =
    'mailto:yongwoo.kim@strate.design?subject=Hello%20Aiden';

/** Notion-style section heading: small emoji + semibold title. */
export const SectionLabel = ({ icon, children }: { icon: string; children: React.ReactNode }) => (
    <h2 className="flex items-center gap-2.5 text-[22px] md:text-[26px] font-semibold tracking-[-0.01em] text-ink/90">
        <span className="text-[20px] md:text-[22px]" aria-hidden>
            {icon}
        </span>
        {children}
    </h2>
);

/** The soft blur that sits at the bottom of every page. */
export const BottomBlur = () => (
    <GradualBlur
        target="page"
        position="bottom"
        height="9rem"
        responsive={true}
        mobileHeight="4.5rem"
        tabletHeight="6rem"
        strength={3}
        divCount={10}
        curve="bezier"
        exponential={true}
        opacity={1}
        zIndex={60}
    />
);

export const SiteContact = () => (
    <footer id="contact" className="border-t border-rule">
        <div className="wrap pt-24 md:pt-32 pb-44">
            <Reveal>
                <SectionLabel icon="✉️">Contact</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
                <p className="display mt-8 text-[clamp(36px,6vw,80px)] leading-[1.02] max-w-[14ch]">
                    Let’s build something clear.
                </p>
            </Reveal>

            <Reveal delay={0.2}>
                <div className="mt-14 rounded-lg bg-paper p-5 md:p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-[15px]">
                    <div>
                        <div className="label mb-2">Email</div>
                        <a href={MAILTO} className="text-signal text-[18px] link-u">
                            {contactInfo.email}
                        </a>
                    </div>
                    <div>
                        <div className="label mb-2">Elsewhere</div>
                        <a href={contactInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" className="link-u">
                            LinkedIn ↗
                        </a>
                    </div>
                    <div>
                        <div className="label mb-2">Based in</div>
                        <p>Doha, Qatar</p>
                        <p className="text-mute">UTC+3</p>
                    </div>
                </div>
            </Reveal>

            <div className="mt-20 flex justify-between text-[13px] text-mute">
                <span>© {new Date().getFullYear()} Aiden Kim</span>
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="link-u">
                    Back to top ↑
                </button>
            </div>
        </div>
    </footer>
);
