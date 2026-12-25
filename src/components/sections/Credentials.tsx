import { motion, useReducedMotion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { cardIn, confident, viewportOnce } from '@/lib/motion';

const BRANDS = [
  { name: 'Luminous', scope: 'UPS · Solar panels · Inverters · Batteries' },
  { name: 'Exide', scope: 'UPS systems · Inverter batteries' },
  { name: 'Amaron', scope: 'Inverter & automotive batteries' },
  { name: 'LIVGUARD', scope: 'Inverter batteries' },
  { name: 'Microtek', scope: 'UPS systems · Lithium UPS' },
  { name: 'Hikvision', scope: 'CCTV cameras · NVR · DVR' },
];

const COMMITMENTS = [
  {
    title: 'Genuine stock, manufacturer warranty',
    body: 'Everything sold here is authorized stock carrying the maker’s own warranty — not grey-market units with a shop guarantee.',
  },
  {
    title: 'We file the warranty claim, not you',
    body: 'Typically 2–3 years on UPS systems, up to 60 months on batteries and 25 years performance warranty on solar panels. If something needs claiming, we handle the paperwork.',
  },
  {
    title: 'Our own certified technicians',
    body: 'Installation is done by PowerLink staff and included in the quoted price — wiring, mounting and safe earthing included.',
  },
  {
    title: 'We service what we did not sell',
    body: 'Existing UPS, inverter, battery and CCTV setups are repaired and maintained regardless of where they were bought, with AMC available.',
  },
];

/**
 * Credentials, stated plainly.
 *
 * This section deliberately contains no trophies, no invented certifications
 * and no fabricated award count — the business has none on record, and stating
 * a real dealership is worth more than inventing a plaque. The brand plates are
 * set in the display face rather than as logo images because no licensed logo
 * assets exist; type-set names are honest and read as a wall of authority.
 */
const Credentials = () => {
  const reduce = useReducedMotion();

  return (
    <section id="credentials" className="relative scroll-mt-24 px-4 py-24 md:py-28">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          icon={BadgeCheck}
          title="Authorized, warranted, accountable."
          highlight={['accountable.']}
          tone="copper"
          lede="No plaques on the wall — just the dealerships we actually hold and the commitments that come with them."
        />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
          <RevealGroup className="grid grid-cols-2 gap-3 sm:grid-cols-3" each={0.06}>
            {BRANDS.map((b) => (
              <RevealItem key={b.name} variants={cardIn}>
                <motion.div
                  whileHover={reduce ? undefined : { y: -5 }}
                  transition={{ duration: 0.3, ease: confident }}
                  className="group relative flex h-full min-h-[9.5rem] flex-col justify-between overflow-hidden rounded-2xl border border-primary-light/10 bg-primary-light/[0.04] p-5 transition-[border-color,box-shadow] duration-500 hover:border-accent-cyan/45 hover:shadow-[0_0_50px_-18px_hsl(var(--accent-cyan)/0.7)]"
                >
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent-cyan/10 to-accent-amber/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="relative font-display text-xl font-bold leading-tight tracking-tight text-primary-light">
                    {b.name}
                  </span>
                  <span className="relative mt-3 block text-[11px] leading-snug text-primary-light/55 transition-colors duration-500 group-hover:text-primary-light/75">
                    {b.scope}
                  </span>
                  <span className="relative mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-cyan">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Authorized dealer
                  </span>
                </motion.div>
              </RevealItem>
            ))}
          </RevealGroup>

          <motion.dl
            initial={reduce ? false : 'hidden'}
            whileInView={reduce ? undefined : 'show'}
            viewport={viewportOnce}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
            className="divide-y divide-primary-light/10 border-y border-primary-light/10"
          >
            {COMMITMENTS.map((c) => (
              <motion.div
                key={c.title}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: confident } },
                }}
                className="group py-6"
              >
                <dt className="flex items-start gap-3 font-display text-base font-bold text-primary-light md:text-lg">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-amber transition-transform duration-500 ease-confident group-hover:scale-150" />
                  {c.title}
                </dt>
                <dd className="mt-2 pl-[1.375rem] text-sm leading-relaxed text-primary-light/60">
                  {c.body}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
};

export default Credentials;
