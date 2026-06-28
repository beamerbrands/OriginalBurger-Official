import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram, Linkedin, ArrowRight, Send, MessageSquare, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fadeInUp, Marquee } from '../components/Animations';
import CheckerboardStrip from '../components/CheckerboardStrip';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'abhisek@beamerbrands.com', href: 'mailto:abhisek@beamerbrands.com' },
  { icon: Phone, label: 'Phone', value: '+91 7847927792', href: 'tel:+917847927792' },
  { icon: MapPin, label: 'Headquarters', value: '48, 2nd Cross Rd, Shanthi Pura, Phase 2, Electronic City, Bengaluru, Karnataka 560100', href: '#' },
];

const inquiryTypes = [
  { icon: MessageSquare, title: 'General Inquiry', description: 'Questions, feedback, or just want to say what\'s up.' },
  { icon: Building2, title: 'Franchise Inquiry', description: 'Interested in bringing OBC to your city? Let\'s talk.' },
  { icon: Send, title: 'Press & Media', description: 'Media requests, collaborations, and partnerships.' },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'general',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent! We\'ll get back to you soon.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      {/* Hero */}
      <section className="section-padding pt-32 pb-16 bg-brand-blue">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="heading-xl text-white mb-4">
            Let's<br />
            <span className="text-white">Connect.</span>
          </h1>
          <p className="text-lg text-white/50 max-w-md">
            Got something to say? We're all ears. Hit us up.
          </p>
        </motion.div>
      </section>

      {/* Marquee */}
      <div className="bg-brand-blue py-4 overflow-hidden">
        <Marquee>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="font-heading font-black text-base text-white/70 whitespace-nowrap mx-6">
              REACH OUT <span className="text-white/30">*</span> STAY CONNECTED <span className="text-white/30">*</span> LET'S TALK <span className="text-white/30">*</span> HIT US UP <span className="text-white/30">*</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* Signature Checkerboard Pattern */}
      <CheckerboardStrip />

      {/* Inquiry Types */}
      <section className="section-padding py-20 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {inquiryTypes.map((type, i) => (
            <motion.div
              key={type.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 border border-black/5 hover:border-brand-blue/20 transition-all duration-500 group"
            >
              <type.icon size={28} className="text-brand-blue mb-4" />
              <h3 className="font-heading font-bold text-lg text-brand-black mb-2">{type.title}</h3>
              <p className="text-sm text-brand-gray-dark leading-relaxed">{type.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="section-padding py-20 bg-brand-gray">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Form */}
          <div className="lg:col-span-3">
            <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
              <h2 className="heading-md text-brand-black mb-8">
                Drop Us<br />
                <span className="text-brand-blue">A Line.</span>
              </h2>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-heading text-xs font-semibold uppercase tracking-[0.1em] text-brand-gray-dark mb-2 block">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-black/10 bg-white px-4 py-3 text-sm font-body focus:outline-none focus:border-brand-blue transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="font-heading text-xs font-semibold uppercase tracking-[0.1em] text-brand-gray-dark mb-2 block">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border border-black/10 bg-white px-4 py-3 text-sm font-body focus:outline-none focus:border-brand-blue transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-heading text-xs font-semibold uppercase tracking-[0.1em] text-brand-gray-dark mb-2 block">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border border-black/10 bg-white px-4 py-3 text-sm font-body focus:outline-none focus:border-brand-blue transition-colors"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label className="font-heading text-xs font-semibold uppercase tracking-[0.1em] text-brand-gray-dark mb-2 block">
                    Inquiry Type
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full border border-black/10 bg-white px-4 py-3 text-sm font-body focus:outline-none focus:border-brand-blue transition-colors"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="franchise">Franchise Inquiry</option>
                    <option value="press">Press & Media</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-heading text-xs font-semibold uppercase tracking-[0.1em] text-brand-gray-dark mb-2 block">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full border border-black/10 bg-white px-4 py-3 text-sm font-body focus:outline-none focus:border-brand-blue transition-colors resize-none"
                  placeholder="What's on your mind?"
                />
              </div>

              <button type="submit" className="btn-primary flex items-center gap-2">
                Send Message <ArrowRight size={16} />
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <div className="space-y-6 mb-12">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 bg-brand-blue/10 flex items-center justify-center group-hover:bg-brand-blue transition-colors duration-300 shrink-0">
                    <info.icon size={20} className="text-brand-blue group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <p className="font-heading text-xs font-semibold uppercase tracking-[0.15em] text-brand-gray-dark mb-1">
                      {info.label}
                    </p>
                    <p className="font-body text-brand-black group-hover:text-brand-blue transition-colors">
                      {info.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="bg-brand-blue p-8">
              <h3 className="font-heading font-bold text-lg text-white mb-4">Follow the Culture</h3>
              <p className="text-sm text-white/60 mb-6">Stay connected. Stay original.</p>
              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/originalburger.co/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 flex items-center justify-center hover:bg-white hover:text-brand-blue text-white transition-all duration-300"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/company/original-burger-co"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 flex items-center justify-center hover:bg-white hover:text-brand-blue text-white transition-all duration-300"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            <div className="mt-6 bg-white p-8 border border-black/5">
              <h3 className="font-heading font-bold text-lg text-brand-black mb-2">Franchise?</h3>
              <p className="text-sm text-brand-gray-dark mb-4">Want to bring OBC to your city?</p>
              <Link to="/og-partners" className="btn-primary text-xs inline-flex items-center gap-1.5">
                OWN THE CULTURE <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
