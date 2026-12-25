import { useReducedMotion } from 'framer-motion';

const BRANDS = ['Luminous', 'Exide', 'Amaron', 'LIVGUARD', 'Microtek', 'Hikvision', 'Amaze'];

/**
 * The brand wall, directly under the hero.
 *
 * A dealer's first credential is whose stock they are allowed to sell, so it
 * gets the first band after the fold. It scrolls because a wall of names should
 * feel like it keeps going past the edge of the screen rather than stopping at
 * seven — and it pauses under the cursor, so anyone actually reading it can.
 * Under `prefers-reduced-motion` the track stops and the row simply wraps.
 */
const BrandWall = () => {
  const reduce = useReducedMotion();
  const row = [...BRANDS, ...BRANDS];

  return (
    <section aria-label="Brands we are authorized to sell" className="relative py-10 md:py-14">
      <div className="rule-live absolute inset-x-0 top-0 h-px opacity-30" />

      <p className="mb-6 text-center text-[11px] font-semibold uppercase tracking-[0.3em] text-primary-light/55">
        Authorized dealer
      </p>

      {reduce ? (
        <ul className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-4">
          {BRANDS.map((b) => (
            <li key={b} className="font-display text-2xl font-bold text-primary-light/55">
              {b}
            </li>
          ))}
        </ul>
      ) : (
        <div className="marquee-host marquee-mask overflow-hidden">
          <ul className="marquee-track flex w-max items-center gap-14 pr-14">
            {row.map((b, i) => (
              <li
                key={`${b}-${i}`}
                aria-hidden={i >= BRANDS.length}
                className="group flex shrink-0 items-center gap-14"
              >
                <span className="font-display text-3xl font-bold tracking-tight text-primary-light/55 transition-colors duration-500 hover:text-accent-cyan md:text-[2.5rem]">
                  {b}
                </span>
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-amber/50" />
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="rule-live absolute inset-x-0 bottom-0 h-px opacity-30" />
    </section>
  );
};

export default BrandWall;
