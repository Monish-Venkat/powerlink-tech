import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HelpCircle, Plus } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { confident } from '@/lib/motion';
import { PHONE_DISPLAY } from '@/lib/contact';

const FAQS = [
  {
    q: 'What size UPS or inverter do I need for my home?',
    a: 'It depends on what you want to keep running — fans, lights, TV, fridge. As a rough guide a typical 2–3 BHK is comfortable on 900VA–1500VA with a 150Ah battery, but we do a free site assessment and calculate it properly so you are not paying for capacity you will never use.',
  },
  {
    q: 'Is installation included in the price?',
    a: 'Yes. Every UPS, battery, solar and CCTV system we sell is installed by our own certified technicians and installation is included in the quoted price, along with wiring, mounting and safe earthing.',
  },
  {
    q: 'What warranty do your products carry?',
    a: 'The official manufacturer warranty — typically 2–3 years on UPS systems, up to 60 months on batteries, and 25 years performance warranty on solar panels. If you need to claim, we handle the process for you.',
  },
  {
    q: 'Do you service systems you did not install?',
    a: 'Yes. We repair and maintain existing UPS, inverter, battery and CCTV setups no matter where they were bought, and we offer annual maintenance contracts for ongoing care.',
  },
  {
    q: 'How much can I save with solar?',
    a: 'A typical residential rooftop system offsets 70–90% of an electricity bill, and most installations pay for themselves in four to six years. Government subsidies may apply — we will walk you through eligibility and the paperwork.',
  },
  {
    q: 'How quickly can you respond to a breakdown?',
    a: `For customers in Bangalore we aim for same-day service, and phone and WhatsApp support runs 24/7. Call ${PHONE_DISPLAY} any time.`,
  },
];

/**
 * A hand-built disclosure list rather than the shadcn accordion, because the
 * height animation needs to be interruptible mid-flight — you can hit a second
 * question before the first has finished closing and both do the right thing.
 */
const Faq = () => {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-24 px-4 py-24 md:py-28">
      <div className="container mx-auto max-w-4xl">
        <SectionHeading
          icon={HelpCircle}
          title="Questions we get asked every week."
          highlight={['week.']}
        />

        <ul className="divide-y divide-primary-light/10 border-y border-primary-light/10">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                  >
                    <span
                      className={`font-display text-lg font-bold transition-colors duration-300 md:text-xl ${
                        isOpen ? 'text-accent-cyan' : 'text-primary-light group-hover:text-accent-cyan'
                      }`}
                    >
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.35, ease: confident }}
                      className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isOpen
                          ? 'border-accent-cyan bg-accent-cyan text-primary-dark'
                          : 'border-primary-light/20 text-primary-light/60 group-hover:border-accent-cyan/60 group-hover:text-accent-cyan'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="body"
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.42, ease: confident },
                        opacity: { duration: 0.28, ease: confident },
                      }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-8 pr-10 leading-relaxed text-primary-light/55">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Faq;
