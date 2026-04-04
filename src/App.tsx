import { useState, useRef } from 'react';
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
  const reviewRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    setShowConfetti(true);
    // Hide confetti after 5 seconds
    setTimeout(() => setShowConfetti(false), 5000);
  };

  const scrollToReview = () => {
    reviewRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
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
            <div className="fixed inset-0 z-50 pointer-events-none">
              <Confetti 
                width={window.innerWidth} 
                height={window.innerHeight} 
                recycle={false}
                numberOfPieces={500}
                gravity={0.15}
              />
            </div>
          )}

          <main>
            <Hero onScrollClick={scrollToReview} />
            <div ref={reviewRef}>
              <ReviewCard />
            </div>
            <div className="w-full bg-gray-50 border-t border-gray-100 flex flex-col items-center">
              <MoodDetector />
              <ApologyGenerator />
            </div>
          </main>

          <footer className="bg-gray-900 py-12 px-6 text-center text-gray-400">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto text-lg md:text-xl font-medium leading-relaxed italic"
            >
              "Out of billions of people in the world, I somehow found my favorite one. Happy Birthday ❤️"
            </motion.p>
            <div className="mt-8 pt-8 border-t border-gray-800 text-sm">
              <p>Made with Love & Code.</p>
            </div>
          </footer>
        </motion.div>
      )}
    </div>
  );
}

export default App;
