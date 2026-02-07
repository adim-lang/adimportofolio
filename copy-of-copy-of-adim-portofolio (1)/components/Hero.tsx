
import React from 'react';

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div className="relative pt-32 pb-24 md:pt-56 md:pb-48 px-6 bg-white dark:bg-slate-900 overflow-hidden transition-colors duration-300">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-50 dark:bg-blue-900/10 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-slate-50 dark:bg-slate-800/20 rounded-full blur-3xl opacity-50"></div>

      <div className="max-w-5xl mx-auto text-center relative z-10 animate-fade-up">
        <h1 className="text-4xl md:text-7xl font-extrabold text-slate-900 dark:text-white mb-10 leading-[1.1] tracking-tight">
          <span className="text-[#2980b9]">Welcome to</span> Adim Portofolio
        </h1>
        
        <p className="text-lg md:text-2xl text-slate-600 dark:text-slate-400 mb-14 max-w-3xl mx-auto leading-relaxed">
          Saya dapat membantu perusahaan mengoptimalkan efisiensi operasional dengan mengintegrasikan AI ke dalam alur kerja. Spesialis dalam membangun sistem otomatisasi menggunakan <span className="text-[#2980b9] font-bold">n8n</span> untuk memangkas proses manual dan meningkatkan produktivitas dan efisiensi bekerja.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <a 
            href="#my-projects" 
            onClick={(e) => scrollToSection(e, 'my-projects')}
            className="group relative px-10 py-5 bg-[#2980b9] text-white font-bold rounded-2xl shadow-xl shadow-blue-200 dark:shadow-none hover:bg-[#2471a3] hover:scale-105 transition-all duration-300 flex items-center cursor-pointer"
          >
            <span>Lihat Project Saya</span>
            <i className="fa-solid fa-arrow-right ml-3 transition-transform group-hover:translate-x-1"></i>
          </a>
          <a 
            href="#contact-section" 
            onClick={(e) => scrollToSection(e, 'contact-section')}
            className="px-10 py-5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold rounded-2xl border-2 border-slate-100 dark:border-slate-700 hover:border-[#2980b9] dark:hover:border-[#2980b9] transition-all duration-300 shadow-sm cursor-pointer"
          >
            Hubungi Saya
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
