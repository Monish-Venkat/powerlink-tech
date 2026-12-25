import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { confident } from '@/lib/motion';
import { PHONE_TEL, whatsappHref } from '@/lib/contact';

export type SectionLink = { id: string; label: string };

/**
 * One header for one page.
 *
 * Over the hero it is chrome-less — the hero owns that viewport and a solid bar
 * would cut the top off it. Past the hero it condenses into a floating dock:
 * the backdrop blur is doing real work there, because live content is passing
 * underneath it. The active-section pill is a single shared element that slides
 * between links rather than five independent highlights fading in and out.
 */
const SiteHeader = ({ sections }: { sections: SectionLink[] }) => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');

  useMotionValueEvent(scrollY, 'change', (y) => {
    setCondensed(y > window.innerHeight * 0.6);
    const probe = y + window.innerHeight * 0.35;
    let next = '';
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el && el.getBoundingClientRect().top + window.scrollY <= probe) next = s.id;
    });
    setActive(next);
  });

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{ paddingTop: condensed ? 10 : 18, paddingBottom: condensed ? 10 : 18 }}
        transition={{ duration: 0.4, ease: confident }}
        className="fixed inset-x-0 top-0 z-[65] px-4"
        style={{ viewTransitionName: 'site-header' } as React.CSSProperties}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full pl-4 pr-3 transition-[background-color,box-shadow,border-color] duration-500 ease-confident ${
            condensed
              ? 'border border-white/10 bg-primary-dark/80 py-2 shadow-[0_18px_50px_-24px_hsl(var(--primary-black)/0.9)] backdrop-blur-xl'
              : 'border border-transparent bg-transparent py-2'
          }`}
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}
            className="group flex items-center gap-3 rounded-full py-1 pr-2 text-left"
          >
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-accent-blue to-accent-cyan text-sm font-bold text-primary-light shadow-lg">
              PLT
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-confident group-hover:translate-x-full" />
            </span>
            <span className="hidden sm:block">
              <span className="block font-display text-sm font-bold leading-tight text-primary-light">
                PowerLink Technologies
              </span>
              <span className="block text-[11px] leading-tight text-primary-light/60">
                Bangalore · since 2008
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {sections.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => go(s.id)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  active === s.id ? 'text-primary-light' : 'text-primary-light/60 hover:text-primary-light'
                }`}
              >
                {active === s.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-accent-blue/25 ring-1 ring-inset ring-accent-cyan/40"
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{s.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${PHONE_TEL}`}
              aria-label="Call PowerLink Technologies"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-light/20 text-primary-light transition-colors duration-300 ease-confident hover:border-accent-cyan hover:text-accent-cyan sm:hidden"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={whatsappHref('your products and services')}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgb(16_185_129/0.9)] transition-transform duration-300 ease-confident hover:scale-[1.03] active:scale-95 sm:flex"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp us
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-primary-light/20 text-primary-light md:hidden"
            >
              <span className="relative block h-4 w-5">
                <motion.span
                  animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3, ease: confident }}
                  className="absolute left-0 top-0 block h-0.5 w-5 origin-center bg-current"
                />
                <motion.span
                  animate={open ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 top-[7px] block h-0.5 w-5 bg-current"
                />
                <motion.span
                  animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3, ease: confident }}
                  className="absolute left-0 top-[14px] block h-0.5 w-5 origin-center bg-current"
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[64] bg-primary-black/95 backdrop-blur-xl md:hidden"
          >
            <nav className="flex h-full flex-col justify-center gap-1 px-8">
              {sections.map((s, i) => (
                <motion.button
                  key={s.id}
                  type="button"
                  onClick={() => go(s.id)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.05, duration: 0.5, ease: confident }}
                  className="group border-b border-primary-light/10 py-4 text-left"
                >
                  <span className="font-display text-3xl font-bold text-primary-light transition-colors duration-300 group-hover:text-accent-cyan">
                    {s.label}
                  </span>
                </motion.button>
              ))}
              <motion.a
                href={whatsappHref('your products and services')}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * sections.length + 0.1, duration: 0.5, ease: confident }}
                className="mt-8 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4 text-base font-semibold text-white"
              >
                <MessageCircle className="h-5 w-5" />
                Message us on WhatsApp
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SiteHeader;
