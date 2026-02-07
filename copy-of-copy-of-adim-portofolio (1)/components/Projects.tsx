import React, { useState } from 'react';

const TechLogo: React.FC<{ src: string; alt: string }> = ({ src, alt }) => (
  <div className="h-8 w-8 bg-white dark:bg-slate-100 rounded-lg p-1.5 shadow-sm border border-slate-200 dark:border-slate-700 mr-2 mb-2 flex items-center justify-center hover:scale-110 transition-transform">
    <img src={src} alt={alt} title={alt} className="max-h-full max-w-full object-contain" />
  </div>
);

// Fungsi sederhana untuk mengambil ID Video saja
const getYouTubeID = (url: string) => {
  if (!url) return '';
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : url;
};

const ProjectModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl w-full max-w-3xl overflow-hidden animate-fade-up border border-slate-100 dark:border-slate-800 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 md:p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-white dark:bg-slate-900 sticky top-0 z-10">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Detail Sistem Otomasi</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
            <i className="fa-solid fa-circle-xmark text-2xl"></i>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 md:p-10 overflow-y-auto custom-scrollbar">
          
          {/* Section: Cara Penggunaan */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
               <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                 <i className="fa-brands fa-telegram text-[#2980b9] text-xl"></i>
               </div>
               <h4 className="text-xl font-extrabold text-slate-900 dark:text-white uppercase tracking-tight">Cara Penggunaan oleh User (Step-by-Step)</h4>
            </div>
            
            <div className="space-y-6">
              {[
                { title: "Pencatatan Barang", desc: 'User cukup mengirim pesan teks santai ke bot Telegram, misalnya: "barang masuk mineral 50 dengan jumlah 4 truk pada 29 april 2026 diterima oleh pak adim".' },
                { title: "Menerima Konfirmasi", desc: "Bot akan mengirimkan pesan balasan yang menunjukkan bahwa data telah berhasil dicatat dengan detail yang rapi." },
                { title: "Menangani Kesalahan", desc: "Jika user mengirim pesan yang datanya tidak lengkap, bot akan otomatis memberi tahu bagian mana yang salah dan memberikan contoh format yang benar." },
                { title: "Meminta Laporan", desc: 'User dapat mengetik "Berikan saya laporan barang masuk dan keluar bulan Juli".' },
                { title: "Mendapat Analisis & File", desc: "Bot akan mengirimkan ringkasan analisis (total barang, pihak terlibat, potensi anomali) dan melampirkan file CSV yang siap diunduh." }
              ].map((item, index) => (
                <div key={index} className="flex gap-4 group">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 flex items-center justify-center font-bold text-sm border border-slate-200 dark:border-slate-700 group-hover:bg-[#2980b9] group-hover:text-white group-hover:border-[#2980b9] transition-all">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-slate-900 dark:text-slate-100 font-bold mb-1">{item.title}</p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section: Manfaat */}
          <section>
            <div className="flex items-center gap-3 mb-6">
               <div className="p-2 bg-green-50 dark:bg-green-900/30 rounded-lg">
                 <i className="fa-solid fa-award text-green-600 text-xl"></i>
               </div>
               <h4 className="text-xl font-extrabold text-slate-900 dark:text-white uppercase tracking-tight">Manfaat untuk Pekerjaan Admin Warehouse</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: "Efisiensi Waktu", desc: "Tidak perlu lagi membuka Excel secara manual setiap kali ada barang masuk/keluar, cukup lewat chat." },
                { title: "Akurasi Data", desc: "Validasi otomatis meminimalkan risiko data kosong atau salah format yang sering terjadi pada input manual." },
                { title: "Analisis Instan", desc: "Sistem memberikan saran praktis dan deteksi anomali (seperti selisih stok) secara otomatis tanpa menghitung manual." },
                { title: "Aksesibilitas Tinggi", desc: "Admin bisa menginput atau memantau stok dari mana saja hanya menggunakan ponsel melalui Telegram." }
              ].map((item, index) => (
                <div key={index} className="p-5 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-700/50">
                  <div className="flex items-center gap-2 mb-2">
                    <i className="fa-solid fa-check-circle text-green-500"></i>
                    <p className="font-bold text-slate-900 dark:text-white">{item.title}</p>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
        
        {/* Footer Action */}
        <div className="p-6 md:p-8 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <button 
            onClick={onClose}
            className="w-full py-4 bg-[#2980b9] text-white font-bold rounded-2xl hover:bg-[#2471a3] transition-colors shadow-lg shadow-blue-200 dark:shadow-none"
          >
            Selesai Membaca
          </button>
        </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const videoUrl = "https://www.youtube.com/watch?v=DMhQTQidr8Y";
  const videoId = getYouTubeID(videoUrl);

  return (
    <div className="max-w-7xl mx-auto px-6">
      <ProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-4">
        <div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">My Projects</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Beberapa hasil project pribadi otomatisasi AI saya.</p>
        </div>
        <div className="hidden md:block w-32 h-1.5 bg-[#2980b9] rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Main Project Card */}
        <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-xl overflow-hidden hover-lift border border-slate-100 dark:border-slate-700 group flex flex-col">
          <div className="relative aspect-video bg-slate-900">
            {/* Iframe Murni Sesuai Permintaan */}
            <iframe
              width="100%"
              height="315"
              src={`https://www.youtube.com/embed/${videoId}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full rounded-lg"
            ></iframe>
          </div>
          <div className="p-8 md:p-10 flex flex-col flex-grow">
            <div className="flex flex-wrap mb-6">
              <TechLogo src="https://cdn.simpleicons.org/n8n/FF6D5A" alt="n8n" />
              <TechLogo src="https://cdn.simpleicons.org/googlegemini/8E75B2" alt="Google Gemini" />
              <TechLogo src="https://cdn.simpleicons.org/googlesheets/34A853" alt="Google Sheets" />
              <TechLogo src="https://cdn.simpleicons.org/telegram/26A5E4" alt="Telegram" />
            </div>
            
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-5 group-hover:text-[#2980b9] transition-colors">Warehouse Automation System</h3>
            
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8 text-lg flex-grow">
              Sistem ini menggantikan peran admin manual dalam pencatatan stok. Mengurangi risiko salah input hingga 0% dan mempercepat pembuatan laporan bulanan dari hitungan jam menjadi detik.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-slate-50 dark:border-slate-700">
              <a 
                href={videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-6 py-4 bg-red-600 text-white font-bold rounded-2xl flex items-center justify-center hover:bg-red-700 transition-colors shadow-lg shadow-red-100 dark:shadow-none"
              >
                <i className="fa-brands fa-youtube mr-2"></i> tonton video
              </a>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="flex-1 px-6 py-4 bg-slate-900 dark:bg-slate-700 text-white font-bold rounded-2xl flex items-center justify-center hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors shadow-lg shadow-slate-200 dark:shadow-none"
              >
                <i className="fa-solid fa-info-circle mr-2"></i> penjelasan
              </button>
            </div>
          </div>
        </div>

        {/* Card 2 - Upcoming */}
        <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-xl overflow-hidden border border-slate-100 dark:border-slate-700 relative group flex flex-col min-h-[500px]">
          <div className="flex-grow flex flex-col p-10 items-center justify-center text-center opacity-40 group-hover:opacity-100 transition-all duration-700">
             <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-3xl flex items-center justify-center mb-8 rotate-12 group-hover:rotate-0 transition-transform">
                <i className="fa-solid fa-wand-magic-sparkles text-4xl text-[#2980b9]"></i>
             </div>
             <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-2 uppercase">AI CUSTOMER SERVICE AUTOMATION</h3>
             <p className="text-slate-500 dark:text-slate-400 font-bold tracking-widest text-lg">Coming soon...</p>
          </div>
          
          <div className="absolute top-6 right-6">
            <span className="px-4 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-[#2980b9] dark:text-blue-400 text-xs font-black uppercase tracking-widest rounded-full border border-blue-100 dark:border-blue-800">In Development</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;