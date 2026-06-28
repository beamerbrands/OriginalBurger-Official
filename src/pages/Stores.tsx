import { motion } from 'framer-motion';
import { MapPin, Clock, ExternalLink, Navigation, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { fadeInUp, Marquee } from '../components/Animations';
import StoreMap from '../components/StoreMap';
import CheckerboardStrip from '../components/CheckerboardStrip';
import kormnglaImg from '../images/stores/obc-kormngla.webp';
import jpnagarImg from '../images/stores/obc-jpnagar.webp';
import kalyanngarImg from '../images/stores/obc-kalyannagar.webp';
import prestigeTowerImg from '../images/stores/obc-prestige-tower.webp';
import whitefieldImg from '../images/stores/obc-whitefield.webp';
import siddapuraImg from '../images/stores/obc-marayarode-siddapura.webp';
import besantNagarImg from '../images/stores/obc-besant-nagar.jpg';
import filmNagarImg from '../images/stores/obc-film-nagar.jpg';

interface Store {
  id: string;
  city: string;
  status: 'open' | 'coming-soon';
  address: string;
  timings: string;
  phone: string;
  mapUrl: string;
  swiggyUrl: string;
  zomatoUrl: string;
  image: string;
  latitude: number;
  longitude: number;
}

const stores: Store[] = [
  {
    id: 'bangalore-1',
    city: 'Bangalore',
    status: 'open',
    address: 'Ground Floor, opposite to Sri Krishna Temple, KHB Colony, 5th Block, Koramangala, Bengaluru, Karnataka 560095',
    timings: '11:00 AM - 11:00 PM',
    phone: '+91 98765 43210',
    mapUrl: 'https://maps.google.com/?q=Koramangala+Bangalore',
    swiggyUrl: 'https://swiggy.com',
    zomatoUrl: 'https://zomato.com',
    image: kormnglaImg,
    latitude: 12.933848494702238,
    longitude: 77.6186768134931,
  },
  {
    id: 'bangalore-2',
    city: 'Bangalore',
    status: 'open',
    address: 'No. 293, Ground Floor, 15th Cross, Sarakki, 5th Phase, JP Nagar, BTM Layout, Bengaluru, Karnataka 560078',
    timings: '11:00 AM - 11:00 PM',
    phone: '+91 98765 43211',
    mapUrl: 'https://maps.google.com/?q=JP+Nagar+Bangalore',
    swiggyUrl: 'https://swiggy.com',
    zomatoUrl: 'https://zomato.com',
    image: jpnagarImg,
    latitude: 12.906377842503527,
    longitude: 77.59092592698616,
  },
  {
    id: 'bangalore-3',
    city: 'Bangalore',
    status: 'open',
    address: 'No. 2116 (BBMP #12), 4th Cross, CMR Road, HRBR Layout 2nd Block Kalyan Nagar, Bengaluru, Karnataka 560043',
    timings: '11:00 AM - 11:00 PM',
    phone: '+91 98765 43213',
    mapUrl: 'https://maps.google.com/?q=Kalyan+Nagar+Bangalore',
    swiggyUrl: 'https://swiggy.com',
    zomatoUrl: 'https://zomato.com',
    image: kalyanngarImg,
    latitude: 13.021910944041794,
    longitude: 77.63995941349309,
  },
  {
    id: 'bangalore-4',
    city: 'Bangalore',
    status: 'open',
    address: 'Unit No. 02. 45/1, Palace Road, High Grounds, Shivajinagara, Sampangirama Nagar, Bengaluru, Karnataka 560001',
    timings: '11:00 AM - 11:00 PM',
    phone: '+91 98765 43214',
    mapUrl: 'https://maps.google.com/?q=Shivaji+Nagar+Bangalore',
    swiggyUrl: 'https://swiggy.com',
    zomatoUrl: 'https://zomato.com',
    image: prestigeTowerImg,
    latitude: 12.986031134024275,
    longitude: 77.58783549815053,
  },
  {
    id: 'bangalore-5',
    city: 'Bangalore',
    status: 'open',
    address: 'Sai Lakshmi Industries Private Limited, Kannamangala, Whitefield - Hoskote Rd, Krishnarajapuram, Bengaluru, Karnataka 560115',
    timings: '11:00 AM - 11:00 PM',
    phone: '+91 98765 43215',
    mapUrl: 'https://maps.google.com/?q=Whitefield+Bangalore',
    swiggyUrl: 'https://swiggy.com',
    zomatoUrl: 'https://zomato.com',
    image: whitefieldImg,
    latitude: 13.025206157606565,
    longitude: 77.76204221349309,
  },

  {
    id: 'bangalore-7',
    city: 'Bangalore',
    status: 'open',
    address: 'Miraya Rose, 66/1, Hobli, Palm Meadows, Siddapura, Whitefield, Varthur, Bengaluru, Karnataka 560066',
    timings: '11:00 AM - 11:00 PM',
    phone: '+91 98765 43217',
    mapUrl: 'https://maps.google.com/?q=Miraya+Rose+Bangalore',
    swiggyUrl: 'https://swiggy.com',
    zomatoUrl: 'https://zomato.com',
    image: siddapuraImg,
    latitude: 12.957116167950948,
    longitude: 77.7321532,
  },
  {
    id: 'chennai-1',
    city: 'Chennai',
    status: 'open',
    address: 'Original Burger Co. : Besant Nagar, Ground floor, 2, 33, 27th Cross St, Urur Village, Besant Nagar, Chennai, Tamil Nadu 600090',
    timings: '11:00 AM - 11:00 PM',
    phone: '',
    mapUrl: 'https://maps.google.com/?q=13.000312123102866,80.27073184232846',
    swiggyUrl: '',
    zomatoUrl: '',
    image: besantNagarImg,
    latitude: 13.000312123102866,
    longitude: 80.27073184232846,
  },
  {
    id: 'hyderabad-1',
    city: 'Hyderabad',
    status: 'open',
    address: 'Original Burger Co. : Film Nagar (Hyderabad), Ground floor, Road No. 82, next to California Burrito, Ambedkar Nagar, Hills, Film Nagar, Hyderabad, Telangana 500096',
    timings: '11:00 AM - 11:00 PM',
    phone: '',
    mapUrl: 'https://maps.google.com/?q=17.41340191715519,78.40398844232845',
    swiggyUrl: '',
    zomatoUrl: '',
    image: filmNagarImg,
    latitude: 17.41340191715519,
    longitude: 78.40398844232845,
  },
  {
    id: 'mumbai-1',
    city: 'Mumbai',
    status: 'coming-soon',
    address: 'Mumbai',
    timings: 'Opening Soon',
    phone: '',
    mapUrl: '',
    swiggyUrl: '',
    zomatoUrl: '',
    image: 'https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=800',
    latitude: 19.0760,
    longitude: 72.8777,
  },
];

export default function Stores() {
  const [selectedCity, setSelectedCity] = useState<string>('Bangalore');
  const cities = [...new Set(stores.map((s) => s.city))];
  const openStores = stores.filter((s) => s.status === 'open');
  const comingSoonStores = stores.filter((s) => s.status === 'coming-soon');
  const filteredStores = stores.filter((s) => s.city === selectedCity);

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
            Find Us
          </h1>
          <p className="text-lg text-white/50 max-w-md">
            Find the nearest Original Burger Co. and get your smash fix.
          </p>
        </motion.div>
      </section>

      {/* Signature Checkerboard Pattern */}
      <CheckerboardStrip />

      {/* Map Section */}
      <section className="bg-brand-gray">
        <div className="section-padding py-6">
          <div className="flex flex-wrap gap-2">
            {cities.map((city) => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`font-heading text-xs font-semibold uppercase tracking-[0.1em] px-5 py-2.5 transition-all duration-300 ${
                  selectedCity === city
                    ? 'bg-brand-blue text-white'
                    : 'bg-white text-brand-black hover:bg-brand-blue hover:text-white'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>
        <div className="w-full h-96 bg-brand-gray relative overflow-hidden rounded-lg">
          {filteredStores.filter((s) => s.status === 'open').length > 0 ? (
            <StoreMap stores={filteredStores} city={selectedCity} />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-brand-gray/80 backdrop-blur-sm">
              <div className="text-center">
                <MapPin size={40} className="text-brand-blue mx-auto mb-4" />
                <p className="font-heading font-bold text-lg text-brand-black">Coming Soon to {selectedCity}</p>
                <p className="text-sm text-brand-gray-dark mt-1">Stay tuned for opening announcements</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-brand-blue py-4 overflow-hidden">
        <Marquee>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="font-heading font-black text-base text-white whitespace-nowrap mx-6">
              BANGALORE <span className="text-white/50">*</span> CHENNAI <span className="text-white/50">*</span> HYDERABAD <span className="text-white/50">*</span> COMING TO YOUR CITY <span className="text-white/50">*</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* Open Stores */}
      <section className="section-padding py-20 bg-white">
        <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue mb-3 block">
            {selectedCity} Locations
          </span>
          <h2 className="heading-md text-brand-black mb-12">Visit Our {selectedCity} Stores.</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.filter((s) => s.status === 'open').map((store, i) => (
            <motion.div
              key={store.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white border border-black/5 hover:border-brand-blue/20 transition-all duration-500 overflow-hidden"
            >
              <div className="aspect-video bg-brand-gray overflow-hidden">
                <img
                  src={store.image}
                  alt={`OBC ${store.city}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-green-100 text-green-700 font-heading text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider">
                    Open Now
                  </span>
                  <span className="font-heading text-xs font-semibold text-brand-blue uppercase tracking-wider">
                    {store.city}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-lg text-brand-black mb-4">
                  Original Burger Co.
                </h3>
                <div className="space-y-2.5 mb-6">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={14} className="text-brand-blue mt-0.5 shrink-0" />
                    <p className="text-sm text-brand-gray-dark">{store.address}</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock size={14} className="text-brand-blue shrink-0" />
                    <p className="text-sm text-brand-gray-dark">{store.timings}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={store.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-brand-blue text-white px-4 py-2 font-heading text-[10px] font-bold uppercase tracking-wider hover:bg-brand-blue-dark transition-colors"
                  >
                    <Navigation size={12} /> Directions
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Coming Soon */}
      {comingSoonStores.length > 0 && (
        <section className="section-padding py-20 bg-brand-gray">
          <motion.div {...fadeInUp} viewport={{ once: true, margin: '-100px' }}>
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue mb-3 block">
              Coming Soon
            </span>
            <h2 className="heading-md text-brand-black mb-12">Next Up.</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {comingSoonStores.map((store, i) => (
              <motion.div
                key={store.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white border border-dashed border-brand-blue/30 p-8 text-center relative overflow-hidden"
              >
                <div className="absolute top-4 right-4">
                  <span className="bg-brand-blue text-white font-heading text-[10px] font-bold px-3 py-1 uppercase tracking-wider">
                    Coming Soon
                  </span>
                </div>
                <MapPin size={32} className="text-brand-blue mx-auto mb-4" />
                <h3 className="font-heading font-bold text-2xl text-brand-black mb-2">{store.city}</h3>
                <p className="text-sm text-brand-gray-dark mb-6">{store.address}</p>
                <Link to="/og-partners" className="btn-outline text-xs inline-flex items-center gap-1.5">
                  Bring OBC Here <ExternalLink size={12} />
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-brand-blue section-padding py-20">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div {...fadeInUp} viewport={{ once: true }}>
            <h2 className="heading-md text-white mb-4">Want Original Burger Co. in Your City?</h2>
            <p className="text-white/50 mb-8">Become an OG Partner and bring Original Burger Co. to your city.</p>
            <Link to="/og-partners" className="btn-white inline-flex items-center gap-2">
              Learn More <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
