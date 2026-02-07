
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-6">
      <div className="text-center mb-16">
        <div className="inline-block p-4 bg-blue-50 dark:bg-blue-900/20 rounded-3xl mb-6">
          <i className="fa-solid fa-rocket text-[#2980b9] text-3xl"></i>
        </div>
        <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-8 leading-relaxed max-w-4xl mx-auto">
          Saya dapat membantu perusahaan mengotomatisasi pekerjaan repetitif dengan memetakan alur kerja yang ada untuk meningkatkan produktivitas serta efisiensi biaya. Mari diskusikan bagaimana keahlian saya dapat memberikan kontribusi nyata bagi tim Anda.
        </h2>
      </div>

      <div className="flex flex-col items-center space-y-10">
        {/* WhatsApp Button */}
        <a 
          href="https://wa.me/62895429955090" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center justify-center px-12 py-5 bg-green-500 text-white font-extrabold rounded-2xl shadow-xl shadow-green-100 dark:shadow-none hover:bg-green-600 hover:scale-105 transition-all duration-300 w-full sm:w-auto"
        >
          <i className="fa-brands fa-whatsapp text-2xl mr-4"></i> Hubungi via WhatsApp
        </a>

        {/* Email Text Display */}
        <div className="text-center animate-fade-up">
          <p className="text-slate-400 dark:text-slate-500 font-bold mb-3 uppercase tracking-widest text-xs">Atau hubungi saya melalui email</p>
          <a 
            href="mailto:adimkurnia122@gmail.com" 
            className="text-xl md:text-3xl font-bold text-slate-900 dark:text-white hover:text-[#2980b9] dark:hover:text-[#2980b9] transition-colors flex items-center justify-center group"
          >
            <i className="fa-solid fa-envelope mr-3 text-[#2980b9] opacity-70 group-hover:opacity-100 transition-opacity"></i>
            adimkurnia122@gmail.com
          </a>
          <div className="h-1 w-20 bg-[#2980b9] mx-auto mt-4 rounded-full opacity-30"></div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
