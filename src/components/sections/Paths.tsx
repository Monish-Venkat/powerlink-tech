import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Building2, Home, Radar } from 'lucide-react';
import { confident, viewportOnce } from '@/lib/motion';
import { whatsappHref } from '@/lib/contact';

const PATHS = [
  {
    id: 'home',
    icon: Home,
    label: 'For your home',
    headline: 'Lights, fans and the fridge stay on',
    body: 'A UPS or inverter sized to your actual rooms, the right battery behind it, and rooftop solar when it makes sense. Fitted in a day, serviced for years.',
    tags: ['UPS & inverters', 'Inverter batteries', 'Rooftop solar', 'Solar water heating'],
    subject: 'a home power backup system',
  },
  {
    id: 'business',
    icon: Building2,
    label: 'For your business',
    headline: 'Equipment that cannot afford a cut',
    body: 'High-capacity UPS with a proper battery bank, racked so servicing is quick. Clinics, offices and shops where an outage costs more than the system does.',
    tags: ['Commercial UPS', 'Battery banks', 'AMC contracts', 'Same-day service'],
    subject: 'a commercial UPS system for my business',
  },
  {
    id: 'security',
    icon: Radar,
    label: 'For peace of mind',
    headline: 'Eyes on the place when you are not there',
    body: 'Hikvision cameras, NVR and DVR recording, and remote viewing on your phone. Installed and configured, not dropped in a box at your door.',
    tags: ['Hikvision cameras', 'NVR & DVR', 'Remote viewing', 'Night vision'],
    subject: 'a CCTV installation',
  },
];

/**
 * Three doors, immediately after the hero.
 *
 * The business has three genuinely different customers — a homeowner, a shop or
 * clinic, and someone who only wants cameras — and the old page made all three
 * read the same generic pitch first. These panels let each one self-select in
 * the first screen after the fold.
 *
 * The interaction is the point: on a pointer device the panel you are pointing
 * at takes the space, and its neighbours yield it. Nothing is hidden — the
 * panels resize, they do not open and close — so on touch and on keyboard all
 * three are fully readable with no interaction at all.
 */
const Paths = ({ onExplore }: { onExplore: () => void }) => {
  const reduce = useReducedMotion();
  const [focus, setFocus] = useState<string | null>(null);

  return (
    <section id="paths" className="relative scroll-mt-24 px-4 pb-8 pt-20 md:pt-28">
      <div className="container mx-auto max-w-6xl">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: confident }}
          className="mb-10 max-w-3xl font-display text-[clamp(1.5rem,3.4vw,2.25rem)] font-bold leading-[1.1] tracking-[-0.03em] text-primary-light"
        >
          Three very different reasons people call us.{' '}
          <span className="text-primary-light/55">Pick the one that sounds like you.</span>
        </motion.p>

        <div className="flex flex-col gap-4 lg:flex-row lg:gap-4">
          {PATHS.map((p, i) => {
            const isFocused = focus === p.id;
            const isDimmed = focus !== null && !isFocused;

            return (
              <motion.article
                key={p.id}
                initial={reduce ? false : { opacity: 0, y: 32 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.7, ease: confident, delay: i * 0.09 }}
                onHoverStart={() => !reduce && setFocus(p.id)}
                onHoverEnd={() => !reduce && setFocus(null)}
                animate={
                  reduce
                    ? undefined
                    : { flexGrow: isFocused ? 1.9 : isDimmed ? 0.85 : 1 }
                }
                style={{ flexBasis: 0 }}
                className={`group relative flex min-h-[19rem] flex-1 flex-col justify-between overflow-hidden rounded-[1.75rem] border p-7 backdrop-blur-sm transition-[background-color,border-color,box-shadow] duration-500 lg:min-h-[24rem] ${
                  isFocused
                    ? 'border-accent-cyan/45 bg-primary-light/[0.07] shadow-[0_0_60px_-20px_hsl(var(--accent-cyan)/0.55)]'
                    : 'border-primary-light/10 bg-primary-light/[0.03]'
                }`}
              >
                <span
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                    isFocused ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <span className="absolute -right-20 -top-20 block h-64 w-64 rounded-full bg-accent-cyan/25 blur-3xl" />
                  <span className="absolute -bottom-24 left-0 block h-56 w-56 rounded-full bg-accent-amber/15 blur-3xl" />
                </span>

                <div className="relative">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-colors duration-500 ${
                      isFocused
                        ? 'border-accent-cyan/50 bg-accent-cyan/15 text-accent-cyan'
                        : 'border-primary-light/15 bg-primary-light/5 text-primary-light/60'
                    }`}
                  >
                    <p.icon className="h-5 w-5" />
                  </span>
                  <p
                    className={`mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-500 ${
                      isFocused ? 'text-accent-amber' : 'text-primary-light/55'
                    }`}
                  >
                    {p.label}
                  </p>
                  <h3
                    className="mt-3 font-display text-2xl font-bold leading-[1.12] tracking-[-0.025em] text-primary-light md:text-[1.75rem]"
                  >
                    {p.headline}
                  </h3>
                  <p
                    className={`mt-4 max-w-md text-sm leading-relaxed transition-colors duration-500 ${
                      isFocused ? 'text-primary-light/75' : 'text-primary-light/60'
                    }`}
                  >
                    {p.body}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li
                        key={t}
                        className={`rounded-full border px-3 py-1 text-xs transition-colors duration-500 ${
                          isFocused
                            ? 'border-accent-cyan/25 bg-accent-cyan/10 text-primary-light/85'
                            : 'border-primary-light/10 bg-primary-light/5 text-primary-light/60'
                        }`}
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a
                    href={whatsappHref(p.subject)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-500 ${
                      isFocused
                        ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                        : 'bg-primary-light text-primary-dark'
                    }`}
                  >
                    Get a quote
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-confident group-hover:translate-x-1" />
                  </a>
                  <button
                    type="button"
                    onClick={onExplore}
                    className={`-mx-2 rounded-full px-2 py-2.5 text-sm font-medium underline-offset-4 transition-colors duration-500 hover:underline ${
                      isFocused ? 'text-primary-light/70' : 'text-primary-light/55'
                    }`}
                  >
                    Browse the range
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Paths;
