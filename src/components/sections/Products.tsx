import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { Battery, Boxes, MessageCircle, Shield, Sun, Zap } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import ProductCard, { type Product } from '@/components/ProductCard';
import { cardIn, confident, viewportOnce } from '@/lib/motion';
import { whatsappHref } from '@/lib/contact';

type Filter = { id: string; label: string; icon: typeof Zap };

const FILTERS: Filter[] = [
  { id: 'all', label: 'Everything', icon: Boxes },
  { id: 'UPS & Inverters', label: 'UPS & inverters', icon: Zap },
  { id: 'Batteries', label: 'Batteries', icon: Battery },
  { id: 'CCTV Security', label: 'CCTV', icon: Shield },
  { id: 'Solar Solutions', label: 'Solar', icon: Sun },
];

const PRODUCTS: Product[] = [
  {
    name: 'Luminous UPS Systems',
    brand: 'Luminous',
    category: 'UPS & Inverters',
    image: 'https://www.olivepower.in/wp-content/uploads/2016/06/Luminous-Inverter-1050150AH-battery-Combo.jpg',
    features: ['Pure sine wave output', '2 year warranty', 'Smart charging'],
  },
  {
    name: 'Microtek UPS Systems',
    brand: 'Microtek',
    category: 'UPS & Inverters',
    image: 'https://m.media-amazon.com/images/I/316tPZLosFL._SY300_SX300_QL70_FMwebp_.jpg',
    features: ['High efficiency', 'LCD display', 'Overload protection'],
  },
  {
    name: 'Exide UPS Systems',
    brand: 'Exide',
    category: 'UPS & Inverters',
    image: 'https://batteryexpertsindia.in/wp-content/uploads/2022/04/Exide-850VA-12V-Inverter-UPS.jpg',
    features: ['Fast charging', 'Low maintenance', 'Digital display'],
  },
  {
    name: 'Amaze UPS Systems',
    brand: 'Amaze',
    category: 'UPS & Inverters',
    image: 'https://m.media-amazon.com/images/I/418JLapCJaL._SY300_SX300_QL70_FMwebp_.jpg',
    features: ['Combo pack', 'Value for money', 'Reliable backup'],
  },
  {
    name: 'Amaron Batteries',
    brand: 'Amaron',
    category: 'Batteries',
    image: 'https://5.imimg.com/data5/RF/MH/XC/SELLER-91586022/amron-1000x1000.jpg',
    features: ['Long life', 'Zero maintenance', 'Pro rata warranty'],
  },
  {
    name: 'LIVGUARD Batteries',
    brand: 'LIVGUARD',
    category: 'Batteries',
    image: 'https://static1.industrybuying.com/products/electrical/stabilizers-inverters-ups-and-batteries/inverter-battery/ELE.INV.425980140_1709025511198.webp',
    features: ['AI charging technology', '60 month warranty', 'Fast charge'],
  },
  {
    name: 'Hikvision CCTV Cameras',
    brand: 'Hikvision',
    category: 'CCTV Security',
    image: 'https://duocall.co.uk/wp-content/uploads/hikvision-cctv-and-security-2.png',
    features: ['4K resolution', 'Night vision', 'Motion detection'],
  },
  {
    name: 'Hikvision NVR Systems',
    brand: 'Hikvision',
    category: 'CCTV Security',
    image: 'https://cpimg.tistatic.com/09109793/b/4/Hikvision-16-Channel-NVR.jpg',
    features: ['8 channel', 'Remote access', '4TB storage'],
  },
  {
    name: 'Hikvision DVR Systems',
    brand: 'Hikvision',
    category: 'CCTV Security',
    image: 'https://5.imimg.com/data5/SELLER/Default/2021/3/QY/FV/EY/23495999/hikvision-hd-series-ds-7a04hqhi-k1-1080p-2mp-4-channel-mini-turbo-dvr-white--500x500.jpg',
    features: ['HD recording', 'Mobile view', 'Easy setup'],
  },
  {
    name: 'Luminous Solar Panels',
    brand: 'Luminous',
    category: 'Solar Solutions',
    image: 'https://m.media-amazon.com/images/I/510tdXusMcL.jpg',
    features: ['High efficiency', '25 year performance warranty', 'Monocrystalline'],
  },
  {
    name: 'Luminous Solar Inverters',
    brand: 'Luminous',
    category: 'Solar Solutions',
    image: 'https://solutions.luminousindia.com/static/edge/public/styles/webp_image/azblob/2026-05/8ba4a4d8-6ad5-4f23-81fd-4386478566f0.jpg.webp?itok=ODxaNR4R',
    features: ['MPPT technology', 'WiFi enabled', 'Smart grid ready'],
  },
  {
    name: 'Luminous Solar Batteries',
    brand: 'Luminous',
    category: 'Solar Solutions',
    image: 'https://5.imimg.com/data5/SELLER/Default/2021/3/QP/CS/DR/65602637/luminous-solar-battery-12v-20ah-lpt-1220h-1000x1000.png',
    features: ['Deep cycle', 'C10 rated', 'Tubular technology'],
  },
];

/**
 * The catalogue.
 *
 * Filtering is the interaction that carries this section: cards do not fade out
 * and a new set fade in, they physically travel to their new positions via
 * shared-layout animation, so you can see *which* products left and which
 * stayed. That continuity is the whole reason the filter is worth having on a
 * list this size.
 */
const Products = () => {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState('all');

  const visible = useMemo(
    () => (filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="products" className="relative scroll-mt-24 px-4 py-24 md:py-32">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          icon={Boxes}
          title="Everything we fit, from one supplier."
          highlight={['supplier.']}
          lede="Genuine stock from the brands we're authorized to sell, installed by our own technicians and backed by the manufacturer warranty we handle for you."
        />

        {/* Filter — a real control, so it gets the outline-pill idiom, not a tag. */}
        <div className="mb-10 flex flex-wrap gap-2">
          <LayoutGroup id="product-filter">
            {FILTERS.map((f) => {
              const isActive = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={isActive}
                  className={`relative inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? 'text-primary-dark'
                      : 'text-primary-light/55 ring-1 ring-inset ring-primary-light/15 hover:text-accent-cyan hover:ring-accent-cyan/50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-primary-light shadow-[0_0_30px_-8px_hsl(var(--accent-cyan)/0.8)]"
                      transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                    />
                  )}
                  <f.icon className={`relative z-10 h-4 w-4 ${isActive ? 'text-accent-blue' : ''}`} />
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </LayoutGroup>
        </div>

        <motion.div
          layout={!reduce}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((product) => (
              <motion.div
                key={product.name}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                animate={reduce ? undefined : { opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: confident, layout: { duration: 0.5, ease: confident } }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Featured — a dark slab inset into the light field, not another full-bleed band. */}
        <motion.div
          variants={cardIn}
          initial={reduce ? false : 'hidden'}
          whileInView={reduce ? undefined : 'show'}
          viewport={viewportOnce}
          className="panel-light relative mt-24 overflow-hidden rounded-[2rem] md:rounded-[3rem]"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent-amber/10 blur-3xl" />
            <div className="absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-accent-blue/10 blur-3xl" />
          </div>

          <div className="relative grid items-stretch lg:grid-cols-[1.05fr_1fr]">
            <div className="relative bg-primary-dark p-4 md:p-6 lg:p-8">
              <video
                src="/videos/microtek-lithium-ups.mp4"
                controls
                playsInline
                preload="metadata"
                className="h-full max-h-[26rem] w-full rounded-2xl object-contain"
              >
                Your browser does not support video playback.
              </video>
            </div>

            <div className="flex flex-col justify-center p-8 md:p-12">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent-amber/30 bg-accent-amber/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-amber">
                <Zap className="h-3.5 w-3.5" />
                Newest in the range
              </span>
              <h3 className="mt-6 font-display text-[clamp(1.6rem,3.2vw,2.5rem)] font-bold leading-[1.05] tracking-[-0.035em] text-primary-dark">
                Microtek UPS with the lithium battery built in
              </h3>
              <p className="mt-5 text-primary-dark/65">
                No separate battery, no acid, no water top-ups, and a fraction of the floor
                space a traditional inverter-and-tubular setup needs. Wall-mount it and forget
                it&apos;s there.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Inbuilt lithium battery — zero maintenance',
                  'Compact and wall-mountable',
                  'Charges faster than a tubular battery',
                  'Longer service life',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-primary-dark/70">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue" />
                    {point}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappHref('the Microtek UPS with inbuilt lithium battery')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-3.5 text-sm font-semibold text-white transition-transform duration-300 ease-confident hover:scale-[1.03] active:scale-95"
              >
                <MessageCircle className="h-4 w-4" />
                Ask about this model
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
