import { motion } from 'framer-motion';
import { ExternalLink, Music2 } from 'lucide-react';
import { fadeInUp } from './Animations';

// Replace with your official OG Playlist URL when ready
const SPOTIFY_PLAYLIST_URL = 'https://open.spotify.com/user/31nmfxtr6x7kstwviphdjwbznnty?si=VxrNX9qJScqvmDzQDuKwGg';

function SoundBars() {
  const heights = [12, 20, 28, 16, 24, 32, 18, 26, 14, 22];
  return (
    <div className="flex items-end gap-1 h-8">
      {heights.map((h, i) => (
        <motion.div
          key={i}
          className="w-1 bg-white/60 rounded-full"
          animate={{ height: [h * 0.4, h, h * 0.5, h * 0.9, h * 0.4] }}
          transition={{
            duration: 1.2 + i * 0.1,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.08,
          }}
        />
      ))}
    </div>
  );
}

function CassetteReel({ reverse = false }: { reverse?: boolean }) {
  return (
    <motion.div
      className="relative w-14 h-14 md:w-20 md:h-20 rounded-full border-2 border-brand-blue/30 bg-white shadow-inner"
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
    >
      <div className="absolute inset-2 rounded-full border border-brand-blue/20" />
      <div className="absolute inset-[18px] md:inset-[26px] rounded-full bg-brand-blue border border-brand-blue-dark" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <div
          key={deg}
          className="absolute top-1/2 left-1/2 w-[42%] h-0.5 bg-brand-blue/40 origin-left"
          style={{ transform: `translateY(-50%) rotate(${deg}deg)` }}
        />
      ))}
    </motion.div>
  );
}

function RetroCassette() {
  return (
    <motion.div
      className="relative w-64 h-40 md:w-80 md:h-48"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white via-white to-brand-gray border-2 border-white/80 shadow-[0_25px_80px_rgba(0,0,0,0.25),0_0_0_1px_rgba(255,255,255,0.5),inset_0_1px_0_rgba(255,255,255,1)]">
        {['top-2.5 left-2.5', 'top-2.5 right-2.5', 'bottom-2.5 left-2.5', 'bottom-2.5 right-2.5'].map((pos) => (
          <div key={pos} className={`absolute ${pos} w-2 h-2 rounded-full bg-brand-blue/20 border border-brand-blue/30`} />
        ))}

        <div className="absolute top-4 left-4 right-4 h-16 md:h-20 rounded-lg bg-brand-blue/10 border border-brand-blue/15 flex items-center justify-center gap-8 md:gap-12 px-4 backdrop-blur-sm">
          <CassetteReel />
          <div className="flex-1 h-1 bg-gradient-to-r from-brand-blue/30 via-brand-blue to-brand-blue/30 rounded-full" />
          <CassetteReel reverse />
        </div>

        <div className="absolute bottom-4 left-4 right-4 h-14 md:h-16 rounded-md bg-brand-blue flex flex-col items-center justify-center shadow-lg">
          <span className="font-heading font-black text-[10px] md:text-xs uppercase tracking-[0.25em] text-white">
            OG Playlist
          </span>
          <span className="font-heading font-bold text-[8px] md:text-[10px] uppercase tracking-widest text-white/70 mt-0.5">
            Original Burger Co.
          </span>
          <div className="flex gap-1 mt-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-3 h-0.5 bg-white/40 rounded-full"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -inset-6 rounded-3xl bg-white/20 blur-3xl -z-10" />
    </motion.div>
  );
}

export default function OGPlaylist() {
  return (
    <section className="relative overflow-hidden bg-brand-blue section-padding py-24 md:py-32">
      {/* Layered blue depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-blue via-brand-blue to-brand-blue-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.08),transparent_55%)]" />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-10 right-[10%] w-48 h-48 bg-white/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-10 left-[5%] w-64 h-64 bg-white/5 rounded-full blur-3xl"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Decorative rings */}
      <motion.div
        className="absolute top-1/2 right-[8%] w-72 h-72 border border-white/10 rounded-full -translate-y-1/2 hidden lg:block"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute top-1/2 right-[12%] w-48 h-48 border border-dashed border-white/15 rounded-full -translate-y-1/2 hidden lg:block"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-16 items-center">
          <motion.div {...fadeInUp} viewport={{ once: true, margin: '-80px' }}>
            <div className="inline-flex items-center gap-3 mb-6 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full">
              <Music2 size={14} className="text-white" />
              <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Now Playing
              </span>
              <SoundBars />
            </div>

            <h2 className="heading-lg text-white mb-5">
              The OG<br />
              <span className="text-white/40">Playlist.</span>
            </h2>

            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-3 max-w-md">
              The soundtrack to your smash. Curated vibes for the culture — press play and live original.
            </p>
            <p className="text-white/50 text-sm mb-10 max-w-md">
              Same energy as the kitchen, on your speakers. Hit play and ride the wave.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                href={SPOTIFY_PLAYLIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-white text-brand-blue px-7 py-3.5 font-heading font-semibold text-sm tracking-wide uppercase transition-all duration-300 hover:bg-white/90 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(255,255,255,0.25)]"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#1DB954]" aria-hidden="true">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                </svg>
                Listen on Spotify
                <ExternalLink size={14} className="opacity-60" />
              </a>

              <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-white/40 hidden sm:block">
                Vol. 01 — Live Original
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative">
              {/* Vinyl-style backdrop disc */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full bg-white/5 border border-white/10" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 md:w-72 md:h-72 rounded-full border border-white/5" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white/30" />

              <div className="relative z-10">
                <RetroCassette />
              </div>

              <motion.div
                className="absolute inset-0 -m-10 border border-dashed border-white/20 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-0 -m-16 border border-white/10 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
              />

              {/* Floating tags */}
              <motion.span
                className="absolute -top-2 -left-4 md:-left-8 font-heading text-[10px] uppercase tracking-widest text-white/50 bg-white/10 backdrop-blur-sm px-3 py-1 border border-white/20"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                Side A
              </motion.span>
              <motion.span
                className="absolute -bottom-2 -right-4 md:-right-8 font-heading text-[10px] uppercase tracking-widest text-white/50 bg-white/10 backdrop-blur-sm px-3 py-1 border border-white/20"
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                Press Play
              </motion.span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
