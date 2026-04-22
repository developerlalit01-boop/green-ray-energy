import React, { useState, useEffect } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Components
import Preloader from '../components/Preloader';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Partners from '../components/Partners';
import About from '../components/About';
import Process from '../components/Process';
import Packages from '../components/Packages';
import Monitoring from '../components/Monitoring';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import Calculator from '../components/Calculator';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

// Assets
import logo from '../assets/logo.png';

const Home = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [bill, setBill] = useState('');
  const [savings, setSavings] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth'
      });
      setMobileMenu(false);
    }
  };

  useEffect(() => {
    const b = parseFloat(bill);
    if (b > 0) {
      setSavings({
        yearly: b * 0.85 * 12,
        lifetime: b * 0.85 * 12 * 25
      });
    } else {
      setSavings(null);
    }
  }, [bill]);

  return (
    <div className="antialiased text-slate-700 bg-white min-h-screen selection:bg-primary/20">
      <Preloader />
      
      <Navbar isScrolled={isScrolled} setMobileMenu={setMobileMenu} scrollTo={scrollTo} />

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-[2000] p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <img src={logo} alt="Logo" className="h-10" />
              <button 
                onClick={() => setMobileMenu(false)}
                className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-secondary"
              >
                <X size={30} />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {['Home', 'About', 'Services', 'Packages', 'Process', 'Calculator', 'FAQ', 'Contact'].map((item) => (
                <span 
                  key={item}
                  onClick={() => scrollTo(item === 'Home' ? 'hero' : item === 'Calculator' ? 'calc' : item.toLowerCase())}
                  className="text-3xl font-extrabold text-secondary border-b border-slate-100 pb-4"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Hero scrollTo={scrollTo} />
      <Stats />
      <Partners />
      <About />
      <Packages scrollTo={scrollTo} />
      <Process />
      <Monitoring />
      <Services scrollTo={scrollTo} />
      <Gallery scrollTo={scrollTo} />
      <Testimonials />
      <Calculator bill={bill} setBill={setBill} savings={savings} />
      <FAQ />
      <Contact />
      <Footer scrollTo={scrollTo} />

      {/* WhatsApp Float */}
      <a 
        href="https://wa.me/9118001234567" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-8 right-8 bg-[#25d366] w-16 h-16 rounded-full flex items-center justify-center shadow-2xl z-[1000] hover:scale-110 hover:rotate-6 transition-all duration-300 group"
      >
        <MessageSquare size={30} fill="white" className="text-white" />
        <span className="absolute right-20 bg-white text-slate-800 px-4 py-2 rounded-xl shadow-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat with Experts
        </span>
      </a>
    </div>
  );
};

export default Home;
