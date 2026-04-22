import React from 'react';
import { Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Navbar = ({ isScrolled, setMobileMenu, scrollTo }) => {
  return (
    <nav className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-300 flex items-center ${
      isScrolled ? 'h-[75px] glass shadow-sm' : 'h-[90px] bg-white'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center w-full">
        <Link to="/" className="cursor-pointer" onClick={() => scrollTo && scrollTo('hero')}>
          <img 
            src={logo} 
            alt="GREEN RAY ENERGY" 
            className={`transition-all duration-300 ${isScrolled ? 'h-10' : 'h-12'}`} 
          />
        </Link>
        
        <div className="hidden lg:flex items-center gap-8">
          {['Home', 'About', 'Services', 'Process', 'Calculator', 'FAQ'].map((link) => (
            <span 
              key={link}
              onClick={() => scrollTo && scrollTo(link === 'Home' ? 'hero' : link === 'Calculator' ? 'calc' : link.toLowerCase())}
              className="font-semibold cursor-pointer text-secondary text-[0.95rem] hover:text-primary transition-colors"
            >
              {link}
            </span>
          ))}
          <button 
            className="btn btn-primary px-5 py-2.5 text-[0.9rem]" 
            onClick={() => scrollTo && scrollTo('contact')}
          >
            Free Quote
          </button>
        </div>

        <button 
          className="lg:hidden flex items-center justify-center w-11 h-11 bg-slate-100 rounded-xl text-secondary" 
          onClick={() => setMobileMenu(true)}
        >
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
