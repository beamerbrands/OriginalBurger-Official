import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone, Mail, ArrowUpRight, Linkedin } from 'lucide-react';
import logoImage from '../images/LOGO1 0.webp';
import CheckerboardStrip from './CheckerboardStrip';

export default function Footer() {
  return (
    <footer className="bg-brand-blue text-white">
      {/* Signature Checkerboard Pattern Strip */}
      <CheckerboardStrip />
      <div className="section-padding py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-4 mb-6">
              <img src={logoImage} alt="Original Burger Co." className="h-20 w-auto object-contain" />
            </Link>
            <p className="text-base text-white/90 leading-relaxed max-w-md">
              Premium smash burgers crafted for real burger lovers. Fresh. Handcrafted. Original.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="https://www.instagram.com/originalburger.co/" target="_blank" rel="noopener noreferrer"
                className="w-12 h-12 border border-white/30 flex items-center justify-center hover:bg-white hover:text-brand-blue transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="https://www.linkedin.com/company/original-burger-co" target="_blank" rel="noopener noreferrer"
                className="w-12 h-12 border border-white/30 flex items-center justify-center hover:bg-white hover:text-brand-blue transition-all duration-300">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div className="flex flex-row justify-between gap-6 md:block">
            <div className="w-1/2 md:w-full">
              <h4 className="font-heading font-bold text-sm uppercase tracking-[0.15em] mb-6 text-white/70">Navigate</h4>
              <ul className="space-y-3">
                {[
                  { name: 'Home', path: '/' },
                  { name: 'Menu', path: '/menu' },
                  { name: 'OG Ones', path: '/og-ones' },
                  { name: 'OG Partners', path: '/og-partners' },
                  { name: 'Live Original', path: '/live-original' },
                  { name: 'Stores', path: '/stores' },
                  { name: 'Contact', path: '/contact' },
                ].map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-white hover:text-white/70 transition-colors duration-300 flex items-center gap-1 group"
                    >
                      {link.name}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="w-1/2 md:w-full">
              <h4 className="font-heading font-bold text-sm uppercase tracking-[0.15em] mb-6 text-white/70">Locations</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <MapPin size={16} className="text-white mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-white">Bangalore</p>
                    <p className="text-xs text-white/60">Now Open</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin size={16} className="text-white mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-white">Chennai</p>
                    <p className="text-xs text-white/60">Now Open</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin size={16} className="text-white mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-white">Hyderabad</p>
                    <p className="text-xs text-white/70">Coming Soon</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-[0.15em] mb-6 text-white/70">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone size={16} className="text-white mt-0.5 shrink-0" />
                <a href="tel:+917847927792" className="text-sm text-white hover:text-white/70 transition-colors">+91 7847927792</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="text-white mt-0.5 shrink-0" />
                <a href="mailto:abhisek@beamerbrands.com" className="text-sm text-white hover:text-white/70 transition-colors">abhisek@beamerbrands.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-white mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-white">48, 2nd Cross Rd, Shanthi Pura</p>
                  <p className="text-xs text-white/60">Electronic City, Bengaluru</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/70">
            &copy; {new Date().getFullYear()} Original Burger Co. All rights reserved.
          </p>
          {/* <p className="text-sm text-white/40">
            A <span className="text-brand-blue font-semibold">Bramer Brands</span> Venture
          </p> */}
        </div>
      </div>
    </footer>
  );
}
