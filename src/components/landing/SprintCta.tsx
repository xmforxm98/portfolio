import { motion } from 'framer-motion';
import { Mail, Linkedin } from 'lucide-react';

const EMAIL = 'yongwoo.kim@strate.design';
const MAILTO =
    'mailto:yongwoo.kim@strate.design?subject=AI%20Product%20Design%20%2F%202-Week%20Sprint%20Inquiry';
const LINKEDIN = 'https://www.linkedin.com/in/aiden-yongwoo-kim';

/**
 * Client-facing availability strip: the first thing a recruiter or founder
 * should see on the landing screen — what he does, how to start, how to reach him.
 */
const SprintCta: React.FC = () => {
    return (
        <motion.aside
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 w-full max-w-[620px] px-2"
        >
            <div className="relative rounded-[28px] border border-black/[0.06] bg-white/45 backdrop-blur-xl px-6 py-6 md:px-8 shadow-[0_18px_60px_rgba(0,0,0,0.045)]">
                <div className="flex items-center justify-center gap-2.5">
                    <span className="relative flex h-2 w-2 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                    </span>
                    <span className="text-[10px] md:text-[11px] font-black tracking-[0.16em] uppercase text-[#1a1a1a]">
                        Available for 2-Week AI UX Sprints &amp; Fractional Design Lead
                    </span>
                </div>

                <p className="mt-2.5 text-center text-[9px] md:text-[10px] font-bold tracking-[0.3em] uppercase text-[#a8a49c]">
                    Remote · US / EU / MENA overlap
                </p>

                <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-black/10 to-transparent" />

                <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5">
                    <a
                        href={MAILTO}
                        className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1a1a1a] px-5 py-2.5 text-[10px] font-black tracking-[0.14em] uppercase text-white transition-all hover:bg-black hover:scale-[1.02] active:scale-95"
                    >
                        <Mail size={13} className="opacity-70 group-hover:opacity-100 transition-opacity" />
                        {EMAIL}
                    </a>
                    <a
                        href={LINKEDIN}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-black/10 bg-white/40 px-5 py-2.5 text-[10px] font-black tracking-[0.14em] uppercase text-gray-500 transition-all hover:text-black hover:border-black/20 hover:bg-white/80 hover:scale-[1.02] active:scale-95"
                    >
                        <Linkedin size={13} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                        LinkedIn
                    </a>
                </div>
            </div>
        </motion.aside>
    );
};

export default SprintCta;
