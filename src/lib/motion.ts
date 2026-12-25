import type { Variants, Transition } from 'framer-motion';

/**
 * Shared motion vocabulary.
 *
 * One curve does almost all the work: an exponential deceleration that arrives
 * without overshoot. Anything that "lands" (a section, a panel, a headline)
 * uses `confident`. Only small tactile controls get `tactile`, which overshoots
 * a little because a button should feel pressed back.
 */
export const confident = [0.16, 1, 0.3, 1] as const;
export const tactile = [0.34, 1.56, 0.64, 1] as const;

export const spring: Transition = { type: 'spring', stiffness: 220, damping: 30, mass: 0.9 };
export const springSoft: Transition = { type: 'spring', stiffness: 120, damping: 24, mass: 1 };

/** Viewport config every scroll reveal shares, so the whole page reveals on one rhythm. */
export const viewportOnce = { once: true, amount: 0.25, margin: '0px 0px -12% 0px' } as const;

/** Rise + fade. The workhorse, but never the whole story — pair it with something. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: confident } },
};

/** A line of type unmasking itself from below its own baseline. */
export const unmask: Variants = {
  hidden: { opacity: 0, y: '58%', filter: 'blur(6px)' },
  show: { opacity: 1, y: '0%', filter: 'blur(0px)', transition: { duration: 0.85, ease: confident } },
};

/** Parent that hands its children a cadence. Cap the tail so long lists never drag. */
export const stagger = (each = 0.07, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: each, delayChildren: delay } },
});

/** Cards arriving as a set: slightly deeper travel, a touch of scale. */
export const cardIn: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: confident } },
};
