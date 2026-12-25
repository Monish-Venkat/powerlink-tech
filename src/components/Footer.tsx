import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { confident } from '@/lib/motion';
import { ADDRESS, EMAIL, EMAIL_HREF, HOURS, PHONE_DISPLAY, PHONE_TEL } from '@/lib/contact';

const SECTIONS = [
  { label: 'What we fit', id: 'products' },
  { label: 'How we work', id: 'process' },
  { label: 'Our projects', id: 'projects' },
  { label: 'Our story', id: 'story' },
  { label: 'Credentials', id: 'credentials' },
  { label: 'Questions', id: 'faq' },
  { label: 'Contact', id: 'contact' },
];

const OFFER = [
  'UPS systems & inverters',
  'Inverter batteries',
  'CCTV security systems',
  'Solar panels & inverters',
  'Solar water heaters',
  'AMC & maintenance',
];

const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3, ease: confident }}
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-accent-cyan/30 bg-primary-dark/85 text-primary-light shadow-lg backdrop-blur-sm transition-colors duration-300 hover:border-accent-cyan hover:text-accent-cyan lg:hidden"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const Footer = () => {
  const reduce = useReducedMotion();
  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });

  return (
    <>
      <BackToTop />
      <footer className="relative overflow-hidden bg-primary-black px-4 pb-10 pt-16 text-primary-light">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-10 border-b border-primary-light/10 pb-12 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue to-accent-cyan text-sm font-bold">
                  PLT
                </span>
                <span className="font-display text-base font-bold leading-tight">
                  PowerLink
                  <br />
                  Technologies
                </span>
              </div>
              <p className="text-sm leading-relaxed text-primary-light/55">
                Power backup, solar energy and security systems for homes and businesses across
                Bangalore. Founded by Venkatesan K in 2008.
              </p>
            </div>

            <nav aria-label="Footer">
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary-light/55">
                On this page
              </h4>
              <ul className="space-y-0.5 md:space-y-1">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => go(s.id)}
                      className="group -mx-2 inline-flex min-h-[2.75rem] items-center gap-2 rounded-lg px-2 text-sm text-primary-light/60 transition-colors duration-300 hover:text-accent-cyan md:min-h-0 md:py-1.5"
                    >
                      <span className="h-px w-0 bg-accent-cyan transition-all duration-300 ease-confident group-hover:w-3" />
                      {s.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary-light/55">
                What we offer
              </h4>
              <ul className="space-y-2.5 text-sm text-primary-light/60">
                {OFFER.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary-light/55">
                Get in touch
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="-mx-2 flex min-h-[2.75rem] items-center gap-3 rounded-lg px-2 text-primary-light/60 transition-colors duration-300 hover:text-accent-cyan md:min-h-0 md:items-start md:py-1"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-accent-cyan/70 md:mt-0.5" />
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a
                    href={EMAIL_HREF}
                    className="-mx-2 flex min-h-[2.75rem] items-center gap-3 break-all rounded-lg px-2 text-primary-light/60 transition-colors duration-300 hover:text-accent-cyan md:min-h-0 md:items-start md:py-1"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-accent-cyan/70 md:mt-0.5" />
                    {EMAIL}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-primary-light/60">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan/70" />
                  {ADDRESS}
                </li>
                <li className="flex items-start gap-3 text-primary-light/60">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan/70" />
                  {HOURS}
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 pt-6 text-sm text-primary-light/55 md:flex-row">
            <p>&copy; {new Date().getFullYear()} PowerLink Technologies. All rights reserved.</p>
            <p>Founded by Venkatesan K · Serving Bangalore since 2008</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
