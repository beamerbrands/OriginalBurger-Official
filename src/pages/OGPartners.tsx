import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, ChefHat, Heart, Zap } from 'lucide-react';
import { fadeInUp, Marquee } from '../components/Animations';
import CheckerboardStrip from '../components/CheckerboardStrip';
import circleHighlight from '../images/circle-highlight.png';

const values = [
  { icon: Flame, title: '100% Fresh Meat. No Frozen', description: 'Freshness is non-negotiable. We believe that the quality of our burgers starts with the quality of our ingredients.' },
  { icon: ChefHat, title: 'Handcrafted', description: 'Our burgers aren\'t mass-produced or pre-assembled. Each burger is meticulously handcrafted by our skilled team of burger artisans.' },
  { icon: Heart, title: 'Craftsmanship', description: 'Crafting the perfect burger is both an art and a science. It requires skill, passion, and a commitment to excellence.' },
  { icon: Zap, title: 'Commitment', description: 'Our commitment to sourcing only the freshest ingredients, ensuring that every bite bursts with flavor and quality.' },
];

export default function OGPartners() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    number: '',
    cityPreference: '',
    openSoon: '',
    budget75Lacs: '',
    ownedBusiness: '',
    franchisePartner: '',
    commercialProperty: '',
    aboutYou: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest! We will get back to you soon.');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      number: '',
      cityPreference: '',
      openSoon: '',
      budget75Lacs: '',
      ownedBusiness: '',
      franchisePartner: '',
      commercialProperty: '',
      aboutYou: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
            className="max-w-3xl"
          >
            <h1 className="heading-xl text-white mb-6">
              Become a Original Owner
            </h1>
            <p className="text-xl text-white/70 leading-relaxed">
              Join the OG Family and bring exceptional taste to your community
            </p>
          </motion.div>
        </div>
      </section>

      {/* Signature Checkerboard Pattern */}
      <CheckerboardStrip />

      {/* JOIN THE OG FAMILY Section */}
      <section className="section-padding py-32 bg-white">
        <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue mb-4 block">
                Join Us
              </span>
              <h2 className="heading-lg text-brand-black mb-8">
                Are you passionate about bringing<br />
                <span className="text-brand-blue">exceptional taste and quality</span><br />
                to your community?
              </h2>
            </div>
            <div className="space-y-6 text-lg text-brand-gray-dark leading-relaxed">
              <p>
                At Original Burger Co., we are excited to offer a unique opportunity to become part of our rapidly growing family by opening your own franchise.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Why Own Section */}
      <section className="section-padding py-32 bg-brand-gray">
        <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
          <div className="max-w-4xl mx-auto">
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue mb-4 block">
              Why Own a Franchise
            </span>
            <h2 className="heading-lg text-brand-black mb-12">
              Why Own a <span className="relative inline-block">
                <img 
                  src={circleHighlight} 
                  alt="Highlight" 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] max-w-none object-contain opacity-90 z-0 pointer-events-none"
                />
                <span className="relative z-10">Original</span>
              </span> Burger<br />
              <span className="text-brand-blue">Franchise?</span>
            </h2>
            <p className="text-lg text-brand-gray-dark leading-relaxed mb-8">
              Owning a franchise of Original Burger offers you the chance to bring the ultimate gourmet burger experience to your city. As India's premier smashed burger brand, we pride ourselves on using only fresh, never frozen meat to craft delicious, high-quality burgers that customers love. With a strong focus on innovation, exceptional taste, and operational excellence, we provide our franchise partners with comprehensive training, marketing support, and efficient supply chain management. Join the Original Burger family and be part of a brand that's redefining the burger game across India!
            </p>
          </div>
        </motion.div>
      </section>

      {/* Core Values */}
      <section className="section-padding py-32 bg-white">
        <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
          <div className="text-center mb-16">
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue mb-4 block">
              Our Core Values
            </span>
            <h2 className="heading-lg text-brand-black mb-4">
              What We<br />
              <span className="text-brand-blue">Stand For</span>
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 max-w-6xl mx-auto">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-4 md:p-8 bg-brand-gray hover:bg-brand-blue transition-all duration-500 border-l-4 border-transparent hover:border-brand-blue"
            >
              <div className="w-10 h-10 md:w-14 md:h-14 bg-brand-blue/10 group-hover:bg-white/20 flex items-center justify-center mb-3 md:mb-6 transition-all duration-500">
                <value.icon className="w-5 h-5 md:w-[26px] md:h-[26px] text-brand-blue group-hover:text-white transition-colors duration-500" />
              </div>
              <h3 className="font-heading font-bold text-sm md:text-lg text-brand-black group-hover:text-white mb-2 md:mb-3 transition-colors duration-500">{value.title}</h3>
              <p className="text-xs md:text-sm text-brand-gray-dark group-hover:text-white/80 leading-relaxed transition-colors duration-500">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Key Details */}
      <section className="section-padding py-16 md:py-32 bg-brand-blue">
        <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8 md:mb-16">
              <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white/60 mb-4 block">
                Key Requirements
              </span>
              <h2 className="heading-lg text-white mb-4">
                Investment &<br />
                <span className="text-white/40">Space Requirements</span>
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3 md:gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 p-4 md:p-10 rounded-lg hover:bg-white/15 transition-all duration-500"
              >
                <p className="font-heading text-[10px] md:text-sm uppercase tracking-wide md:tracking-widest text-white/60 mb-2 md:mb-4 leading-tight">Minimum Area Requirement</p>
                <p className="font-heading font-black text-2xl sm:text-3xl md:text-5xl text-white mb-1 md:mb-2">1000</p>
                <p className="text-white/80 text-xs md:text-sm">Square Feet</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 p-4 md:p-10 rounded-lg hover:bg-white/15 transition-all duration-500"
              >
                <p className="font-heading text-[10px] md:text-sm uppercase tracking-wide md:tracking-widest text-white/60 mb-2 md:mb-4 leading-tight">Average Payback Period</p>
                <p className="font-heading font-black text-2xl sm:text-3xl md:text-5xl text-white mb-1 md:mb-2">30-36</p>
                <p className="text-white/80 text-xs md:text-sm">Months</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Form Section */}
      <section className="section-padding py-16 md:py-32 bg-white">
        <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
          <div className="max-w-3xl mx-auto text-center mb-8 md:mb-16">
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue mb-4 block">
              Application Form
            </span>
            <h2 className="heading-lg text-brand-black mb-4">
              Begin Your<br />
              <span className="text-brand-blue">Franchise Journey</span>
            </h2>
            <p className="text-base md:text-lg text-brand-gray-dark">Fill in your details and our team will get in touch with you soon</p>
          </div>
        </motion.div>

        <motion.form 
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="space-y-5 md:space-y-8">
            {/* First Name & Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <label className="font-heading text-xs md:text-sm font-semibold text-brand-black mb-2 md:mb-3 block">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  placeholder="Enter your first name"
                  className="w-full border-2 border-brand-gray px-3 py-2.5 md:px-4 md:py-3 text-xs md:text-sm font-body focus:outline-none focus:border-brand-blue focus:bg-brand-blue/5 transition-all duration-300 rounded-lg"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
              >
                <label className="font-heading text-xs md:text-sm font-semibold text-brand-black mb-2 md:mb-3 block">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  placeholder="Enter your last name"
                  className="w-full border-2 border-brand-gray px-3 py-2.5 md:px-4 md:py-3 text-xs md:text-sm font-body focus:outline-none focus:border-brand-blue focus:bg-brand-blue/5 transition-all duration-300 rounded-lg"
                />
              </motion.div>
            </div>

            {/* Email & Number */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <label className="font-heading text-xs md:text-sm font-semibold text-brand-black mb-2 md:mb-3 block">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="w-full border-2 border-brand-gray px-3 py-2.5 md:px-4 md:py-3 text-xs md:text-sm font-body focus:outline-none focus:border-brand-blue focus:bg-brand-blue/5 transition-all duration-300 rounded-lg"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 }}
              >
                <label className="font-heading text-xs md:text-sm font-semibold text-brand-black mb-2 md:mb-3 block">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="number"
                  value={formData.number}
                  onChange={handleChange}
                  required
                  placeholder="+91 98765 43210"
                  className="w-full border-2 border-brand-gray px-3 py-2.5 md:px-4 md:py-3 text-xs md:text-sm font-body focus:outline-none focus:border-brand-blue focus:bg-brand-blue/5 transition-all duration-300 rounded-lg"
                />
              </motion.div>
            </div>

            {/* City Preference & How Soon */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <label className="font-heading text-xs md:text-sm font-semibold text-brand-black mb-2 md:mb-3 block">
                  City Preference <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="cityPreference"
                  value={formData.cityPreference}
                  onChange={handleChange}
                  required
                  placeholder="Enter preferred city"
                  className="w-full border-2 border-brand-gray px-3 py-2.5 md:px-4 md:py-3 text-xs md:text-sm font-body focus:outline-none focus:border-brand-blue focus:bg-brand-blue/5 transition-all duration-300 rounded-lg"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35 }}
              >
                <label className="font-heading text-xs md:text-sm font-semibold text-brand-black mb-2 md:mb-3 block">
                  Timeline to Open <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="openSoon"
                  value={formData.openSoon}
                  onChange={handleChange}
                  required
                  placeholder="e.g., 6 months, 1 year"
                  className="w-full border-2 border-brand-gray px-3 py-2.5 md:px-4 md:py-3 text-xs md:text-sm font-body focus:outline-none focus:border-brand-blue focus:bg-brand-blue/5 transition-all duration-300 rounded-lg"
                />
              </motion.div>
            </div>

            {/* Radio Questions */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-4 md:space-y-6 bg-brand-gray/50 p-4 md:p-8 rounded-lg"
            >
              <div>
                <label className="font-heading text-xs md:text-sm font-semibold text-brand-black mb-3 md:mb-4 block">
                  Do you have a budget of 75 Lacs+? <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-6 md:gap-8">
                  <label className="flex items-center gap-2 md:gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="budget75Lacs"
                      value="yes"
                      checked={formData.budget75Lacs === 'yes'}
                      onChange={handleChange}
                      className="w-4 h-4 md:w-5 md:h-5 accent-brand-blue"
                    />
                    <span className="text-xs md:text-sm font-body text-brand-gray-dark group-hover:text-brand-blue transition-colors">Yes</span>
                  </label>
                  <label className="flex items-center gap-2 md:gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="budget75Lacs"
                      value="no"
                      checked={formData.budget75Lacs === 'no'}
                      onChange={handleChange}
                      className="w-4 h-4 md:w-5 md:h-5 accent-brand-blue"
                    />
                    <span className="text-xs md:text-sm font-body text-brand-gray-dark group-hover:text-brand-blue transition-colors">No</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="font-heading text-xs md:text-sm font-semibold text-brand-black mb-3 md:mb-4 block">
                  Have you ever owned a business? <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-6 md:gap-8">
                  <label className="flex items-center gap-2 md:gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="ownedBusiness"
                      value="yes"
                      checked={formData.ownedBusiness === 'yes'}
                      onChange={handleChange}
                      className="w-4 h-4 md:w-5 md:h-5 accent-brand-blue"
                    />
                    <span className="text-xs md:text-sm font-body text-brand-gray-dark group-hover:text-brand-blue transition-colors">Yes</span>
                  </label>
                  <label className="flex items-center gap-2 md:gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="ownedBusiness"
                      value="no"
                      checked={formData.ownedBusiness === 'no'}
                      onChange={handleChange}
                      className="w-4 h-4 md:w-5 md:h-5 accent-brand-blue"
                    />
                    <span className="text-xs md:text-sm font-body text-brand-gray-dark group-hover:text-brand-blue transition-colors">No</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="font-heading text-xs md:text-sm font-semibold text-brand-black mb-3 md:mb-4 block">
                  Have you been a franchise partner before? <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-6 md:gap-8">
                  <label className="flex items-center gap-2 md:gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="franchisePartner"
                      value="yes"
                      checked={formData.franchisePartner === 'yes'}
                      onChange={handleChange}
                      className="w-4 h-4 md:w-5 md:h-5 accent-brand-blue"
                    />
                    <span className="text-xs md:text-sm font-body text-brand-gray-dark group-hover:text-brand-blue transition-colors">Yes</span>
                  </label>
                  <label className="flex items-center gap-2 md:gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="franchisePartner"
                      value="no"
                      checked={formData.franchisePartner === 'no'}
                      onChange={handleChange}
                      className="w-4 h-4 md:w-5 md:h-5 accent-brand-blue"
                    />
                    <span className="text-xs md:text-sm font-body text-brand-gray-dark group-hover:text-brand-blue transition-colors">No</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="font-heading text-xs md:text-sm font-semibold text-brand-black mb-3 md:mb-4 block">
                  Do you own commercial property? <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-6 md:gap-8">
                  <label className="flex items-center gap-2 md:gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="commercialProperty"
                      value="yes"
                      checked={formData.commercialProperty === 'yes'}
                      onChange={handleChange}
                      className="w-4 h-4 md:w-5 md:h-5 accent-brand-blue"
                    />
                    <span className="text-xs md:text-sm font-body text-brand-gray-dark group-hover:text-brand-blue transition-colors">Yes</span>
                  </label>
                  <label className="flex items-center gap-2 md:gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="commercialProperty"
                      value="no"
                      checked={formData.commercialProperty === 'no'}
                      onChange={handleChange}
                      className="w-4 h-4 md:w-5 md:h-5 accent-brand-blue"
                    />
                    <span className="text-xs md:text-sm font-body text-brand-gray-dark group-hover:text-brand-blue transition-colors">No</span>
                  </label>
                </div>
              </div>
            </motion.div>

            {/* Tell me about yourself */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 }}
            >
              <label className="font-heading text-xs md:text-sm font-semibold text-brand-black mb-2 md:mb-3 block">
                Tell us about yourself <span className="text-red-500">*</span>
              </label>
              <textarea
                name="aboutYou"
                value={formData.aboutYou}
                onChange={handleChange}
                required
                placeholder="Share your background, vision, and why you want to be part of the OG family..."
                rows={4}
                className="w-full border-2 border-brand-gray px-3 py-2.5 md:px-4 md:py-3 text-xs md:text-sm font-body focus:outline-none focus:border-brand-blue focus:bg-brand-blue/5 transition-all duration-300 rounded-lg resize-none min-h-[120px] md:min-h-[160px]"
              />
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              whileHover={{ y: -2 }}
              className="w-full btn-primary flex items-center justify-center gap-2 text-sm md:text-base py-3 md:py-4 rounded-lg font-heading font-semibold tracking-wide uppercase"
            >
              Submit Application <ArrowRight className="w-4 h-4 md:w-[18px] md:h-[18px]" />
            </motion.button>
          </div>
        </motion.form>
      </section>
    </div>
  );
}
