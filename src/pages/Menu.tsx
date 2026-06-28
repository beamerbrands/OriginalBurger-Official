import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, ChefHat, ArrowRight } from 'lucide-react';
import { menuCategories } from '../data/menuData';
import { Link } from 'react-router-dom';
import smashingVid from '../components/videos/smashing-vid-opt.mp4';
import CheckerboardStrip from '../components/CheckerboardStrip';
import circleHighlight from '../images/circle-highlight.png';

const popularProducts = [
  { image: new URL('../images/transition-menu/1 (2).webp', import.meta.url).href },
  { image: new URL('../images/transition-menu/2.webp', import.meta.url).href },
  { image: new URL('../images/transition-menu/3.webp', import.meta.url).href },
  { image: new URL('../images/transition-menu/4.webp', import.meta.url).href },
  { image: new URL('../images/transition-menu/5.webp', import.meta.url).href },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('burgers');
  const [currentProductIndex, setCurrentProductIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (videoRef.current) {
            videoRef.current.play();
          }
        } else {
          if (videoRef.current) {
            videoRef.current.pause();
          }
        }
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProductIndex((prev) => (prev + 1) % popularProducts.length);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section with Video */}
      <section ref={heroRef} className="relative h-96 flex items-center overflow-hidden">
        {/* Background Video */}
        <video
          ref={videoRef}
          src={smashingVid}
          autoPlay
          playsInline
          preload="auto"
          muted={true}
          loop
          className="absolute inset-0 w-full h-full object-cover z-0"
          style={{ objectPosition: 'center 40%' }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 z-5" />

        <div className="relative z-10 section-padding w-full pt-32 pb-20">
          <div className="grid grid-cols-1 gap-12 items-center">
            <div className="max-w-xl">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="heading-xl text-white mb-6 drop-shadow-lg"
                style={{
                  textShadow: '0 10px 25px rgba(0, 0, 0, 0.8), 0 4px 8px rgba(0, 0, 0, 0.6)',
                }}
              >
                Eat<br />
                <span className="text-brand-blue relative inline-block">
                  <img 
                    src={circleHighlight} 
                    alt="Highlight" 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] max-w-none object-contain opacity-90 z-0 pointer-events-none"
                  />
                  <span className="relative z-10">Original.</span>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="text-lg text-white/80 max-w-md mb-10 leading-relaxed drop-shadow-md"
                style={{
                  textShadow: '0 6px 15px rgba(0, 0, 0, 0.7)',
                }}
              >
                Premium smash burgers, loaded sides, craft shakes. Everything handcrafted. Everything original.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="flex flex-wrap gap-4 hidden"
              >
                <Link to="/menu" className="btn-outline hover:bg-white hover:text-brand-black">
                  Explore Menu
                </Link>
                <Link to="/og-partners" className="btn-outline hidden sm:inline-flex hover:bg-white hover:text-brand-black">
                  OWN THE CULTURE
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Checkerboard Pattern */}
      <CheckerboardStrip />

      {/* India's Largest Section */}
      <section className="bg-white min-h-screen flex items-center">
        <div className="section-padding py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:pr-8"
            >
              <h2 className="heading-lg text-brand-blue leading-tight font-black">
                INDIA'S LARGEST<br />
                SMASH BURGER JOINT
              </h2>
            </motion.div>

            {/* Right Side - Rotating Products */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-72 h-72 rounded-lg overflow-hidden">
                <img
                  src={popularProducts[currentProductIndex].image}
                  alt="Product"
                  className="w-full h-full object-cover"
                  key={currentProductIndex}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="sticky top-20 z-30 bg-white border-b border-black/5">
        <div className="section-padding">
          <div className="flex gap-2 overflow-x-auto py-4 scrollbar-hide -mx-1">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap font-heading text-xs font-semibold uppercase tracking-[0.1em] px-5 py-2.5 transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-brand-blue text-white'
                    : 'bg-transparent text-brand-black hover:bg-brand-gray'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="section-padding py-16">
        {menuCategories.map((category) => (
          <div
            key={category.id}
            id={category.id}
            className={`${activeCategory === category.id ? 'block' : 'hidden'}`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center gap-4 mb-12">
                <h2 className="heading-md text-brand-black">{category.name}</h2>
                <div className="flex-1 h-px bg-black/10" />
                <span className="font-heading text-sm text-brand-gray-dark">
                  {category.items.length} items
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {category.items.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="group bg-white border border-black/5 hover:border-brand-blue/40 transition-all duration-500 overflow-hidden flex flex-col h-full rounded-xl shadow-md hover:shadow-xl"
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden aspect-square rounded-t-xl">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {/* Badges */}
                      <div className="absolute top-3 left-3">
                        {item.tag && (
                          <span className="bg-brand-blue text-white font-heading text-[10px] font-bold px-2.5 py-1 uppercase tracking-wide rounded-sm">
                            {item.tag}
                          </span>
                        )}
                        {item.bestseller && !item.tag && (
                          <span className="bg-brand-black text-white font-heading text-[10px] font-bold px-2.5 py-1 uppercase tracking-wide flex items-center gap-1 rounded-sm">
                            <Star size={9} /> Bestseller
                          </span>
                        )}
                        {item.chefsChoice && !item.tag && (
                          <span className="bg-amber-500 text-white font-heading text-[10px] font-bold px-2.5 py-1 uppercase tracking-wide flex items-center gap-1 rounded-sm">
                            <ChefHat size={9} /> Chef's Choice
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-grow">
                      <h3 className="font-heading font-bold text-base group-hover:text-brand-blue transition-colors duration-300 mb-2 line-clamp-2">
                        {item.name}
                      </h3>

                      {item.description && (
                        <p className="text-xs text-brand-gray-dark leading-relaxed mb-3 line-clamp-2 flex-grow">
                          {item.description}
                        </p>
                      )}

                      {/* Price Section */}
                      <div className="border-t border-black/5 pt-3 mt-auto">
                        {item.variants.length === 1 ? (
                          <div className="text-center">
                            <p className="font-heading text-sm text-brand-gray-dark">Price</p>
                            <p className="font-heading font-bold text-brand-blue text-lg">
                              ₹{item.variants[0].price}
                            </p>
                          </div>
                        ) : (
                          <div>
                            <p className="font-heading text-xs text-brand-gray-dark text-center mb-3">
                              {item.variants.length} Options Available
                            </p>
                            <div className="grid grid-cols-2 gap-2">
                              {item.variants.map((variant) => (
                                <div
                                  key={variant.name}
                                  className="bg-brand-gray/40 rounded-lg p-2 text-center hover:bg-brand-blue/10 transition-colors"
                                >
                                  <div className="flex items-center justify-center gap-1 mb-1">
                                    <p className="font-heading text-[11px] text-brand-black font-semibold">
                                      {variant.name}
                                    </p>
                                    {variant.type === 'veg' && (
                                      <svg width="12" height="12" viewBox="0 0 12 12" className="flex-shrink-0" aria-label="Vegetarian">
                                        <rect width="12" height="12" fill="none" stroke="#00AA00" strokeWidth="1"/>
                                        <circle cx="6" cy="6" r="4" fill="#00AA00"/>
                                      </svg>
                                    )}
                                    {variant.type === 'nonveg' && (
                                      <svg width="12" height="12" viewBox="0 0 12 12" className="flex-shrink-0" aria-label="Non-Vegetarian">
                                        <rect width="12" height="12" fill="none" stroke="#AA0000" strokeWidth="1"/>
                                        <polygon points="6,2 10,10 2,10" fill="#AA0000"/>
                                      </svg>
                                    )}
                                  </div>
                                  <p className="font-heading text-xs text-brand-blue font-bold mt-0.5">
                                    ₹{variant.price}
                                  </p>
                                </div>
                              ))}
                            </div>
                            {item.variants.length > 4 && (
                              <p className="text-center text-xs text-brand-gray-dark mt-2 font-heading">
                                +{item.variants.length - 4} more
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        ))}

        {/* View All Categories */}
        <div className="mt-20 pt-12 border-t border-black/5">
          <h3 className="font-heading font-bold text-sm uppercase tracking-[0.15em] text-brand-gray-dark mb-6">
            All Categories
          </h3>
          <div className="flex flex-wrap gap-3">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  document.getElementById(cat.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`font-heading text-xs font-semibold uppercase tracking-[0.1em] px-5 py-2.5 border transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-brand-blue text-white border-brand-blue'
                    : 'bg-transparent text-brand-black border-black/10 hover:border-brand-blue hover:text-brand-blue'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-blue section-padding py-24 md:py-32 relative overflow-hidden">
        {/* Edgy background pattern */}
        <div 
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: 'repeating-linear-gradient(-45deg, #ffffff, #ffffff 2px, transparent 2px, transparent 12px)'
          }}
        />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-heading text-xs font-bold uppercase tracking-[0.3em] text-white/50 mb-6 block">
              Don't Compromise
            </span>
            <h2 className="heading-xl text-white mb-8">
              CRAVING A<br />
              <span className="text-white/30">SMASH?</span>
            </h2>
            
            <p className="text-white/80 mb-12 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-medium">
              Start with our <span className="font-bold text-white">Oklahoma Onion Smash</span>. Double smashed patties, caramelized onion melt, and our signature sauce. No shortcuts, just the real thing.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/stores" className="inline-flex items-center gap-2 bg-white text-brand-blue px-8 py-4 font-heading font-bold text-sm tracking-widest uppercase transition-all duration-300 hover:bg-transparent hover:text-white border-2 border-white">
                Find a Store <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
