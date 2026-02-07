
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300 dark:bg-slate-900">
      <Navbar />
      <main className="flex-grow">
        <section id="hero-section" className="scroll-mt-20">
          <Hero />
        </section>
        <section id="my-projects" className="py-24 bg-typing-gray dark:bg-slate-900/50 scroll-mt-20">
          <Projects />
        </section>
        <section id="contact-section" className="py-24 bg-white dark:bg-slate-900 scroll-mt-20">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
