import { motion, useReducedMotion, type Variants } from 'framer-motion';
import type { ElementType, ReactNode } from 'react';
import { confident, rise, stagger, unmask, viewportOnce } from '@/lib/motion';

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds. Use for a deliberate beat between two neighbouring blocks, not for a long queue. */
  delay?: number;
  as?: ElementType;
  variants?: Variants;
};

/**
 * A block that arrives once, when it comes into view.
 *
 * Under `prefers-reduced-motion` the content renders in its final state with no
 * transition at all — never hidden, never waiting on an observer.
 */
export const Reveal = ({ children, className, delay = 0, as, variants = rise }: RevealProps) => {
  const reduce = useReducedMotion();
  const Comp = motion[(as ?? 'div') as 'div'];

  if (reduce) return <Comp className={className}>{children}</Comp>;

  return (
    <Comp
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay }}
    >
      {children}
    </Comp>
  );
};

/**
 * Sets a cadence for its children. Children must be `<RevealItem>` (or any
 * motion element using the `hidden`/`show` variant names).
 */
export const RevealGroup = ({
  children,
  className,
  each = 0.07,
  delay = 0,
  as,
}: RevealProps & { each?: number }) => {
  const reduce = useReducedMotion();
  const Comp = motion[(as ?? 'div') as 'div'];

  if (reduce) return <Comp className={className}>{children}</Comp>;

  return (
    <Comp
      className={className}
      variants={stagger(each, delay)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {children}
    </Comp>
  );
};

export const RevealItem = ({
  children,
  className,
  variants = rise,
  as,
}: Omit<RevealProps, 'delay'>) => {
  const reduce = useReducedMotion();
  const Comp = motion[(as ?? 'div') as 'div'];
  if (reduce) return <Comp className={className}>{children}</Comp>;
  return (
    <Comp className={className} variants={variants}>
      {children}
    </Comp>
  );
};

/**
 * A headline that unmasks word by word from below its own baseline.
 *
 * Each word sits in an `overflow-hidden` sleeve, so the type genuinely slides
 * out from behind the line above it rather than fading in place. Reserved for
 * headline-scale type — at body size the sleeves cost more than they give.
 */
export const MaskedHeading = ({
  text,
  className,
  as: Tag = 'h2',
  delay = 0,
  highlight,
  highlightClassName = 'text-accent-amber',
}: {
  text: string;
  className?: string;
  as?: ElementType;
  delay?: number;
  /** Words (matched case-insensitively, punctuation-insensitively) painted with the accent. */
  highlight?: string[];
  highlightClassName?: string;
}) => {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  // Normalise both sides the same way, so `highlight={['work.']}` and
  // `highlight={['work']}` both match the word "work." in the text.
  const bare = (w: string) => w.replace(/[^\w'-]/g, '').toLowerCase();
  const marked = new Set((highlight ?? []).map(bare));
  const isMarked = (w: string) => marked.has(bare(w));

  if (reduce) {
    return (
      <Tag className={className}>
        {words.map((w, i) => (
          <span key={i} className={isMarked(w) ? highlightClassName : undefined}>
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      <motion.span
        className="inline"
        variants={stagger(0.055, delay)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            // The sleeve. Bottom padding + negative margin gives descenders room
            // to travel without the mask clipping them mid-animation.
            className="inline-flex overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom"
          >
            <motion.span
              variants={unmask}
              className={isMarked(word) ? highlightClassName : undefined}
            >
              {word}
            </motion.span>
            {i < words.length - 1 && <span className="whitespace-pre"> </span>}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
};

/** Fades and lifts on hover with the confident curve — no spring, no wobble. */
export const hoverLift = {
  whileHover: { y: -6, transition: { duration: 0.3, ease: confident } },
  whileTap: { y: -2, scale: 0.99 },
};
