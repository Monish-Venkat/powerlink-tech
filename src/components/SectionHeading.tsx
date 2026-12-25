import type { ElementType, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MaskedHeading } from '@/components/motion/Reveal';
import { confident, viewportOnce } from '@/lib/motion';

/**
 * Every section head on the page.
 *
 * Editorial rather than centred: the title holds the left column and the lede
 * sits beside it, so the eye enters at a consistent place all the way down and
 * the page reads as one document. The icon is fused to the title (never a text
 * label above it), and the rule under the head draws itself left-to-right — the
 * same conductor idea as the spine, at section scale.
 */
const SectionHeading = ({
  icon: Icon,
  title,
  lede,
  highlight,
  dark = true,
  tone = 'teal',
  as = 'h2',
  aside,
}: {
  icon: ElementType;
  title: string;
  lede?: string;
  highlight?: string[];
  dark?: boolean;
  tone?: 'teal' | 'copper';
  as?: ElementType;
  aside?: ReactNode;
}) => {
  const reduce = useReducedMotion();
  const accent = tone === 'copper' ? 'text-accent-amber' : dark ? 'text-accent-cyan' : 'text-accent-blue';
  const iconTint = tone === 'copper' ? 'text-accent-amber' : dark ? 'text-accent-cyan' : 'text-accent-blue';
  const iconBg =
    tone === 'copper'
      ? dark
        ? 'bg-accent-amber/15 border border-accent-amber/30'
        : 'bg-accent-amber/10 border border-accent-amber/20'
      : dark
        ? 'bg-accent-cyan/15 border border-accent-cyan/30'
        : 'bg-accent-blue/10 border border-accent-blue/20';

  return (
    <div className="mb-12 md:mb-16">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
        <div>
          <span
            className={`mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${iconBg} ${iconTint}`}
          >
            <Icon className="h-5 w-5" />
          </span>
          <MaskedHeading
            as={as}
            text={title}
            highlight={highlight}
            highlightClassName={accent}
            className={`font-display text-[clamp(2.1rem,5.2vw,3.6rem)] font-bold leading-[1.01] tracking-[-0.04em] ${
              dark ? 'text-primary-light' : 'text-primary-dark'
            }`}
          />
        </div>

        {(lede || aside) && (
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 18 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.7, ease: confident, delay: 0.12 }}
            className="lg:pb-2"
          >
            {lede && (
              <p className={`text-base leading-relaxed md:text-lg ${dark ? 'text-primary-light/55' : 'text-primary-dark/60'}`}>
                {lede}
              </p>
            )}
            {aside}
          </motion.div>
        )}
      </div>

      <motion.div
        initial={reduce ? undefined : { scaleX: 0 }}
        whileInView={reduce ? undefined : { scaleX: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 1, ease: confident, delay: 0.2 }}
        className={`mt-10 h-px origin-left ${
          dark
            ? 'bg-gradient-to-r from-accent-cyan via-accent-cyan/30 to-transparent'
            : 'bg-gradient-to-r from-accent-blue via-accent-blue/25 to-transparent'
        }`}
      />
    </div>
  );
};

export default SectionHeading;
