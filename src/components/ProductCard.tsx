import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, MessageCircle, Shield, Sun, TrendingUp, Zap } from 'lucide-react';
import TiltCard from '@/components/motion/TiltCard';
import { confident } from '@/lib/motion';
import { openWhatsApp } from '@/lib/contact';

export interface Product {
  name: string;
  brand: string;
  category: string;
  image: string;
  features?: string[];
}

const categoryIcon = (category: string) => {
  if (category === 'CCTV Security') return Shield;
  if (category === 'Solar Solutions') return Sun;
  if (category === 'Batteries') return TrendingUp;
  return Zap;
};

/**
 * A product card that behaves like a physical object.
 *
 * The photography here is supplier stock on white, so the frame gives it a
 * lit alcove to sit in rather than cropping it edge-to-edge — `object-contain`
 * on a soft wash, so a tall inverter and a wide DVR both read correctly. The
 * tilt and its specular highlight come from `TiltCard`; everything else on the
 * card stays still so the surface is the only thing moving.
 */
const ProductCard = ({ product }: { product: Product }) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const Icon = categoryIcon(product.category);

  return (
    <TiltCard className="h-full" intensity={6}>
      <article className="group/card relative flex h-full flex-col overflow-hidden rounded-3xl border border-primary-dark/10 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04),0_18px_40px_-28px_rgba(0,0,0,0.35)] transition-shadow duration-500 ease-confident hover:shadow-[0_4px_14px_rgba(0,0,0,0.06),0_28px_60px_-30px_hsl(var(--accent-blue)/0.55)]">
        <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-muted via-white to-accent-blue/5">
          {!loaded && !failed && <div className="absolute inset-0 skeleton-loading" />}

          {failed ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-primary-dark/30">
              <Icon className="h-12 w-12" />
              <span className="text-sm font-medium">{product.brand}</span>
            </div>
          ) : (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              draggable={false}
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              className={`h-full w-full object-contain p-7 transition-[opacity,transform] duration-700 ease-confident group-hover/card:scale-[1.06] ${
                loaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-primary-dark/85 px-3 py-1.5 text-xs font-semibold text-primary-light backdrop-blur-sm">
            <Icon className="h-3.5 w-3.5 text-accent-cyan" />
            {product.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-blue">
            {product.brand}
          </span>
          <h3 className="mt-2 font-display text-xl font-bold leading-snug text-primary-dark">
            {product.name}
          </h3>

          {product.features && (
            <ul className="mt-4 space-y-2">
              {product.features.slice(0, 3).map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-primary-dark/60">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" />
                  {f}
                </li>
              ))}
            </ul>
          )}

          <motion.button
            type="button"
            onClick={() => openWhatsApp(product.name)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.25, ease: confident }}
            className="group/cta mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-600/30 bg-emerald-500/5 px-5 py-3.5 text-sm font-semibold text-emerald-700 transition-colors duration-300 hover:border-transparent hover:bg-gradient-to-r hover:from-green-500 hover:to-emerald-600 hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            Ask about this on WhatsApp
          </motion.button>
        </div>
      </article>
    </TiltCard>
  );
};

export default ProductCard;
