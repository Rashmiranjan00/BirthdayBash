import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HeartLoader } from './HeartLoader';

interface HeroProps {
  onScrollClick: () => void;
}

const ambientHearts = [
  { id: 1, left: '5%', top: '20%', size: 24, duration: 6, delay: 0 },
  { id: 2, left: '15%', top: '65%', size: 32, duration: 5, delay: 1 },
  { id: 3, left: '85%', top: '15%', size: 20, duration: 7, delay: 2 },
  { id: 4, left: '80%', top: '75%', size: 28, duration: 5, delay: 0.5 },
  { id: 5, left: '45%', top: '10%', size: 18, duration: 6.5, delay: 1.5 },
  { id: 6, left: '55%', top: '85%', size: 36, duration: 7.5, delay: 2.5 },
  { id: 7, left: '25%', top: '35%', size: 22, duration: 5.5, delay: 0.2 },
  { id: 8, left: '75%', top: '45%', size: 30, duration: 6, delay: 1.2 },
  { id: 9, left: '10%', top: '90%', size: 26, duration: 7, delay: 0.8 },
  { id: 10, left: '90%', top: '5%', size: 24, duration: 5, delay: 1.7 },
  { id: 11, left: '35%', top: '55%', size: 20, duration: 6.5, delay: 0.3 },
  { id: 12, left: '65%', top: '25%', size: 28, duration: 4.5, delay: 2.1 },
  { id: 13, left: '95%', top: '60%', size: 18, duration: 7, delay: 0.6 },
  { id: 14, left: '5%', top: '45%', size: 34, duration: 6, delay: 1.8 },
  { id: 15, left: '50%', top: '50%', size: 22, duration: 5, delay: 0.9 },
  { id: 16, left: '30%', top: '80%', size: 30, duration: 8, delay: 2.3 },
  { id: 17, left: '70%', top: '90%', size: 25, duration: 6, delay: 1.1 },
  { id: 18, left: '60%', top: '65%', size: 19, duration: 7, delay: 0.4 },
  { id: 19, left: '8%', top: '30%', size: 22, duration: 5.5, delay: 0.7 },
  { id: 20, left: '18%', top: '80%', size: 28, duration: 6.5, delay: 1.4 },
  { id: 21, left: '88%', top: '25%', size: 18, duration: 7.5, delay: 0.2 },
  { id: 22, left: '82%', top: '65%', size: 26, duration: 4.8, delay: 1.9 },
  { id: 23, left: '42%', top: '20%', size: 32, duration: 6.2, delay: 2.6 },
  { id: 24, left: '58%', top: '75%', size: 24, duration: 5.8, delay: 0.5 },
  { id: 25, left: '22%', top: '45%', size: 30, duration: 6.8, delay: 2.2 },
  { id: 26, left: '78%', top: '35%', size: 20, duration: 5.2, delay: 1.3 },
  { id: 27, left: '12%', top: '8%', size: 28, duration: 6.7, delay: 0.9 },
  { id: 28, left: '92%', top: '88%', size: 22, duration: 5.5, delay: 1.6 },
  { id: 29, left: '32%', top: '15%', size: 36, duration: 7.2, delay: 2.4 },
  { id: 30, left: '68%', top: '55%', size: 24, duration: 6.1, delay: 0.4 },
  { id: 31, left: '98%', top: '40%', size: 26, duration: 5.9, delay: 1.8 },
  { id: 32, left: '2%', top: '70%', size: 30, duration: 6.4, delay: 0.1 },
  { id: 33, left: '48%', top: '90%', size: 20, duration: 7.1, delay: 2.8 },
  { id: 34, left: '28%', top: '5%', size: 28, duration: 5.3, delay: 1.2 },
  { id: 35, left: '72%', top: '10%', size: 24, duration: 6.6, delay: 0.6 },
  { id: 36, left: '62%', top: '95%', size: 22, duration: 5.7, delay: 2.1 },
];

export const Hero: React.FC<HeroProps> = ({ onScrollClick }) => {
  const [beachLoaded, setBeachLoaded] = useState(false);
  const [cakeLoaded, setCakeLoaded] = useState(false);

  return (
    <section className="relative px-6 max-w-7xl mx-auto flex flex-col items-center text-center pb-24" id="hero">
      {/* Background decorations */}
      <div className="absolute -top-20 -left-10 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute top-40 -right-20 w-80 h-80 bg-secondary-container/30 rounded-full blur-3xl -z-10"></div>
      
      {/* Ambient Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 overflow-visible">
        {ambientHearts.map(heart => (
          <motion.div
            key={heart.id}
            className="absolute text-primary/30"
            style={{ left: heart.left, top: heart.top }}
            animate={{ 
              y: [0, -100, 0],
              x: [0, 30, 0],
              rotate: [0, 20, -20, 0],
              opacity: [0.2, 0.6, 0.2]
            }}
            transition={{
              duration: heart.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: heart.delay
            }}
          >
            <span 
              className="material-symbols-outlined" 
              style={{ fontSize: heart.size, fontVariationSettings: "'FILL' 1" }}
            >
              favorite
            </span>
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="space-y-6 max-w-4xl"
      >
        <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-primary-container/30 text-primary-dim font-medium text-sm tracking-wide">
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
          OFFICIAL {new Date().getFullYear()} REPORT
        </span>
        
        <h1 className="text-4xl sm:text-[3.5rem] md:text-7xl font-extrabold text-primary font-headline tracking-[-0.02em] leading-[1.15] md:leading-[1.1]">
          Happy Birthday to the <br className="hidden sm:block" />
          <span className="text-gradient">
            Best Girlfriend <span className="whitespace-nowrap">Ever <span className="material-symbols-outlined align-middle ml-1 pb-1" style={{ fontVariationSettings: "'FILL' 1", fontSize: '0.85em' }}>favorite</span></span>
          </span>
        </h1>
        
        <p className="text-body-lg text-secondary max-w-2xl mx-auto leading-relaxed text-lg pt-4 font-body">
          Official Bubbu review report generated by Duddu. Curated with love, bad jokes, and extreme precision.
        </p>
        
        <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={onScrollClick}
            className="btn-primary-gradient px-10 py-5 rounded-full text-on-primary font-bold text-lg hover:scale-105 transition-transform duration-300 flex items-center justify-center gap-2"
          >
            View Review <span className="material-symbols-outlined">expand_more</span>
          </button>
          <a 
            href="#features"
            className="px-10 py-5 rounded-full bg-secondary-container text-on-secondary-container font-bold text-lg hover:brightness-95 transition-all duration-300 flex items-center justify-center"
          >
            Try Features
          </a>
        </div>
      </motion.div>

      {/* Asymmetrical Image Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-20 w-full grid grid-cols-12 gap-8 items-center"
      >
        <div className="col-span-12 md:col-span-7 relative group ml-[-20px] md:ml-0 min-h-[300px] flex items-center justify-center">
          <div className="absolute -inset-4 bg-primary-container/40 rounded-[3rem] -rotate-3 -z-10 transition-transform group-hover:rotate-0"></div>
          {!beachLoaded && <HeartLoader sizeClass="text-5xl" wrapperClass="w-16 h-16 absolute" />}
          <img 
            className={`w-full h-auto rounded-[3rem] transition-opacity duration-500 ${beachLoaded ? 'opacity-100' : 'opacity-0'}`} 
            alt="couple kissing on the beach" 
            src="/hero-beach.jpg"
            onLoad={() => setBeachLoaded(true)}
          />
        </div>
        <div className="col-span-12 md:col-span-5 space-y-6">
          <div className="relative translate-y-12 md:translate-y-8 group mr-[-30px] md:mr-0 z-10 md:ml-[-40px] min-h-[300px] flex items-center justify-center">
            <div className="absolute -inset-4 bg-secondary-container rounded-[3rem] rotate-3 -z-10 transition-transform group-hover:rotate-0"></div>
            {!cakeLoaded && <HeartLoader sizeClass="text-5xl" wrapperClass="w-16 h-16 absolute" />}
            <img 
              className={`w-full h-auto rounded-[3rem] transition-opacity duration-500 ${cakeLoaded ? 'opacity-100' : 'opacity-0'}`} 
              alt="couple kissing indoors with a cake and candles" 
              src="/hero-cake.jpg"
              onLoad={() => setCakeLoaded(true)}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};
