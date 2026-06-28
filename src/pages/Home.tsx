import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, ChefHat, Leaf } from 'lucide-react';
import circleHighlight from '../images/circle-highlight.png';
import { useState, useEffect, useRef } from 'react';
import { Marquee, fadeInUp } from '../components/Animations';
import heroVideo from '../components/videos/vid-2-opt.mp4';

const whyOBC = [
  { icon: Flame, title: 'Smash Culture', description: 'We don\'t just cook burgers. We smash them. Creating that perfect crust, that caramelized edge, that crunch.' },
  { icon: ChefHat, title: 'Handcrafted', description: 'Every patty is hand-pressed. Every bun is toasted. Every sauce is house-made. No shortcuts. Ever.' },
  { icon: Leaf, title: 'Fresh Always', description: 'Fresh ingredients, sourced daily. No frozen patties. No pre-packaged anything. Real food, always.' },
];

export default function Home() {
  const [videoMuted, setVideoMuted] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVideoMuted(false);
          if (videoRef.current) {
            videoRef.current.play();
          }
        } else {
          setVideoMuted(true);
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

  return (
    <div>
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Video */}
        <video
          ref={videoRef}
          src={heroVideo}
          autoPlay
          playsInline
          preload="auto"
          muted={videoMuted}
          loop
          className="absolute inset-0 w-full h-full object-cover z-0"
          style={{ objectPosition: 'center 20%' }}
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
                Fresh.<br />
                Handcrafted.<br />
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
                Premium Smash Burgers crafted for real burger lovers. No shortcuts. No compromises. Just original flavor.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="flex flex-wrap gap-4"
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

      {/* Marquee */}
      <div className="bg-white py-5 overflow-hidden">
        <Marquee reverse>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="font-heading font-black text-lg text-brand-blue whitespace-nowrap mx-8">
              FRESH <span className="text-brand-blue/40">*</span> HANDCRAFTED <span className="text-brand-blue/40">*</span> ORIGINAL <span className="text-brand-blue/40">*</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* Built Different - Crafted Original */}
      <section className="bg-brand-blue section-padding py-24">
        <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
          <h2 className="heading-lg text-white mb-16">
            Built Different.<br />
            <span className="text-white/40">Crafted Original.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyOBC.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div className="w-14 h-14 border border-white/20 flex items-center justify-center mb-6 group-hover:bg-white group-hover:border-white transition-all duration-500">
                <item.icon size={24} className="text-white group-hover:text-brand-blue transition-colors duration-500" />
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-3">{item.title}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding py-24 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue mb-4 block">
              Join the Culture
            </span>
            <h2 className="heading-lg text-brand-black mb-6">
              Live<br />
              <span className="text-brand-blue relative inline-block">
                <img 
                  src={circleHighlight} 
                  alt="Highlight" 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] max-w-none object-contain opacity-90 z-0 pointer-events-none"
                />
                <span className="relative z-10">Original !</span>
              </span>
            </h2>
            <p className="text-brand-gray-dark mb-10 max-w-lg mx-auto">
              Whether you're craving a smash burger or looking to bring OBC to your city — we're here for it.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/live-original" className="btn-outline">
                Live Original
              </Link>
              <Link to="/og-partners" className="btn-outline hidden sm:inline-flex">
                OWN THE CULTURE
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
