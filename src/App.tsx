/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, memo } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Star,
  CheckCircle2,
  Scissors,
  Leaf,
  Trash2,
  Menu,
  X,
  Instagram,
  Facebook,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Interfaces ---

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Testimonial {
  name: string;
  text: string;
  rating: number;
}

// --- Constant Data ---

const COLORS = {
  primary: '#1B4332',
  secondary: '#D8F3DC',
  accent: '#74C69D',
  background: '#F8F9FA',
  text: '#081C15',
} as const;

const SERVICES: Service[] = [
  {
    title: "Professional Mowing",
    description: "Precision cutting with professional-grade equipment, including cleanup and blowing of all hard surfaces.",
    icon: <Scissors className="w-6 h-6" />,
  },
  {
    title: "Edging & Trimming",
    description: "Crisp, clean lines along sidewalks, driveways, and mulch beds for that professional curb appeal.",
    icon: <CheckCircle2 className="w-6 h-6" />,
  },
  {
    title: "Garden Bed Cleanup",
    description: "Complete removal of weeds and dead overgrowth. We specialize in restoring overgrown mulch and garden beds.",
    icon: <Leaf className="w-6 h-6" />,
  },
  {
    title: "Seasonal Maintenance",
    description: "Spring and Fall cleanups to keep your property looking its best year-round.",
    icon: <Trash2 className="w-6 h-6" />,
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Mikah",
    text: "They did an amazing job cleaning up our overgrown mulch and garden beds! They went above and beyond to remove all the weeds and dead overgrowth.",
    rating: 5,
  },
  {
    name: "Terri Bock",
    text: "Edging, cleanup after mowing, and keeping grass out of my mulch & rock beds showed how they are professional, considerate, and go above & beyond.",
    rating: 5,
  },
  {
    name: "Stephanie Judy",
    text: "A & Z Lawn care is the most professional service that anyone can ask for!! He has been very responsive, friendly and hardworking.",
    rating: 5,
  }
];

// --- Sub-components (Memoized for Performance) ---

const Navbar: React.FC = memo(() => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-[#1B4332] p-2 rounded-lg">
              <Leaf className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight uppercase">A&Z <span className="text-[#1B4332]">Lawn Care</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium hover:text-[#1B4332] transition-colors">Services</a>
            <a href="#testimonials" className="text-sm font-medium hover:text-[#1B4332] transition-colors">Reviews</a>
            <a href="#contact" className="text-sm font-medium hover:text-[#1B4332] transition-colors">Contact</a>
            <a
              href="tel:2602036998"
              className="bg-[#1B4332] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#2D6A4F] transition-all shadow-md flex items-center gap-2"
            >
              <Phone size={16} /> (260) 203-6998
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle Menu">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-2xl font-bold">
              <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
              <a href="#testimonials" onClick={() => setIsMenuOpen(false)}>Reviews</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
              <a href="tel:2602036998" className="text-[#1B4332] flex items-center gap-2">
                <Phone /> Call Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

const HeroSection: React.FC = memo(() => (
  <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img
        src="https://images.unsplash.com/photo-1558905619-17153c2462b7?auto=format&fit=crop&q=80&w=2000"
        alt="Perfectly manicured lawn"
        className="w-full h-full object-cover brightness-[0.85]"
        referrerPolicy="no-referrer"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl text-white"
      >
        <div className="flex items-center gap-2 mb-6">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
          </div>
          <span className="text-sm font-semibold tracking-wider uppercase opacity-90">5.0 Rated Service in Fort Wayne</span>
        </div>
        <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold leading-[0.9] mb-8 tracking-tighter">
          BEYOND THE <br className="hidden sm:block" /> <span className="text-[#74C69D]">STANDARD CUT.</span>
        </h1>
        <p className="text-xl opacity-90 mb-10 max-w-lg leading-relaxed">
          Professional lawn care and garden bed restoration. We go above and beyond to make sure the job is done right the first time.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="bg-white text-[#1B4332] px-6 py-3 sm:px-8 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-[#D8F3DC] transition-all flex items-center justify-center gap-2 group"
          >
            Get a Free Quote <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="tel:2602036998"
            className="border-2 border-white/30 backdrop-blur-sm text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2"
          >
            <Phone size={20} /> (260) 203-6998
          </a>
        </div>
      </motion.div>
    </div>

    {/* Floating Info Card */}
    <div className="absolute bottom-10 right-10 hidden lg:block">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl text-white w-80"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-[#74C69D] p-2 rounded-lg">
            <Clock size={20} className="text-[#081C15]" />
          </div>
          <div>
            <p className="text-xs uppercase font-bold tracking-widest opacity-60">Hours</p>
            <p className="font-semibold">Mon - Fri: 8AM - 5PM</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-[#74C69D] p-2 rounded-lg">
            <MapPin size={20} className="text-[#081C15]" />
          </div>
          <div>
            <p className="text-xs uppercase font-bold tracking-widest opacity-60">Location</p>
            <p className="font-semibold">Fort Wayne, IN</p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
));

const ServicesSection: React.FC = memo(() => (
  <section id="services" className="py-20 md:py-32 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 gap-8">
        <div className="max-w-2xl">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-[#1B4332] mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-6xl font-bold tracking-tighter leading-none">
            PROFESSIONAL CARE <br /> FOR EVERY INCH.
          </h3>
        </div>
        <p className="text-lg text-gray-600 max-w-md italic">
          "I like to do my job a 100%. I make sure my customers are happy when the job is done." — Angel, Owner
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES.map((service, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -10 }}
            className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
          >
            <div className="bg-[#D8F3DC] w-14 h-14 rounded-2xl flex items-center justify-center text-[#1B4332] mb-8 group-hover:bg-[#1B4332] group-hover:text-white transition-colors">
              {service.icon}
            </div>
            <h4 className="text-xl font-bold mb-4">{service.title}</h4>
            <p className="text-gray-600 leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
));

const FeatureSection: React.FC = memo(() => (
  <section className="bg-[#1B4332] py-20 md:py-32 px-6 text-white overflow-hidden relative">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
      <div className="relative">
        <div className="aspect-[4/5] rounded-[2rem] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1592150621344-828ec189f7a5?auto=format&fit=crop&q=80&w=1000"
            alt="Garden bed cleanup"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        </div>
        <div className="absolute -bottom-10 -right-10 bg-[#74C69D] p-12 rounded-3xl hidden md:block">
          <p className="text-4xl font-bold text-[#081C15]">100%</p>
          <p className="text-sm font-bold text-[#081C15] uppercase tracking-widest">Satisfaction</p>
        </div>
      </div>
      <div>
        <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-[#74C69D] mb-6">Specialty Service</h2>
        <h3 className="text-4xl md:text-7xl font-bold tracking-tighter leading-none mb-8">
          GARDEN BED <br /> RESTORATION.
        </h3>
        <p className="text-xl opacity-80 mb-10 leading-relaxed">
          Don't let weeds take over your mulch and rock beds. We specialize in deep cleaning, removing overgrowth, and restoring the sharp lines that make your landscaping pop.
        </p>
        <ul className="space-y-4 mb-12">
          {['Complete Weed Removal', 'Dead Overgrowth Clearing', 'Precision Edging', 'Mulch Refreshing'].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-lg font-medium">
              <div className="w-6 h-6 rounded-full bg-[#74C69D] flex items-center justify-center">
                <CheckCircle2 size={14} className="text-[#081C15]" />
              </div>
              {item}
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 text-[#74C69D] font-bold text-xl hover:gap-4 transition-all"
        >
          Book a restoration <ArrowRight />
        </a>
      </div>
    </div>
  </section>
));

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = memo(({ testimonial }) => (
  <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 italic">
    <div className="flex text-yellow-400 mb-6">
      {[...Array(testimonial.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
    </div>
    <p className="text-lg text-gray-700 mb-8 leading-relaxed">"{testimonial.text}"</p>
    <div className="flex items-center gap-4 not-italic">
      <div className="w-12 h-12 bg-[#1B4332] rounded-full flex items-center justify-center text-white font-bold">
        {testimonial.name[0]}
      </div>
      <div>
        <p className="font-bold">{testimonial.name}</p>
        <p className="text-xs uppercase tracking-widest font-bold text-gray-400">Verified Client</p>
      </div>
    </div>
  </div>
));

const TestimonialsSection: React.FC = memo(() => (
  <section id="testimonials" className="py-20 md:py-32 px-6 bg-[#D8F3DC]/30">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16 md:mb-20">
        <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-[#1B4332] mb-4">Client Feedback</h2>
        <h3 className="text-4xl md:text-5xl font-bold tracking-tighter">WHAT OUR NEIGHBORS SAY.</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((t, i) => (
          <TestimonialCard key={i} testimonial={t} />
        ))}
      </div>

      <div className="mt-20 text-center">
        <div className="inline-flex items-center gap-2 bg-white px-8 py-4 rounded-full shadow-sm border border-gray-100">
          <span className="font-bold text-2xl">5.0</span>
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
          </div>
          <span className="text-gray-500 font-medium ml-2">Based on Google Reviews</span>
        </div>
      </div>
    </div>
  </section>
));

const ContactSection: React.FC = memo(() => (
  <section id="contact" className="py-20 md:py-32 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-3xl md:rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-gray-100">
        <div className="lg:w-1/2 p-8 md:p-20 bg-[#F8F9FA]">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-[#1B4332] mb-6">Get Started</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tighter leading-none mb-10">
            READY FOR A <br /> BETTER LAWN?
          </h3>

          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="bg-[#1B4332] p-4 rounded-2xl text-white">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-xs uppercase font-bold tracking-widest text-gray-400 mb-1">Call or Text</p>
                <a href="tel:2602036998" className="text-2xl font-bold hover:text-[#1B4332] transition-colors">(260) 203-6998</a>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="bg-[#1B4332] p-4 rounded-2xl text-white">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-xs uppercase font-bold tracking-widest text-gray-400 mb-1">Service Area</p>
                <p className="text-2xl font-bold">Fort Wayne, Indiana</p>
                <p className="text-gray-500">2437 Hanna St, 46803</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="bg-[#1B4332] p-4 rounded-2xl text-white">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-xs uppercase font-bold tracking-widest text-gray-400 mb-1">Business Hours</p>
                <p className="text-2xl font-bold">Mon - Fri: 8AM - 5PM</p>
                <p className="text-gray-500">Available for weekend appointments</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 p-8 md:p-20">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                <input type="text" className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-[#1B4332] transition-all" placeholder="John Smith" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Phone Number</label>
                <input type="tel" className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-[#1B4332] transition-all" placeholder="(260) 000-0000" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Service Needed</label>
              <select className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-[#1B4332] transition-all appearance-none">
                <option>Weekly Mowing</option>
                <option>Garden Bed Cleanup</option>
                <option>Edging & Trimming</option>
                <option>Full Yard Restoration</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Message / Details</label>
              <textarea rows={4} className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-[#1B4332] transition-all" placeholder="Tell us about your yard..."></textarea>
            </div>
            <button type="submit" className="w-full bg-[#1B4332] text-white py-5 rounded-xl font-bold text-lg hover:bg-[#2D6A4F] transition-all shadow-lg shadow-[#1B4332]/20">
              Send Quote Request
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
));

const Footer: React.FC = memo(() => (
  <footer className="bg-[#081C15] text-white py-16 md:py-20 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16 md:mb-20">
        <div className="max-w-sm">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-[#74C69D] p-2 rounded-lg">
              <Leaf className="text-[#081C15] w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight uppercase">A&Z <span className="text-[#74C69D]">Lawn Care</span></span>
          </div>
          <p className="text-gray-400 leading-relaxed mb-8">
            Professional lawn care service based in Fort Wayne, IN. Dedicated to perfection and customer satisfaction since day one.
          </p>
          <div className="flex gap-4">
            <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-[#74C69D] hover:text-[#081C15] transition-all" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-[#74C69D] hover:text-[#081C15] transition-all" aria-label="Instagram"><Instagram size={20} /></a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-20">
          <div>
            <h5 className="font-bold mb-6 text-[#74C69D] uppercase tracking-widest text-xs">Quick Links</h5>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Reviews</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 text-[#74C69D] uppercase tracking-widest text-xs">Services</h5>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li>Mowing</li>
              <li>Edging</li>
              <li>Mulching</li>
              <li>Cleanup</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500 font-medium">
        <p>© 2026 A&Z Lawn Care Service LLC. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
));

// --- Main App Component ---

export default function App(): React.JSX.Element {
  return (
    <div className="min-h-screen font-sans text-[#081C15] bg-[#F8F9FA]">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <FeatureSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
