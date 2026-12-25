import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Building2, Shield, Sun, UsersRound, Zap } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Counter from '@/components/motion/Counter';
import { confident, viewportOnce } from '@/lib/motion';

const MILESTONES = [
  {
    year: '2008',
    icon: Zap,
    title: 'The workshop opens',
    body: 'Venkatesan K starts PowerLink with UPS systems and tubular batteries, fitting backup power for homes around Ramamurthy Nagar.',
  },
  {
    year: '2012',
    icon: UsersRound,
    title: 'A service network, not a shop',
    body: 'Automotive batteries and inverter combinations join the range, and the service network spreads across Bangalore. The first thousand customers.',
  },
  {
    year: '2018',
    icon: Shield,
    title: 'Security joins power',
    body: 'A Hikvision partnership adds CCTV, and combined power-plus-security packages become the standard commercial fit.',
  },
  {
    year: '2023',
    icon: Sun,
    title: 'Solar division',
    body: 'A full solar arm launches with Luminous, and the first 10KW commercial rooftop installations go live.',
  },
];

const Milestone = ({ m, index }: { m: (typeof MILESTONES)[number]; index: number }) => {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6, margin: '0px 0px -8% 0px' });
  const reduce = useReducedMotion();
  const on = reduce || inView;

  return (
    <li ref={ref} className="relative flex gap-6 pb-12 last:pb-0">
      <div className="relative z-10 shrink-0">
        <motion.span
          animate={on ? { scale: 1, opacity: 1 } : { scale: 0.7, opacity: 0.4 }}
          transition={{ duration: 0.55, ease: confident }}
          className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-colors duration-700 ${
            on
              ? 'border-accent-blue/40 bg-accent-blue/10 text-accent-blue shadow-[0_10px_28px_-14px_hsl(var(--accent-blue)/0.9)]'
              : 'border-primary-dark/10 bg-primary-dark/5 text-primary-dark/25'
          }`}
        >
          <m.icon className="h-5 w-5" />
        </motion.span>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, x: 18 }}
        animate={on ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 0.6, ease: confident, delay: 0.08 }}
        className="pt-1"
      >
        <span className="font-display text-sm font-bold tracking-[0.16em] text-accent-amber">
          {m.year}
        </span>
        <h3 className="mt-1.5 font-display text-lg font-bold text-primary-dark md:text-xl">
          {m.title}
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-primary-dark/60">{m.body}</p>
      </motion.div>
      <span className="sr-only">{index + 1}</span>
    </li>
  );
};

/**
 * Who the company is, told as the one thing a local dealer has that a
 * marketplace does not: a continuous history in one place.
 *
 * The timeline's conductor is drawn by scroll, matching the page spine —
 * the same idea at a smaller scale, so the device reads as a signature rather
 * This chapter is a light panel cut into the dark ground — the page's device
 * for "a different kind of chapter". The switch to daylight is the point: this
 * is the human part of the story, and it should not look like the catalogue.
 */
const Story = () => {
  const listRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 65%'] });
  const draw = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="story" className="relative scroll-mt-24 px-4 py-16 md:py-20">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 44 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.85, ease: confident }}
          className="panel-light relative overflow-hidden rounded-[2rem] px-6 py-16 md:rounded-[3rem] md:px-12 md:py-24 lg:px-20"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-accent-blue/10 blur-3xl" />
            <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-accent-amber/10 blur-3xl" />
          </div>

          <div className="relative">
            <SectionHeading
              icon={Building2}
              title="One family business, eighteen years in the same city."
              highlight={['city.']}
              dark={false}
              lede="PowerLink has been fitting power and security systems around Bangalore since 2008, under the same owner, from the same workshop."
            />

            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
              <div>
                <p className="text-lg leading-relaxed text-primary-dark/70 md:text-xl">
                  Venkatesan K founded PowerLink Technologies in{' '}
                  <span className="font-semibold text-primary-dark">2008</span>. In the{' '}
                  <Counter to={18} className="font-display font-bold text-accent-blue" suffix=" years" />{' '}
                  since, the company has grown from inverter batteries into full power, solar and
                  security fit-outs, and has served{' '}
                  <Counter
                    to={1500}
                    suffix="+"
                    className="font-display font-bold text-accent-blue"
                  />{' '}
                  customers — most of them still a phone call away from the person who installed
                  their system.
                </p>

                <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-primary-dark/10 pt-8">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-primary-dark/40">
                      Founded
                    </dt>
                    <dd className="mt-1.5 font-display text-xl font-bold text-primary-dark">
                      2008, Bangalore
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-primary-dark/40">
                      Support
                    </dt>
                    <dd className="mt-1.5 font-display text-xl font-bold text-primary-dark">
                      24/7, by phone
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-primary-dark/40">
                      Founder
                    </dt>
                    <dd className="mt-1.5 font-display text-xl font-bold text-primary-dark">
                      Venkatesan K
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-primary-dark/40">
                      Coverage
                    </dt>
                    <dd className="mt-1.5 font-display text-xl font-bold text-primary-dark">
                      Bangalore &amp; around
                    </dd>
                  </div>
                </dl>
              </div>

              <div ref={listRef} className="relative">
                <div className="absolute bottom-12 left-6 top-2 w-px -translate-x-1/2 bg-primary-dark/10">
                  <motion.span
                    className="absolute inset-0 origin-top bg-gradient-to-b from-accent-blue to-accent-cyan"
                    style={reduce ? { transform: 'scaleY(1)' } : { scaleY: draw }}
                  />
                </div>
                <ol className="relative">
                  {MILESTONES.map((m, i) => (
                    <Milestone key={m.year} m={m} index={i} />
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Story;
