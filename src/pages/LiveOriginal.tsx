import { motion } from 'framer-motion';
import { Headphones, Users, Sparkles } from 'lucide-react';
import { Marquee, fadeInUp } from '../components/Animations';
import circleHighlight from '../images/circle-highlight.png';
import CheckerboardStrip from '../components/CheckerboardStrip';
import OGPlaylist from '../components/OGPlaylist';
import OGMerchDrop from '../components/OGMerchDrop';
import OGCommunityCTA from '../components/OGCommunityCTA';

const culturePoints = [
  {
    icon: Headphones,
    title: 'The Soundtrack',
    description: 'Every OBC outlet has a pulse. Music that matches the energy of the smash — bold, fresh, and unapologetically original.',
  },
  {
    icon: Users,
    title: 'The Community',
    description: 'Live Original isn\'t just a tagline. It\'s a way of showing up — in how we eat, how we build, and how we vibe together.',
  },
  {
    icon: Sparkles,
    title: 'The Vibe',
    description: 'From the kitchen to your headphones. Same culture, same energy. Take the OBC experience wherever you go.',
  },
];

export default function LiveOriginal() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center bg-brand-blue overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 to-transparent" />
        <div className="absolute top-20 right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-white/5 rounded-full blur-3xl" />

        <div className="relative z-10 section-padding py-32 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white/60 mb-4 block">
              Join the Culture
            </span>
            <h1 className="heading-xl text-white mb-6">
              Live<br />
              <span className="text-white relative inline-block">
                <img 
                  src={circleHighlight} 
                  alt="Highlight" 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] max-w-none object-contain opacity-90 z-0 pointer-events-none"
                />
                <span className="relative z-10">Original.</span>
              </span>
            </h1>
            <p className="text-lg text-white/70 max-w-lg leading-relaxed">
              More than burgers. A movement. A sound. A community of people who do things their own way — no shortcuts, no copies, just the real thing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Signature Checkerboard Pattern */}
      <CheckerboardStrip />

      {/* Intro */}
      <section className="section-padding py-20 md:py-28 bg-white">
        <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue mb-4 block">
            What It Means
          </span>
          <h2 className="heading-lg text-brand-black mb-6">
            Not Just Food.<br />
            <span className="text-brand-blue">A Way of Life.</span>
          </h2>
          <p className="text-brand-gray-dark text-base md:text-lg leading-relaxed max-w-2xl mb-16">
            Live Original is the heartbeat of Original Burger Co. It&apos;s the energy in our stores, the music on our speakers, and the community that shows up for every smash. We built OBC for people who appreciate authenticity — in flavor, in culture, and in how they move through the world.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {culturePoints.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-brand-gray p-6 md:p-8 border border-black/5 hover:border-brand-blue/20 transition-all duration-500"
            >
              <div className="w-12 h-12 bg-brand-blue/10 flex items-center justify-center mb-5 group-hover:bg-brand-blue transition-colors duration-500">
                <point.icon size={22} className="text-brand-blue group-hover:text-white transition-colors duration-500" />
              </div>
              <h3 className="font-heading font-bold text-lg text-brand-black mb-3">{point.title}</h3>
              <p className="text-sm text-brand-gray-dark leading-relaxed">{point.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* OG Playlist */}
      <OGPlaylist />

      {/* Merch Drop */}
      <OGMerchDrop />

      <OGCommunityCTA />
    </div>
  );
}
