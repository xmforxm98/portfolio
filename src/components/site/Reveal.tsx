import { motion, useReducedMotion } from 'framer-motion';

/** The site's single easing: a long, soft settle. */
export const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    /** Distance to rise from, in px. */
    y?: number;
    duration?: number;
    /** Animate on mount instead of when scrolled into view. */
    onMount?: boolean;
};

/** Slow fade-and-rise as content enters the viewport. */
export const Reveal = ({ children, className, delay = 0, y = 28, duration = 1.2, onMount }: RevealProps) => {
    const reduce = useReducedMotion();
    const to = { opacity: 1, y: 0, filter: 'blur(0px)' };
    return (
        <motion.div
            className={className}
            initial={reduce ? false : { opacity: 0, y, filter: 'blur(6px)' }}
            {...(onMount
                ? { animate: to }
                : { whileInView: to, viewport: { once: true, margin: '0px 0px -12% 0px' } })}
            transition={{ duration, delay, ease: EASE }}
        >
            {children}
        </motion.div>
    );
};
