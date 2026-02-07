
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-16 bg-typing-gray dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="flex justify-center space-x-8 mb-8 text-slate-400 dark:text-slate-600">
           <i className="fa-solid fa-robot text-2xl hover:text-[#2980b9] transition-colors cursor-help"></i>
           <i className="fa-solid fa-brain text-2xl hover:text-[#2980b9] transition-colors cursor-help"></i>
           <i className="fa-solid fa-code text-2xl hover:text-[#2980b9] transition-colors cursor-help"></i>
        </div>
        <p className="text-slate-400 dark:text-slate-500 text-sm font-bold tracking-wide">
          designed and built by <span className="text-slate-600 dark:text-slate-300 font-black">Adim Portofolio</span> &copy; 2026
        </p>
      </div>
    </footer>
  );
};

export default Footer;
