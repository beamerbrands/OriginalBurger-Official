import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Heart, Zap, Linkedin, Instagram } from 'lucide-react';
import { useState } from 'react';
import { Marquee, fadeInUp } from '../components/Animations';
import CheckerboardStrip from '../components/CheckerboardStrip';
import circleHighlight from '../images/circle-highlight.png';
import birajaImage from '../images/biraja rout.webp';
import abilashImage from '../images/abilash belur.webp';
import sandeepImage from '../images/sandeep satapathy.webp';
import beamerLogo from '../images/Beamer,Logo126-1024x1024-Picsart-BackgroundRemover.webp';
import patternImage from '../images/patterns/pattern1.webp';

const timeline = [
  { year: 'Jan 2024', title: 'Kalyan Nagar, Bangalore', description: 'The first Original Burger Co. opened its doors. Where the smash began.' },
  { year: 'Jan 2025', title: 'Miraya, Bangalore', description: 'Second location. Doubling down on the Bangalore energy.' },
  { year: 'Feb 2025', title: 'Koramangala, Bangalore', description: 'The heart of Bangalore. OBC in the city\'s favorite food hub.' },
  { year: 'Jun 2025', title: 'JP Nagar, Bangalore', description: 'Expanding the OG presence across Bangalore.' },
  { year: 'Sep 2025', title: 'Essensai Mall, Whitefield, Bangalore', description: 'Premium destination. Premium smash burgers.' },
  { year: 'Nov 2025', title: 'Besant Nagar, Chennai, Tamil Nadu', description: 'We brought the smash to Chennai. Same energy. Same original quality.' },
  { year: 'Jan 2026', title: 'Prestige Tower, Bangalore', description: 'Back to where it all started. Growing stronger.' },
  { year: 'Mar 2026', title: 'Adyar, Chennai', description: 'Chennai gets another location. More smash for the South.' },
  { year: 'May 2026', title: 'Film Nagar, Hyderabad', description: 'The next chapter. Hyderabad, the original is here.' },
];

const values = [
  { icon: Target, title: 'Uncompromising Quality', description: 'Every ingredient matters. Every patty is hand-pressed. Every detail is intentional.' },
  { icon: Eye, title: 'Original Vision', description: 'We\'re not here to follow trends. We\'re here to set them. Originality is our DNA.' },
  { icon: Heart, title: 'Community First', description: 'OBC is more than burgers. It\'s a culture. A community of people who appreciate the real thing.' },
  { icon: Zap, title: 'Bold Energy', description: 'From our flavors to our spaces — everything carries that bold, youthful energy.' },
];

export default function OGOnes() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center bg-brand-blue overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 to-transparent" />
        <div className="relative z-10 section-padding py-32 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white mb-4 block">
              The Origin Story
            </span>
            <h1 className="heading-xl text-white mb-6">
              The OG<br />
              <span className="text-white">Ones.</span>
            </h1>
            <p className="text-lg text-white max-w-lg leading-relaxed">
              Every brand has a story. Ours starts with a simple belief: that burgers deserve better. That India deserves the original.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-brand-blue py-4 overflow-hidden shadow-lg">
        <Marquee reverse={true}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="font-heading font-black text-base text-white whitespace-nowrap mx-6">
              ORIGINAL SINCE DAY ONE <span className="text-white/60">*</span> NO SHORTCUTS <span className="text-white/60">*</span> BUILT DIFFERENT <span className="text-white/60">*</span> THE OG ONES <span className="text-white/60">*</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* Signature Checkerboard Pattern */}
      <CheckerboardStrip />

      {/* Founder Story */}
      <section className="relative min-h-screen flex items-center bg-white overflow-hidden">
        {/* Pattern Background - Left Half */}
        <div className="absolute top-0 left-0 w-1/2 h-full opacity-15 pointer-events-none">
          <img
            src={patternImage}
            alt="Pattern"
            className="w-full h-full object-cover"
          />
          {/* Gradient fade from pattern to white */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-white" />
        </div>

        <div className="section-padding py-24 bg-white w-full relative z-10">
          <div className="grid grid-cols-1 gap-16 items-center">
            <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
              <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue mb-4 block">
                The Story
              </span>
              <h2 className="heading-lg text-brand-black mb-8">
                Born From<br />
                <span className="text-brand-blue">Obsession.</span>
              </h2>
              <div className="space-y-5 text-brand-gray-dark leading-relaxed">
                <p>
                  Original Burger Co. was born from a simple frustration: the lack of truly great smash burgers in India. We grew up watching burger culture evolve globally — the crispy edges, the caramelized crust, the perfect cheese melt — and we knew India deserved that experience.
                </p>
                <p>
                  So we built it. Not a copy. Not a "desi version." The real deal. Hand-pressed patties. House-made sauces. Brioche buns. The works.
                </p>
                <p>
                  Under <strong className="text-brand-blue">Bramer Brands</strong>, OBC is part of a bigger vision — building India's most iconic food brands. Brands that don't just serve food, but create culture.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="section-padding py-24 bg-white">
        <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
          <div className="text-center mb-16">
            <p className="text-xl md:text-2xl text-brand-black mb-4">
              "Meet the <span className="text-brand-blue font-bold relative inline-block">
                <img 
                  src={circleHighlight} 
                  alt="Highlight" 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] max-w-none object-contain opacity-90 z-0 pointer-events-none"
                />
                <span className="relative z-10">Originals</span>
              </span> Behind the Smash"
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-3 gap-3 md:gap-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="relative group"
          >
            <div className="aspect-[3/4] bg-gradient-to-br from-brand-blue to-brand-blue/60 overflow-hidden relative shadow-lg group-hover:shadow-2xl transition-all duration-300">
              <img
                src={birajaImage}
                alt="Biraja Prasad Rout"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-1 left-1 md:bottom-2 md:left-2 bg-gradient-to-r from-brand-black/90 to-brand-black/70 backdrop-blur-sm px-1 py-0.5 md:px-1.5 md:py-1 border-l border-brand-blue group-hover:border-white transition-all duration-300 max-w-[80%]"
              >
                <motion.span 
                  className="font-heading font-bold text-white text-[7px] md:text-[10px] uppercase tracking-wide leading-tight block"
                  whileHover={{ letterSpacing: '0.1em' }}
                  transition={{ duration: 0.3 }}
                >
                  Founder &
                </motion.span>
                <motion.span 
                  className="font-heading font-bold text-brand-blue group-hover:text-white text-[7px] md:text-[10px] uppercase tracking-wide leading-tight block transition-colors duration-300"
                  whileHover={{ letterSpacing: '0.1em' }}
                  transition={{ duration: 0.3 }}
                >
                  CEO
                </motion.span>
              </motion.div>
            </div>
            <div className="mt-2 md:mt-4 text-center">
              <h3 className="font-heading font-bold text-xs sm:text-sm md:text-lg text-brand-black">Biraja Prasad Rout</h3>
              <div className="flex justify-center gap-1.5 md:gap-3 mt-2 md:mt-3">
                <motion.a
                  href="https://www.linkedin.com/company/original-burger-co"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue hover:bg-brand-blue hover:text-white transition-all duration-300"
                >
                  <Linkedin size={16} />
                </motion.a>
                <motion.a
                  href="https://www.instagram.com/originalburger.co/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue hover:bg-brand-blue hover:text-white transition-all duration-300"
                >
                  <Instagram size={16} />
                </motion.a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="relative group"
          >
            <div className="aspect-[3/4] bg-gradient-to-br from-brand-blue to-brand-blue/60 overflow-hidden relative shadow-lg group-hover:shadow-2xl transition-all duration-300">
              <img
                src={abilashImage}
                alt="Abilash Bellur"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-1 left-1 md:bottom-2 md:left-2 bg-gradient-to-r from-brand-black/90 to-brand-black/70 backdrop-blur-sm px-1 py-0.5 md:px-1.5 md:py-1 border-l border-brand-blue group-hover:border-white transition-all duration-300 max-w-[80%]"
              >
                <motion.span 
                  className="font-heading font-bold text-white text-[7px] md:text-[10px] uppercase tracking-wide leading-tight block"
                  whileHover={{ letterSpacing: '0.1em' }}
                  transition={{ duration: 0.3 }}
                >
                  Co-Founder &
                </motion.span>
                <motion.span 
                  className="font-heading font-bold text-brand-blue group-hover:text-white text-[7px] md:text-[10px] uppercase tracking-wide leading-tight block transition-colors duration-300"
                  whileHover={{ letterSpacing: '0.1em' }}
                  transition={{ duration: 0.3 }}
                >
                  COO
                </motion.span>
              </motion.div>
            </div>
            <div className="mt-2 md:mt-4 text-center">
              <h3 className="font-heading font-bold text-xs sm:text-sm md:text-lg text-brand-black">Abilash Bellur</h3>
              <div className="flex justify-center gap-1.5 md:gap-3 mt-2 md:mt-3">
                <motion.a
                  href="https://www.linkedin.com/company/original-burger-co"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue hover:bg-brand-blue hover:text-white transition-all duration-300"
                >
                  <Linkedin size={16} />
                </motion.a>
                <motion.a
                  href="https://www.instagram.com/originalburger.co/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue hover:bg-brand-blue hover:text-white transition-all duration-300"
                >
                  <Instagram size={16} />
                </motion.a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="relative group"
          >
            <div className="aspect-[3/4] bg-gradient-to-br from-brand-blue to-brand-blue/60 overflow-hidden relative shadow-lg group-hover:shadow-2xl transition-all duration-300">
              <img
                src={sandeepImage}
                alt="Sandeep Satapathy"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-1 left-1 md:bottom-2 md:left-2 bg-gradient-to-r from-brand-black/90 to-brand-black/70 backdrop-blur-sm px-1 py-0.5 md:px-1.5 md:py-1 border-l border-brand-blue group-hover:border-white transition-all duration-300 max-w-[80%]"
              >
                <motion.span 
                  className="font-heading font-bold text-white text-[7px] md:text-[10px] uppercase tracking-wide leading-tight block"
                  whileHover={{ letterSpacing: '0.1em' }}
                  transition={{ duration: 0.3 }}
                >
                  Co-Founder &
                </motion.span>
                <motion.span 
                  className="font-heading font-bold text-brand-blue group-hover:text-white text-[7px] md:text-[10px] uppercase tracking-wide leading-tight block transition-colors duration-300"
                  whileHover={{ letterSpacing: '0.1em' }}
                  transition={{ duration: 0.3 }}
                >
                  CBDO
                </motion.span>
              </motion.div>
            </div>
            <div className="mt-2 md:mt-4 text-center">
              <h3 className="font-heading font-bold text-xs sm:text-sm md:text-lg text-brand-black">Sandeep Satapathy</h3>
              <div className="flex justify-center gap-1.5 md:gap-3 mt-2 md:mt-3">
                <motion.a
                  href="https://www.linkedin.com/company/original-burger-co"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue hover:bg-brand-blue hover:text-white transition-all duration-300"
                >
                  <Linkedin size={16} />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brand Vision */}
      <section className="section-padding py-24 bg-brand-gray">
        <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue mb-4 block">
            Our DNA
          </span>
          <h2 className="heading-lg text-brand-black mb-16">
            What We<br />
            <span className="text-brand-blue">Stand For.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:gap-8">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white p-4 md:p-8 border border-black/5 group hover:border-brand-blue/20 transition-all duration-500"
            >
              <div className="w-8 h-8 md:w-12 md:h-12 bg-brand-blue/10 flex items-center justify-center mb-3 md:mb-6 group-hover:bg-brand-blue transition-colors duration-500">
                <value.icon className="w-[18px] h-[18px] md:w-[22px] md:h-[22px] text-brand-blue group-hover:text-white transition-colors duration-500" />
              </div>
              <h3 className="font-heading font-bold text-sm md:text-xl text-brand-black mb-2 md:mb-3">{value.title}</h3>
              <p className="text-xs md:text-sm text-brand-gray-dark leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding py-24 bg-white">
        <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue mb-4 block">
            The Journey
          </span>
          <h2 className="heading-lg text-brand-black mb-16">
            How It<br />
            <span className="text-brand-blue">Went Down.</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-brand-blue/20 -translate-x-1/2" />

          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`relative flex items-start gap-8 mb-12 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              <div className={`hidden md:block flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                <div className={`inline-block max-w-sm ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <h3 className="font-heading font-bold text-xl text-brand-black mb-2">{item.title}</h3>
                  <p className="text-sm text-brand-gray-dark leading-relaxed">{item.description}</p>
                </div>
              </div>

              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                <div className="w-8 h-8 bg-brand-blue flex items-center justify-center">
                  <span className="text-white font-heading font-bold text-[10px]">{item.year.slice(-2)}</span>
                </div>
              </div>

              <div className="md:hidden ml-12">
                <span className="font-heading font-bold text-sm text-brand-blue">{item.year}</span>
                <h3 className="font-heading font-bold text-xl text-brand-black mb-2">{item.title}</h3>
                <p className="text-sm text-brand-gray-dark leading-relaxed">{item.description}</p>
              </div>

              <div className="hidden md:block flex-1">
                <span className="font-heading font-bold text-2xl text-brand-blue">{item.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bramer Brands */}
      {/* <section className="bg-brand-blue section-padding py-24">
        <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
          <div className="max-w-3xl mx-auto text-center">
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-4 block">
              Parent Brand
            </span>

            {/* Flip Card */}
            {/* <div
              onMouseEnter={() => setIsFlipped(true)}
              onMouseLeave={() => setIsFlipped(false)}
              className="perspective cursor-pointer mb-6"
              style={{ perspective: '1000px' }}
            >
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
                style={{
                  transformStyle: 'preserve-3d',
                  transformOrigin: 'center',
                }}
                className="relative h-72 flex items-center justify-center"
              >
                {/* Front - Text */}
                {/* <motion.div
                  animate={{ opacity: isFlipped ? 0 : 1 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    backfaceVisibility: 'hidden',
                  }}
                  className="absolute inset-0 flex flex-col items-center justify-center"
                >
                  <h2 className="heading-lg text-white pointer-events-none">
                    Bramer<br />Brands
                  </h2>
                </motion.div>

                {/* Back - Logo */}
                {/* <motion.div
                  animate={{ opacity: isFlipped ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <img
                    src={beamerLogo}
                    alt="Beamer Brands Logo"
                    className="h-56 w-auto object-contain pointer-events-none"
                  />
                </motion.div>
              </motion.div>
            </div>

            <p className="text-white/60 leading-relaxed mb-8">
              Bramer Brands is building India's next generation of iconic food brands. Each brand under the Bramer umbrella carries the same DNA — uncompromising quality, original vision, and bold energy. Original Burger Co. is just the beginning.
            </p>
            <Link to="/og-partners" className="btn-white inline-flex items-center gap-2">
              Join the Movement <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </section> */}
    </div>
  );
}
