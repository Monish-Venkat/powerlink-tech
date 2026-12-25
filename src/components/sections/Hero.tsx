import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, MessageCircle } from 'lucide-react';
import CircuitHero from '@/components/CircuitHero';
import { confident } from '@/lib/motion';
import { whatsappHref } from '@/lib/contact';

const HEADLINE = ['When the grid', 'drops,', 'you won’t.'];

/**
 * The one authored moment on the page.
 *
 * Everything here is built on a single idea: the hero is a circuit coming to
 * life. The headline is dark and unlit for a beat, then each line unmasks from
 * behind the line above it while the trace network behind it starts carrying
 * charge. On scroll the whole thing is a depth stack — the canvas drifts slowly,
 * the copy leaves faster and defocuses, so the hero recedes *behind* the page
 * rather than being pushed off the top of it. That depth is what makes the next
 * section feel like the same continuous surface instead of the next slide.
 */
const Hero = ({ onExplore }: { onExplore: () => void }) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-42%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const copyBlur = useTransform(scrollYProgress, [0, 0.8], ['blur(0px)', 'blur(10px)']);
  const canvasY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const canvasScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const stage = reduce ? {} : { initial: 'hidden' as const, animate: 'show' as const };

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-4 pb-44 pt-32 text-primary-light sm:pb-32"
    >
      {/* Depth layer 1 — the live circuit. */}
      <motion.div style={reduce ? undefined : { y: canvasY, scale: canvasScale }} className="absolute inset-0 z-0">
        <CircuitHero />
      </motion.div>

      {/* Depth layer 2 — ambient wells. Copper stays rationed to one, low. */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="hero-orb-1 absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-accent-blue/20 blur-3xl" />
        <div className="hero-orb-2 absolute -bottom-52 -left-40 h-[30rem] w-[30rem] rounded-full bg-accent-amber/10 blur-3xl" />
      </div>

      {/* The horizon. A lit floor line rather than a section edge. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-64 bg-gradient-to-t from-primary-black via-primary-black/70 to-transparent" />
      <div className="rule-live pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-px opacity-70" />

      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity, filter: copyBlur }}
        className="container relative z-10 mx-auto max-w-5xl"
      >
        <motion.div
          {...stage}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } }}
        >
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: confident } },
            }}
            className="mb-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-primary-light/60"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-subtle-pulse rounded-full bg-accent-cyan" />
            </span>
            Power backup, solar &amp; security · Bangalore
          </motion.p>

          <h1 className="font-display text-[clamp(2.5rem,9.5vw,6.75rem)] font-bold leading-[0.94] tracking-[-0.045em]">
            {HEADLINE.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`relative block w-fit ${i === 2 ? 'text-accent-amber' : ''}`}
                  variants={{
                    hidden: { y: '105%' },
                    show: { y: '0%', transition: { duration: 0.9, ease: confident } },
                  }}
                >
                  {line}
                  {i === 2 && (
                    <motion.span
                      aria-hidden="true"
                      initial={reduce ? false : { scaleX: 0 }}
                      animate={reduce ? undefined : { scaleX: 1 }}
                      transition={{ duration: 1.1, ease: confident, delay: 1.05 }}
                      className="absolute -bottom-1 left-0 block h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-accent-amber via-accent-amber/60 to-transparent"
                    />
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: confident } },
            }}
            className="mt-10 max-w-xl text-lg leading-relaxed text-primary-light/65 md:text-xl"
          >
            UPS systems, inverter batteries, rooftop solar and Hikvision CCTV — supplied,
            installed and maintained by the same people, across Bangalore.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: confident } },
            }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary-light px-7 py-4 font-semibold text-primary-dark transition-transform duration-300 ease-confident hover:scale-[1.03] active:scale-[0.97]"
            >
              See what we fit
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-confident group-hover:translate-x-1" />
            </button>
            <a
              href={whatsappHref('a free site assessment')}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-primary-light/25 px-7 py-4 font-semibold text-primary-light transition-all duration-300 ease-confident hover:border-green-400/60 hover:bg-green-500/10 hover:text-green-300"
            >
              <MessageCircle className="h-4 w-4" />
              Get a free site assessment
            </a>
          </motion.div>

          {/* Proof, as one continuous line — not a row of metric tiles. */}
          <motion.p
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { duration: 0.9, ease: confident } },
            }}
            className="mt-14 flex flex-wrap items-stretch gap-x-8 gap-y-4 border-t border-primary-light/10 pt-6"
          >
            {[
              { k: '18 years', v: 'fitting systems in Bangalore' },
              { k: '1500+', v: 'customers since 2008' },
              { k: '6 brands', v: 'we are authorized to sell' },
            ].map((stat) => (
              <span key={stat.k} className="block">
                <span className="block font-display text-2xl font-bold text-primary-light md:text-[1.75rem]">
                  {stat.k}
                </span>
                <span className="mt-0.5 block text-xs text-primary-light/55">{stat.v}</span>
              </span>
            ))}
          </motion.p>
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={onExplore}
        initial={reduce ? undefined : { opacity: 0 }}
        animate={reduce ? undefined : { opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        aria-label="Scroll to products"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-primary-light/55 transition-colors duration-300 hover:text-accent-cyan"
      >
        <span className="text-[11px] uppercase tracking-[0.25em]">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-gentle-float" />
      </motion.button>
    </section>
  );
};

export default Hero;
