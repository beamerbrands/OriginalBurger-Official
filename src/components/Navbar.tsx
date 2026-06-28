import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logoImage from '../images/obc-logo-new.png';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'OG MENU', path: '/menu' },
  { name: 'OG Ones', path: '/og-ones' },
  { name: 'OWN THE CULTURE', path: '/og-partners' },
  { name: 'Live Original', path: '/live-original' },
  { name: 'Stores', path: '/stores' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isBlueBg, setIsBlueBg] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      // Detect background color of section behind navbar
      const sections = document.querySelectorAll('section');
      let hasBlueBackground = false;
      
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        // Check if section is at the top (behind navbar)
        if (rect.top <= 80 && rect.bottom > 80) {
          const bgColor = window.getComputedStyle(section).backgroundColor;
          // Check if background is blue (#2222bf)
          hasBlueBackground = bgColor.includes('34, 34, 191') || bgColor.includes('rgb(34, 34, 191)');
        }
      });
      
      setIsBlueBg(hasBlueBackground);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/20 backdrop-blur-md border-b border-white/10 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="section-padding">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src={logoImage}
                alt="Original Burger Co."
                className="h-20 md:h-24 w-auto object-contain scale-110 origin-left"
              />
            </Link>

            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative group"
                >
                  <span className={`font-heading text-xs font-semibold uppercase tracking-[0.15em] transition-colors duration-300 ${
                    isBlueBg 
                      ? 'text-white' 
                      : scrolled 
                        ? 'text-brand-black' 
                        : 'text-brand-black'
                  } ${
                    location.pathname === link.path 
                      ? isBlueBg
                        ? 'text-white'
                        : 'text-brand-blue'
                      : ''
                  }`}>
                    {link.name}
                  </span>
                  <span className={`absolute -bottom-1 left-0 h-[2px] transition-all duration-300 ${
                    isBlueBg 
                      ? 'bg-white'
                      : 'bg-brand-blue'
                  } ${
                    location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`lg:hidden p-2 transition-colors ${
                  isBlueBg 
                    ? 'text-white' 
                    : scrolled 
                      ? 'text-brand-black' 
                      : 'text-brand-black'
                }`}
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white pt-20"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`font-heading text-3xl font-bold tracking-tight transition-colors duration-300 ${
                      location.pathname === link.path
                        ? 'text-brand-blue'
                        : 'text-brand-black hover:text-brand-blue'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}

            </div>
          </motion.div>
        )}
      </AnimatePresence>


    </>
  );
}
