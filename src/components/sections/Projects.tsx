import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Images, MapPin, X } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { confident, viewportOnce } from '@/lib/motion';
import { whatsappHref } from '@/lib/contact';

type Project = {
  id: number;
  title: string;
  kind: string;
  body: string;
  images: string[];
  location: string;
  year: string;
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Backup power for a dental clinic',
    kind: 'UPS',
    body: 'A complete UPS backup for a working dental practice, where a chair losing power mid-procedure is not an option. Sized to the clinic’s real equipment load, wired and commissioned in a single visit.',
    images: ['/prj/ups/u1.jpg', '/prj/ups/u2.jpg', '/prj/ups/u3.jpg'],
    location: 'Dr. Nopain Dental, Kadugodi, Bangalore',
    year: '2025',
  },
  {
    id: 2,
    title: '5KW rooftop solar with battery backup',
    kind: 'Solar',
    body: 'A residential rooftop array with battery storage, so the house keeps running through an outage instead of only offsetting the daytime bill. Panels, inverter, battery bank and mounting done end to end.',
    images: ['/prj/solar/s1.jpg', '/prj/solar/s2.jpg', '/prj/solar/s3.jpg'],
    location: 'Ramamurthy Nagar, Bangalore',
    year: '2024',
  },
  {
    id: 3,
    title: 'High-capacity UPS and battery bank',
    kind: 'UPS',
    body: 'A larger commercial install: high-capacity UPS with a dedicated battery bank, racked and cabled for serviceability so future battery swaps take minutes rather than a rebuild.',
    images: ['/prj/ups/u6.jpg', '/prj/ups/u7.jpg'],
    location: 'Narsapura, Karnataka',
    year: '2024',
  },
  {
    id: 4,
    title: 'Solar water heating',
    kind: 'Solar',
    body: 'A solar water heater fitted and plumbed in — the least glamorous solar product we sell, and the one that pays for itself fastest for a household.',
    images: ['/prj/solar/s4.jpg'],
    location: 'Narsapura, Karnataka',
    year: '2024',
  },
];

/**
 * Full-screen viewer. Keyboard-driven.
 *
 * Rendered through a portal to `document.body` deliberately: the page's `<main>`
 * carries a z-index (so it sits above the fixed ground texture), which makes it
 * a stacking context — and a z-index inside it, however high, can never rise
 * above the fixed header or the chat launcher outside it. The portal is what
 * lets the overlay actually cover the page.
 */
const Lightbox = ({
  images,
  index,
  title,
  onClose,
  onStep,
}: {
  images: string[];
  index: number;
  title: string;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onStep]);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — image ${index + 1} of ${images.length}`}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-primary-black/95 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.img
        key={images[index]}
        src={images[index]}
        alt={`${title} — ${index + 1}`}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: confident }}
        className="max-h-[85vh] max-w-6xl rounded-2xl object-contain shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />

      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-accent-cyan hover:text-accent-cyan"
      >
        <X className="h-5 w-5" />
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onStep(-1); }}
            aria-label="Previous image"
            className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-accent-cyan hover:text-accent-cyan md:left-8"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onStep(1); }}
            aria-label="Next image"
            className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-accent-cyan hover:text-accent-cyan md:right-8"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-white/80">
            {index + 1} / {images.length}
          </span>
        </>
      )}
    </motion.div>,
    document.body
  );
};

const ProjectRow = ({
  project,
  flip,
  onOpen,
}: {
  project: Project;
  flip: boolean;
  onOpen: (p: Project, i: number) => void;
}) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [shot, setShot] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  // The photograph drifts inside its frame. The frame stays put — that difference
  // is what reads as depth, rather than the whole block sliding.
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <motion.article
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.8, ease: confident }}
      className="relative grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
    >
      <div className={flip ? 'lg:order-2' : ''}>
        <button
          type="button"
          onClick={() => onOpen(project, shot)}
          aria-label={`Open photos of ${project.title}`}
          className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] bg-primary-black ring-1 ring-primary-light/10 transition-shadow duration-500 hover:shadow-[0_0_70px_-24px_hsl(var(--accent-cyan)/0.8)] hover:ring-accent-cyan/40"
        >
          <motion.img
            key={project.images[shot]}
            src={project.images[shot]}
            alt={project.title}
            loading="lazy"
            style={reduce ? undefined : { y: imageY }}
            className="absolute inset-0 h-[118%] w-full object-cover transition-transform duration-700 ease-confident group-hover:scale-[1.04]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-primary-black/70 via-primary-black/10 to-transparent" />
          <span className="absolute bottom-4 right-4 flex translate-y-2 items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-xs font-semibold text-primary-dark opacity-0 transition-all duration-300 ease-confident group-hover:translate-y-0 group-hover:opacity-100">
            <Images className="h-3.5 w-3.5" />
            View {project.images.length > 1 ? `all ${project.images.length}` : 'photo'}
          </span>
        </button>

        {project.images.length > 1 && (
          <div className="mt-3 flex gap-2">
            {project.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setShot(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={shot === i}
                className={`h-14 w-20 overflow-hidden rounded-xl ring-1 transition-all duration-300 ease-confident ${
                  shot === i
                    ? 'ring-2 ring-accent-cyan'
                    : 'opacity-45 ring-primary-light/15 hover:opacity-100'
                }`}
              >
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={flip ? 'lg:order-1' : ''}>
        <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-cyan">
          <span>{project.kind}</span>
          <span className="h-px w-10 bg-accent-cyan/40" />
          <span className="font-display text-base tracking-normal text-accent-amber">{project.year}</span>
        </div>
        <h3 className="mt-5 font-display text-[clamp(1.6rem,3.2vw,2.5rem)] font-bold leading-[1.05] tracking-[-0.035em] text-primary-light">
          {project.title}
        </h3>
        <p className="mt-5 leading-relaxed text-primary-light/60">{project.body}</p>
        <p className="mt-6 flex items-start gap-2 text-sm text-primary-light/55">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
          {project.location}
        </p>
        <a
          href={whatsappHref(`a project like "${project.title}"`)}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-8 inline-flex items-center gap-2 rounded-full border border-primary-light/20 px-5 py-3 text-sm font-semibold text-primary-light transition-colors duration-300 hover:border-accent-cyan hover:text-accent-cyan"
        >
          Ask for something like this
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-confident group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </motion.article>
  );
};

/**
 * Real installed work, at a size you can actually judge.
 *
 * Photographs are the strongest evidence this business has, so they get the
 * scale: one project per row, alternating side, rather than four thumbnails in
 * a grid. Each photograph drifts slowly inside a fixed frame as you pass it,
 * which is the only place on the page where parallax earns its keep.
 */
const Projects = () => {
  const [open, setOpen] = useState<{ project: Project; index: number } | null>(null);

  const step = useCallback((dir: 1 | -1) => {
    setOpen((prev) => {
      if (!prev) return prev;
      const n = prev.project.images.length;
      return { ...prev, index: (prev.index + dir + n) % n };
    });
  }, []);

  return (
    <section id="projects" className="relative scroll-mt-24 px-4 py-24 md:py-32">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          icon={Images}
          title="Work we have actually finished."
          highlight={['finished.']}
          lede="Every photograph below is one of our own installations in and around Bangalore — not a catalogue render."
        />

        <div className="space-y-20 md:space-y-28">
          {PROJECTS.map((p, i) => (
            <ProjectRow
              key={p.id}
              project={p}
              flip={i % 2 === 1}
              onOpen={(project, index) => setOpen({ project, index })}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <Lightbox
            images={open.project.images}
            index={open.index}
            title={open.project.title}
            onClose={() => setOpen(null)}
            onStep={step}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
