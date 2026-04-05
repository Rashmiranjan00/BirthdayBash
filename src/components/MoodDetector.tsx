import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const scanSteps = [
  'Initializing...', 
  'Analyzing smile...', 
  'Heart rate detected...', 
  'Pupil dilation check...', 
  'Decoding body language...'
];

const moods = [
  { label: 'Happy', icon: 'sentiment_very_satisfied', color: 'text-green-500', reason: 'You just had a good meal.', fix: "Keep doing what you're doing." },
  { label: 'Slightly Annoyed', icon: 'sentiment_neutral', color: 'text-yellow-600', reason: 'I made a bad joke.', fix: 'Immediate chocolate administration required.' },
  { label: 'Angry', icon: 'sentiment_very_dissatisfied', color: 'text-red-500', reason: "I didn't listen properly.", fix: 'Perform a 10-minute apology dance.' },
  { label: 'Extremely Happy', icon: 'celebration', color: 'text-pink-500', reason: "It's your birthday!", fix: 'More hugs and presents!' }
];

const idleFaces = ['sentiment_very_satisfied', 'sentiment_neutral', 'sentiment_dissatisfied', 'sentiment_very_dissatisfied', 'sentiment_satisfied'];

export const MoodDetector: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [stepIndex, setStepIndex] = useState(-1);
  const [result, setResult] = useState<typeof moods[0] | null>(null);

  const [idleFaceIndex, setIdleFaceIndex] = useState(0);

  useEffect(() => {
    if (isScanning || result) return;
    const interval = setInterval(() => {
      setIdleFaceIndex(prev => (prev + 1) % idleFaces.length);
    }, 1200);
    return () => clearInterval(interval);
  }, [isScanning, result]);

  const handleScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setResult(null);
    setStepIndex(0);

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      if (currentStep >= scanSteps.length) {
        clearInterval(interval);
        setResult(moods[Math.floor(Math.random() * moods.length)]);
        setIsScanning(false);
      } else {
        setStepIndex(currentStep);
      }
    }, 800);
  };

  return (
    <div className="glass-card p-10 rounded-xl shadow-xl flex flex-col items-center text-center space-y-8 relative overflow-hidden h-full">
      <div className="absolute top-0 left-0 w-full h-1 bg-primary-fixed"></div>
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-primary font-headline flex justify-center items-center">
          AI Girlfriend Mood Detector
          <span className="inline-block relative w-[1.2em] h-[1.2em] ml-2">
            <AnimatePresence mode="wait">
              <motion.span 
                key={result ? result.icon : idleFaceIndex}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.3 }}
                className={`material-symbols-outlined absolute inset-0 flex items-center justify-center ${result ? result.color : 'text-primary'}`}
                style={{ fontVariationSettings: "'FILL' 1", fontSize: '1.2em' }}
              >
                {result ? result.icon : idleFaces[idleFaceIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h3>
        <p className="text-secondary text-sm">Real-time biological signal analysis</p>
      </div>

      <div className="min-h-[200px] flex flex-col items-center justify-center space-y-4 w-full">
        {!isScanning && !result && (
          <>
            <div className="w-20 h-20 rounded-full bg-primary-container/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-4xl">sensors</span>
            </div>
            <p className="text-secondary italic">System idle. Ready for scanning...</p>
          </>
        )}

        {isScanning && (
          <>
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary/20 border-t-primary"></div>
            <p className="text-primary font-medium">{scanSteps[stepIndex]}</p>
          </>
        )}

        {result && !isScanning && (
          <div className="p-6 bg-surface-container rounded-3xl w-full animate-in slide-in-from-bottom duration-500">
            <span className={`material-symbols-outlined ${result.color} text-6xl mb-2`} style={{ fontVariationSettings: "'FILL' 1" }}>
              {result.icon}
            </span>
            <h4 className="text-2xl font-bold text-primary">{result.label}</h4>
            <p className="text-secondary mt-2"><strong>Reason:</strong> {result.reason}</p>
            <p className="text-primary-dim mt-1"><strong>Fix:</strong> {result.fix}</p>
          </div>
        )}
      </div>

      <button 
        className="w-full py-4 rounded-full btn-primary-gradient text-on-primary font-bold hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 disabled:opacity-50 disabled:hover:scale-100"
        onClick={handleScan}
        disabled={isScanning}
      >
        <span className="material-symbols-outlined">biotech</span>
        Scan Girlfriend Mood
      </button>
    </div>
  );
};
