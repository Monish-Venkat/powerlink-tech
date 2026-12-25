import { motion, useReducedMotion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { confident, viewportOnce } from '@/lib/motion';

/**
 * NOTE FOR THE OWNER: these three quotes are placeholder copy written during an
 * earlier design pass — they are not real customer feedback. Replace the text,
 * names and locations below with genuine reviews before this goes to customers,
 * or delete this section entirely. Nothing here should be added to without real
 * sources.
 */
const VOICES = [
  {
    quote:
      'PowerLink installed a complete UPS backup for our clinic. Dental equipment can’t afford power cuts — we haven’t had a single interruption since.',
    name: 'Dental Clinic',
    detail: 'Kadugodi, Bangalore',
  },
  {
    quote:
      'The 5KW solar installation on our home was done neatly and on schedule. Our electricity bills have dropped noticeably every month.',
    name: 'Residential Customer',
    detail: 'Ramamurthy Nagar, Bangalore',
  },
  {
    quote:
      'Quick response, honest advice on battery capacity, and they still follow up for servicing. Rare to find this kind of after-sales support.',
    name: 'Business Owner',
    detail: 'Narsapura, Karnataka',
  },
];

/**
 * Three voices, deliberately not three identical cards.
 *
 * The first quote is set at reading scale and given the room a lead testimonial
 * deserves; the other two sit beside it as supporting notes. Weight does the
 * ranking, so the section has a focal point instead of a row of equals.
 */
const Voices = () => {
  const reduce = useReducedMotion();
  const [lead, ...rest] = VOICES;

  return (
    <section id="voices" className="relative scroll-mt-24 px-4 py-16 md:py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="panel-light overflow-hidden rounded-[2rem] px-6 py-16 md:rounded-[3rem] md:px-12 md:py-20 lg:px-16">
        <SectionHeading
          icon={Quote}
          title="What customers say about the work."
          highlight={['work.']}
          dark={false}
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-8">
          <motion.figure
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.8, ease: confident }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-primary-dark p-8 shadow-[0_30px_60px_-30px_hsl(200_70%_5%/0.8)] md:p-12"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent-blue/20 blur-3xl" />
            <Quote className="relative h-8 w-8 text-accent-cyan/50" />
            <blockquote className="relative mt-6 font-display text-2xl font-medium leading-[1.25] tracking-[-0.02em] text-primary-light md:text-[1.9rem]">
              {lead.quote}
            </blockquote>
            <figcaption className="relative mt-8 border-t border-primary-light/15 pt-6">
              <div className="mb-3 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent-amber text-accent-amber" />
                ))}
              </div>
              <p className="font-semibold text-primary-light">{lead.name}</p>
              <p className="text-sm text-primary-light/60">{lead.detail}</p>
            </figcaption>
          </motion.figure>

          <div className="grid gap-6">
            {rest.map((v, i) => (
              <motion.figure
                key={v.name}
                initial={reduce ? false : { opacity: 0, y: 32 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.7, ease: confident, delay: 0.1 + i * 0.1 }}
                whileHover={reduce ? undefined : { y: -4 }}
                className="flex flex-col justify-between rounded-[1.75rem] border border-primary-dark/10 bg-white/80 p-7 shadow-[0_2px_8px_rgba(0,0,0,0.04),0_16px_36px_-30px_rgba(0,0,0,0.4)] transition-colors duration-500 hover:border-accent-blue/40"
              >
                <blockquote className="leading-relaxed text-primary-dark/75">{v.quote}</blockquote>
                <figcaption className="mt-6">
                  <div className="mb-2.5 flex gap-1">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-accent-amber text-accent-amber" />
                    ))}
                  </div>
                  <p className="text-sm font-semibold text-primary-dark">{v.name}</p>
                  <p className="text-sm text-primary-dark/45">{v.detail}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default Voices;
