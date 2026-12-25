import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { MaskedHeading } from '@/components/motion/Reveal';
import { confident, viewportOnce } from '@/lib/motion';
import {
  ADDRESS,
  EMAIL,
  EMAIL_HREF,
  HOURS,
  MAP_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  whatsappHref,
} from '@/lib/contact';

const CHANNELS = [
  {
    icon: Phone,
    label: 'Call',
    value: PHONE_DISPLAY,
    href: `tel:${PHONE_TEL}`,
    hint: 'Answered 24/7',
  },
  {
    icon: Mail,
    label: 'Email',
    value: EMAIL,
    href: EMAIL_HREF,
    hint: 'Replies within a working day',
  },
  {
    icon: MapPin,
    label: 'Visit',
    value: ADDRESS,
    href: MAP_URL,
    external: true,
    hint: HOURS,
  },
];

/**
 * The close.
 *
 * Contact channels are full-width rows, not tiles — a row is the shape of a
 * thing you tap, and at this width a phone number and a full street address
 * can both sit on one line without either being truncated to fit a square.
 * The rule above each row sweeps in on hover, so the row you are about to
 * choose is visibly armed before you commit.
 */
const Contact = () => {
  const reduce = useReducedMotion();

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-primary-black px-4 pb-32 pt-28 text-primary-light md:pt-36"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 right-1/4 h-96 w-96 rounded-full bg-accent-blue/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-accent-amber/10 blur-3xl" />
      </div>

      {/* The ground deepens here rather than stopping. No hard edge. */}
      <div className="pointer-events-none absolute inset-x-0 -top-px h-48 bg-gradient-to-b from-transparent to-primary-black" />
      <div className="rule-live pointer-events-none absolute inset-x-0 top-0 h-px opacity-40" />

      <div className="container relative mx-auto max-w-5xl">
        <MaskedHeading
          text="Tell us what keeps going dark."
          highlight={['dark.']}
          highlightClassName="text-accent-amber"
          className="max-w-4xl font-display text-[clamp(2.4rem,7.5vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.045em]"
        />

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: confident, delay: 0.15 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-primary-light/65"
        >
          Send a message with your address and roughly what you want backed up. We will
          come and measure it, and quote you properly. No charge for the visit.
        </motion.p>

        <motion.a
          href={whatsappHref('a free site assessment')}
          target="_blank"
          rel="noopener noreferrer"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: confident, delay: 0.25 }}
          whileHover={reduce ? undefined : { scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 px-8 py-5 text-base font-semibold text-white shadow-[0_20px_50px_-20px_rgb(16_185_129/0.9)]"
        >
          <MessageCircle className="h-5 w-5" />
          Start a WhatsApp conversation
        </motion.a>

        <ul className="mt-16 border-t border-primary-light/15">
          {CHANNELS.map((c, i) => (
            <motion.li
              key={c.label}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.6, ease: confident, delay: 0.08 * i }}
              className="border-b border-primary-light/15"
            >
              <a
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noopener noreferrer' : undefined}
                className="group relative flex items-center gap-5 py-7 md:gap-8"
              >
                {/* Arms on hover: the rule fills from the left. */}
                <span className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent-cyan transition-transform duration-500 ease-confident group-hover:scale-x-100" />

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary-light/15 text-primary-light/70 transition-colors duration-500 group-hover:border-accent-cyan/50 group-hover:text-accent-cyan">
                  <c.icon className="h-5 w-5" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-xs uppercase tracking-[0.18em] text-primary-light/55">
                    {c.label}
                  </span>
                  <span className="mt-1 block font-display text-base font-bold leading-snug text-primary-light transition-colors duration-300 group-hover:text-accent-cyan md:text-lg">
                    {c.value}
                  </span>
                  <span className="mt-1 block text-sm text-primary-light/55">{c.hint}</span>
                </span>

                <ArrowUpRight className="h-5 w-5 shrink-0 text-primary-light/50 transition-all duration-500 ease-confident group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-cyan" />
              </a>
            </motion.li>
          ))}
        </ul>

        <p className="mt-8 flex items-center gap-2 text-sm text-primary-light/55">
          <Clock className="h-4 w-4 text-accent-cyan/60" />
          {HOURS} · emergency support outside these hours by phone
        </p>
      </div>
    </section>
  );
};

export default Contact;
