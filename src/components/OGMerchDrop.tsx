import { motion } from 'framer-motion';
import { ExternalLink, Tag } from 'lucide-react';
import { fadeInUp } from './Animations';
import circleHighlight from '../images/circle-highlight.png';

// Replace with your official merchandise store URL when ready
const MERCH_STORE_URL = 'https://shop.originalburger.co';

const merchItems = [
  { name: 'OG Essential Tee', tag: 'Bestseller', variant: 'blue' as const },
  { name: 'Smash Culture Cap', tag: 'New Drop', variant: 'white' as const },
  { name: 'Live Original Tote', tag: 'Limited', variant: 'outline' as const },
];

function MerchCard({
  item,
  index,
}: {
  item: (typeof merchItems)[0];
  index: number;
}) {
  const bgClass =
    item.variant === 'blue'
      ? 'bg-brand-blue'
      : item.variant === 'white'
        ? 'bg-white border-2 border-brand-blue/15'
        : 'bg-white border-2 border-brand-blue';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      whileHover={{ y: -8 }}
      className="group relative"
    >
      <div className="relative aspect-[3/4] overflow-hidden border-2 border-brand-blue/10 group-hover:border-brand-blue/40 transition-all duration-500">
        <div className={`absolute inset-0 ${bgClass} flex items-center justify-center`}>
          {index === 0 && (
            <div className="relative w-32 h-36 md:w-40 md:h-44">
              <div className="absolute inset-0 bg-white/15 rounded-t-3xl rounded-b-lg border border-white/30" />
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-heading font-black text-2xl md:text-3xl text-white tracking-tighter">
                OBC
              </span>
            </div>
          )}
          {index === 1 && (
            <div className="relative w-36 h-20 md:w-44 md:h-24">
              <div className="absolute inset-x-4 top-0 h-8 bg-brand-blue rounded-t-full" />
              <div className="absolute inset-0 top-6 bg-brand-blue/10 border-2 border-brand-blue rounded-lg flex items-center justify-center">
                <span className="font-heading font-bold text-xs uppercase tracking-[0.3em] text-brand-blue">OG</span>
              </div>
            </div>
          )}
          {index === 2 && (
            <div className="relative w-28 h-32 md:w-36 md:h-40">
              <div className="absolute inset-0 border-2 border-brand-blue rounded-sm bg-brand-blue/5" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-3 bg-brand-blue rounded-b-sm" />
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 font-heading font-black text-sm md:text-lg text-brand-blue whitespace-nowrap">
                LIVE ORIGINAL
              </span>
            </div>
          )}
        </div>

        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-500" />

        <span className="absolute top-3 left-3 font-heading text-[9px] md:text-[10px] font-bold uppercase tracking-widest bg-white text-brand-blue px-2.5 py-1 border border-brand-blue/20">
          {item.tag}
        </span>
      </div>

      <h3 className="font-heading font-bold text-sm md:text-base text-brand-blue mt-4 group-hover:text-brand-blue-dark transition-colors duration-300">
        {item.name}
      </h3>
    </motion.div>
  );
}

export default function OGMerchDrop() {
  return (
    <section className="relative overflow-hidden bg-white section-padding py-24 md:py-32">
      {/* Blue & white ambient accents */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-blue/[0.06] to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <motion.div
        className="absolute top-24 -left-20 w-64 h-64 bg-brand-blue/5 rounded-full blur-3xl"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div
        className="absolute top-20 -right-20 w-80 h-80 opacity-[0.04] pointer-events-none rotate-12"
        style={{
          backgroundImage: 'repeating-linear-gradient(-45deg, #2222bf, #2222bf 2px, transparent 2px, transparent 12px)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div {...fadeInUp} viewport={{ once: true, margin: '-80px' }} className="mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 bg-brand-blue/10 border border-brand-blue/20">
            <Tag size={12} className="text-brand-blue" />
            <span className="font-heading text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue">
              Merch Drop
            </span>
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-brand-blue"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>

          <h2 className="heading-lg text-brand-blue mb-4">
            Wear the<br />
            <span className="text-brand-blue/40">Culture.</span>
          </h2>
          <p className="text-brand-blue/60 text-base md:text-lg leading-relaxed max-w-md">
            Limited-run OG merch for the ones who live original. Tees, caps, and drops — made for the culture, not the crowd.
          </p>
        </motion.div>

        {/* Product grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 mb-14 md:mb-16">
          {merchItems.map((item, i) => (
            <MerchCard key={item.name} item={item} index={i} />
          ))}
        </div>

        {/* Bottom banner — blue & white */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-brand-blue p-8 md:p-12"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue via-brand-blue to-brand-blue-dark" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.12),transparent_60%)]" />
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <p className="font-heading text-xs uppercase tracking-[0.3em] text-white/50 mb-2">Official OG Merch</p>
              <h3 className="font-heading font-bold text-2xl md:text-3xl text-white mb-2">
                Rep the Smash. <span className="text-white/50 relative inline-block">
                  <img 
                    src={circleHighlight} 
                    alt="Highlight" 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] max-w-none object-contain opacity-90 z-0 pointer-events-none"
                  />
                  <span className="relative z-10">Stay Original.</span>
                </span>
              </h3>
              <p className="text-white/70 text-sm max-w-md">
                Every piece is designed in-house. No mass production. Just culture you can wear.
              </p>
            </div>

            <a
              href={MERCH_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 bg-white text-brand-blue px-8 py-4 font-heading font-semibold text-sm tracking-wide uppercase transition-all duration-300 hover:bg-white/90 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] shrink-0"
            >
              Visit Merch Store
              <ExternalLink size={16} />
            </a>
          </div>

          {/* Scrolling text strip */}
          <div className="relative z-10 mt-8 pt-6 border-t border-white/20 overflow-hidden">
            <motion.div
              className="flex gap-8 whitespace-nowrap"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} className="font-heading font-black text-xs uppercase tracking-[0.4em] text-white/30">
                  OG MERCH <span className="text-white/60">*</span> WEAR ORIGINAL <span className="text-white/60">*</span> LIMITED DROP <span className="text-white/60">*</span>
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
