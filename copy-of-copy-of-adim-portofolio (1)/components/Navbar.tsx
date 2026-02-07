
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Check initial preference
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    }
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDark;
    setIsDark(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-white/90 dark:bg-slate-900/90 shadow-md py-3 backdrop-blur-md' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Adim <span className="text-[#2980b9]">Portofolio</span>
        </div>
        
        <div className="flex items-center space-x-4 md:space-x-8">
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 font-semibold text-slate-600 dark:text-slate-300">
            <a href="#hero-section" onClick={(e) => handleScrollTo(e, 'hero-section')} className="hover:text-[#2980b9] transition-colors">Beranda</a>
            <a href="#my-projects" onClick={(e) => handleScrollTo(e, 'my-projects')} className="hover:text-[#2980b9] transition-colors">Project</a>
            <a href="#contact-section" onClick={(e) => handleScrollTo(e, 'contact-section')} className="hover:text-[#2980b9] transition-colors">Contact</a>
          </div>

          <button 
            onClick={toggleDarkMode}
            className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-yellow-400 hover:scale-110 transition-all border border-slate-200 dark:border-slate-700"
            aria-label="Toggle Dark Mode"
          >
            {isDark ? <i className="fa-solid fa-sun text-lg"></i> : <i className="fa-solid fa-moon text-lg"></i>}
          </button>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-slate-800 dark:text-white text-xl p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu Content */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-64 border-t border-slate-100 dark:border-slate-800 mt-3' : 'max-h-0'}`}>
        <div className="flex flex-col p-6 space-y-4 font-bold text-slate-700 dark:text-slate-200">
          <a href="#hero-section" onClick={(e) => handleScrollTo(e, 'hero-section')} className="hover:text-[#2980b9] transition-colors">Beranda</a>
          <a href="#my-projects" onClick={(e) => handleScrollTo(e, 'my-projects')} className="hover:text-[#2980b9] transition-colors">Project</a>
          <a href="#contact-section" onClick={(e) => handleScrollTo(e, 'contact-section')} className="hover:text-[#2980b9] transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
