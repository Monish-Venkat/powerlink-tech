import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ClipboardCheck, Headphones, ShieldCheck, Wrench } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { confident } from '@/lib/motion';

const STEPS = [
  {
    icon: ClipboardCheck,
    title: 'We come and look',
    body: 'Someone visits your home or premises, measures the load you actually need to back up, and tells you the honest capacity. Free, and with no obligation to buy.',
  },
  {
    icon: Wrench,
    title: 'We install it ourselves',
    body: 'Our own certified technicians do the wiring, mounting and earthing — not a subcontractor you have never met. Installation is included in the price we quote.',
  },
  {
    icon: ShieldCheck,
    title: 'We keep it running',
    body: 'Annual maintenance contracts, battery health checks and preventive servicing, so a system bought in 2019 still performs like it should in 2026.',
  },
  {
    icon: Headphones,
    title: 'We pick up the phone',
    body: 'Power cuts do not keep office hours. Call or WhatsApp any time and you reach the same people who fitted the system.',
  },
];

const Step = ({
  step,
  index,
}: {
  step: (typeof STEPS)[number];
  index: number;
}) => {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const on = reduce || inView;

  return (
    <li ref={ref} className="relative flex gap-6 lg:block">
      {/* The junction. Unlit until this step is genuinely the one you are reading. */}
      <div className="relative z-10 shrink-0">
        <motion.span
          animate={on ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0.35 }}
          transition={{ duration: 0.6, ease: confident, delay: reduce ? 0 : 0.05 }}
          className={`flex h-14 w-14 items-center justify-center rounded-2xl border transition-colors duration-700 ${
            on
              ? 'border-accent-cyan/60 bg-accent-cyan/10 text-accent-cyan shadow-[0_0_40px_-6px_hsl(var(--accent-cyan)/0.75)]'
              : 'border-primary-light/10 bg-primary-light/5 text-primary-light/25'
          }`}
        >
          <step.icon className="h-6 w-6" />
        </motion.span>
      </div>

      <div className="pb-10 lg:pb-0 lg:pt-8">
        <h3 className="font-display text-lg font-bold text-primary-light md:text-xl">{step.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-primary-light/60">{step.body}</p>
      </div>

      {/* Connector on stacked layouts. */}
      {index < STEPS.length - 1 && (
        <span className="absolute left-7 top-14 h-full w-px -translate-x-1/2 bg-primary-light/10 lg:hidden" />
      )}
    </li>
  );
};

/**
 * How the work actually happens — a sequence, so it is drawn as one.
 *
 * The connector between steps is not decoration: its fill is bound to how far
 * you have scrolled through this section, so the line is literally being laid
 * as you read the steps it connects. Nodes stay unlit until their step is the
 * one in front of you.
 */
const Process = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const draw = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section id="process" className="relative scroll-mt-24 px-4 py-24 md:py-28">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          icon={Wrench}
          title="We sell the box, then we stay."
          highlight={['stay.']}
          lede="Most dealers stop at the invoice. The reason customers from 2008 are still customers is everything that happens after it."
        />

        <div ref={ref} className="relative">
          {/* The conductor between junctions, drawn by your scroll. */}
          <div className="absolute left-7 right-8 top-7 hidden h-px bg-primary-light/10 lg:block">
            <motion.span
              className="absolute inset-0 origin-left bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-cyan"
              style={reduce ? { transform: 'scaleX(1)' } : { scaleX: draw }}
            />
          </div>

          <ol className="grid gap-0 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step, i) => (
              <Step key={step.title} step={step} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Process;
