import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, ExternalLink, QrCode, Link2 } from 'lucide-react';
import { fadeInUp } from './Animations';

import qrCodeImage from '../images/community-qr.jpg';
const QR_CODE_IMAGE: string | null = qrCodeImage;
const INSTAGRAM_URL = 'https://www.instagram.com/channel/AbYBL-R0g8A5NnsQ/';
// Replace with your official Linktree URL when ready
const LINKTREE_URL = 'https://linktr.ee/originalburger.co';

export default function OGCommunityCTA() {
  return (
    <section className="relative overflow-hidden bg-brand-blue section-padding py-24 md:py-32">
      {/* Blue & white ambient layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-blue via-brand-blue to-brand-blue-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.15),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,255,255,0.08),transparent_50%)]" />

      <motion.div
        className="absolute top-16 right-[15%] w-56 h-56 bg-white/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-10 left-[10%] w-72 h-72 bg-white/5 rounded-full blur-3xl"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div {...fadeInUp} viewport={{ once: true }} className="text-center mb-14 md:mb-16">
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.25em] text-white/60 mb-4 block">
            Join the Movement
          </span>
          <h2 className="heading-lg text-white mb-4">
            Ready to Taste<br />
            <span className="text-white/40">the Culture?</span>
          </h2>
          <p className="text-white/70 max-w-md mx-auto text-base md:text-lg">
            Scan, follow, and tap in. The OG community lives online and at every smash.
          </p>
        </motion.div>

        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden bg-white shadow-[0_30px_80px_rgba(0,0,0,0.15)]"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-blue via-white to-brand-blue" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2">
            {/* QR side — blue panel */}
            <div className="relative flex flex-col items-center justify-center p-10 md:p-14 bg-brand-blue overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_70%)]" />

              <div className="relative">
                <motion.div
                  className="absolute -inset-6 border border-dashed border-white/25 rounded-2xl"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div
                  className="absolute -inset-3 border border-white/40 rounded-xl"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />

                <div className="relative bg-white p-5 md:p-6 shadow-[0_0_50px_rgba(255,255,255,0.2)]">
                  <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-brand-blue" />
                  <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-brand-blue" />
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-brand-blue" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-brand-blue" />

                  <div className="w-40 h-40 md:w-48 md:h-48 flex items-center justify-center bg-white overflow-hidden border border-brand-blue/10">
                    {QR_CODE_IMAGE ? (
                      <img
                        src={QR_CODE_IMAGE}
                        alt="Scan to join the OBC Instagram community"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <div className="relative w-full h-full flex items-center justify-center p-4">
                        <div className="grid grid-cols-7 gap-[3px] w-full h-full opacity-25">
                          {Array.from({ length: 49 }).map((_, i) => (
                            <div
                              key={i}
                              className={`rounded-sm ${[0, 1, 2, 6, 7, 8, 14, 42, 43, 44, 48, 47, 46, 40].includes(i) || i % 5 === 0 ? 'bg-brand-blue' : 'bg-transparent'}`}
                            />
                          ))}
                        </div>
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                          <QrCode size={28} className="text-brand-blue" strokeWidth={1.5} />
                          <span className="font-heading text-[8px] uppercase tracking-[0.2em] text-brand-blue/60">
                            Scan Me
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-8 inline-flex items-center gap-2.5 px-5 py-2.5 bg-white text-brand-blue hover:bg-white/90 transition-all duration-300 group"
              >
                <Instagram size={16} className="group-hover:scale-110 transition-transform" />
                <span className="font-heading text-xs font-semibold uppercase tracking-wider">
                  @originalburger.co
                </span>
              </a>
              <p className="relative mt-3 font-heading text-[10px] uppercase tracking-[0.2em] text-white/60">
                Scan to join our Insta community
              </p>
            </div>

            {/* Content side — white panel */}
            <div className="flex flex-col justify-center p-10 md:p-14 bg-white">
              <div className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 bg-brand-blue/10 w-fit">
                <Link2 size={14} className="text-brand-blue" />
                <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue">
                  Stay Connected
                </span>
              </div>

              <h3 className="font-heading font-bold text-2xl md:text-3xl text-brand-blue mb-4 leading-tight">
                Everything OBC.<br />
                <span className="text-brand-blue/40">One Link.</span>
              </h3>

              <p className="text-brand-blue/60 text-sm md:text-base leading-relaxed mb-8 max-w-sm">
                Playlist, merch, menu, stores — your full OG experience lives on Linktree. Tap in and never miss a drop.
              </p>

              <div className="space-y-4">
                <a
                  href={LINKTREE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between w-full max-w-sm bg-brand-blue text-white px-6 py-4 font-heading font-semibold text-sm tracking-wide uppercase transition-all duration-300 hover:bg-brand-blue-dark hover:shadow-[0_12px_40px_rgba(34,34,191,0.35)]"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-8 h-8 bg-white flex items-center justify-center">
                      <Link2 size={16} className="text-brand-blue" />
                    </span>
                    Visit Linktree
                  </span>
                  <ExternalLink size={16} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                </a>

                <div className="flex flex-wrap gap-3 max-w-sm">
                  <Link
                    to="/menu"
                    className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 border-2 border-brand-blue text-brand-blue px-5 py-3 font-heading text-xs font-semibold uppercase tracking-wider hover:bg-brand-blue hover:text-white transition-all duration-300"
                  >
                    Explore Menu
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    to="/stores"
                    className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 border-2 border-brand-blue text-brand-blue px-5 py-3 font-heading text-xs font-semibold uppercase tracking-wider hover:bg-brand-blue hover:text-white transition-all duration-300"
                  >
                    Find a Store
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-brand-blue/10">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center ${i === 1 ? 'bg-white border-brand-blue/20' : 'bg-brand-blue'}`}
                      >
                        {i === 0 && <Instagram size={12} className="text-white" />}
                        {i === 1 && <span className="font-heading font-bold text-[10px] text-brand-blue">OG</span>}
                        {i === 2 && <span className="font-heading font-bold text-[10px] text-white">+</span>}
                      </div>
                    ))}
                  </div>
                  <p className="text-brand-blue/50 text-xs leading-relaxed">
                    Join the community living original — online and IRL.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
