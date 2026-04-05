import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { LoadingScreen } from './components/LoadingScreen';
import { Hero } from './components/Hero';
import { ReviewCard } from './components/ReviewCard';
import { MoodDetector } from './components/MoodDetector';
import { ApologyGenerator } from './components/ApologyGenerator';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [activeNav, setActiveNav] = useState('hero');
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const handleEasterEgg = () => {
      setShowConfetti(true);
      setShowEasterEgg(true);
    };

    document.addEventListener('triggerEasterEgg', handleEasterEgg);
    return () => document.removeEventListener('triggerEasterEgg', handleEasterEgg);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  const scrollToReview = () => {
    const el = document.getElementById('review');
    el?.scrollIntoView({ behavior: 'smooth' });
    setActiveNav('review');
  };

  return (
    <div className="min-h-screen overflow-x-hidden">
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={handleLoadingComplete} key="loading-screen" />}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          {showConfetti && (
             <div className="fixed inset-0 z-[300] pointer-events-none">
              <Confetti 
                width={window.innerWidth} 
                height={window.innerHeight} 
                recycle={showEasterEgg}
                numberOfPieces={500}
                gravity={0.15}
              />
            </div>
          )}

          {/* Top Navigation */}
          <nav className="fixed top-0 w-full z-50 glass-nav flex justify-between items-center px-6 py-4 shadow-ambient no-line-rule">
            <div className="text-xl font-bold italic text-primary font-headline tracking-tight">Birthday Bash</div>
            <div className="hidden md:flex gap-8 items-center font-headline tracking-tight">
              <a 
                onClick={() => setActiveNav('hero')}
                className={`${activeNav === 'hero' ? 'text-primary font-bold' : 'text-primary/60'} hover:opacity-80 transition-opacity`} 
                href="#hero">Home</a>
              <a 
                onClick={() => setActiveNav('review')}
                className={`${activeNav === 'review' ? 'text-primary font-bold' : 'text-primary/60'} hover:opacity-80 transition-opacity`} 
                href="#review">Review</a>
              <a 
                onClick={() => setActiveNav('features')}
                className={`${activeNav === 'features' ? 'text-primary font-bold' : 'text-primary/60'} hover:opacity-80 transition-opacity`} 
                href="#features">Features</a>
            </div>
            <div className="flex gap-3 text-primary items-center">
              <span 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="material-symbols-outlined cursor-pointer hover:scale-110 transition-transform mr-2 p-1 rounded-full bg-primary/10"
              >
                {isDarkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </div>
          </nav>

          <main className="pt-24 space-y-32">
            <Hero onScrollClick={scrollToReview} />
            <ReviewCard />
            
            <section className="px-6 max-w-7xl mx-auto space-y-12 pb-12" id="features">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-extrabold text-primary font-headline">Interactive Support System</h2>
                <p className="text-secondary">Specialized tools designed for our daily interactions.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <MoodDetector />
                <ApologyGenerator />
              </div>
            </section>
          </main>

          <footer className="w-full rounded-t-[3rem] bg-surface-container-low flex flex-col items-center gap-6 py-12 px-8 text-center tonal-shift font-headline text-sm tracking-wide leading-relaxed">
            <div className="max-w-2xl space-y-6">
              <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              <p className="text-lg font-medium text-primary leading-relaxed">
                Out of billions of people in the world, I somehow found my favorite one. Happy Birthday ❤️
              </p>
              <div className="flex justify-center gap-8 text-primary/70 font-semibold">
                <a className="hover:text-primary transition-colors" href="#hero">Our Story</a>
                <a className="hover:text-primary transition-colors" href="#features">Features</a>
                <a className="hover:text-primary transition-colors" href="#">Send Love</a>
              </div>
              <div className="pt-12 w-full">
                <p className="text-xs opacity-60">Handcrafted with love for the Best Girlfriend Ever™</p>
              </div>
            </div>
          </footer>

          {/* Secret Easter Egg Modal */}
          <AnimatePresence>
            {showEasterEgg && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[200] flex items-center justify-center p-6 glass-modal"
              >
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="bg-surface-container-lowest p-12 rounded-[3rem] max-w-xl w-full text-center space-y-8 shadow-ambient relative overflow-hidden"
                >
                  <div className="relative z-10 space-y-6">
                    <span className="material-symbols-outlined text-rose-500 text-7xl animate-bounce" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                    <h4 className="text-3xl font-extrabold text-primary font-headline">Secret Level Unlocked ❤️</h4>
                    <div className="space-y-4">
                      <p className="text-xl font-bold text-primary-dim">Congratulations. You discovered the hidden Duddu feelings.</p>
                      <p className="text-secondary text-lg leading-relaxed italic">"Out of billions of people in the world, I somehow found my favorite one. You're not just my girlfriend; you're my best friend, my home, and my favorite person to annoy. Happy birthday, Bubbu."</p>
                    </div>
                    <button 
                      onClick={() => {
                        setShowEasterEgg(false);
                        setTimeout(() => setShowConfetti(false), 2000);
                      }}
                      className="w-full py-4 rounded-full btn-primary-gradient text-on-primary font-bold text-lg"
                    >
                      Close Secret File
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

export default App;
