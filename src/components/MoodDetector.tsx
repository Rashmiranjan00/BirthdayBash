import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, AlertCircle, Smile, Activity, RefreshCw, Bot } from 'lucide-react';

const MESSAGES = [
  'Initializing Girlfriend Emotion Scanner...',
  'Analyzing smile...',
  'Detecting cuteness levels...',
  'Scanning boyfriend behavior...',
];

const RESULTS = [
  { mood: 'Happy', reason: 'Boyfriend detected nearby ❤️', icon: <Heart className="w-12 h-12 text-pink-500 mx-auto mb-4" /> },
  { mood: 'Slightly Annoyed', reason: 'Recommended fix: Chocolate required 🍫', icon: <AlertCircle className="w-12 h-12 text-yellow-500 mx-auto mb-4" /> },
  { mood: 'Angry', reason: 'Emergency solution: Immediate hug needed 🤗', icon: <Activity className="w-12 h-12 text-red-500 mx-auto mb-4" /> },
  { mood: 'Extremely Happy', reason: 'Boyfriend status: Safe for next 24 hours', icon: <Smile className="w-12 h-12 text-green-500 mx-auto mb-4" /> }
];

export const MoodDetector: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanMessageIndex, setScanMessageIndex] = useState(0);
  const [result, setResult] = useState<typeof RESULTS[0] | null>(null);

  const startScan = () => {
    setIsScanning(true);
    setResult(null);
    setScanMessageIndex(0);

    let currentIndex = 0;
    const interval = setInterval(() => {
      currentIndex++;
      if (currentIndex < MESSAGES.length) {
        setScanMessageIndex(currentIndex);
      } else {
        clearInterval(interval);
        setIsScanning(false);
        const randomResult = RESULTS[Math.floor(Math.random() * RESULTS.length)];
        setResult(randomResult);
      }
    }, 1000);
  };

  return (
    <section className="flex justify-center items-center font-sans py-12 w-full px-4 bg-transparent">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col items-center text-center p-8 md:p-10"
      >
        <div className="w-20 h-20 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mb-6 shadow-inner border border-indigo-100">
          <Bot className="w-10 h-10" />
        </div>
        
        <h2 className="text-3xl font-black text-gray-900 mb-2">AI Girlfriend Mood Detector 🤖</h2>
        <p className="text-gray-500 mb-8 font-medium">Warning: Results may be highly accurate.</p>
        
        <div className="min-h-[220px] w-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!isScanning && !result && (
              <motion.div
                key="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full flex justify-center"
              >
                <button
                  onClick={startScan}
                  className="bg-indigo-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-indigo-700 transition-all hover:shadow-lg hover:-translate-y-1 w-full md:w-auto"
                >
                  Scan Girlfriend Mood
                </button>
              </motion.div>
            )}

            {isScanning && (
              <motion.div
                key="scanning"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full flex flex-col items-center"
              >
                <RefreshCw className="w-10 h-10 text-indigo-500 animate-spin mb-6" />
                <motion.p
                  key={scanMessageIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-lg font-medium text-gray-700 h-8"
                >
                  {MESSAGES[scanMessageIndex]}
                </motion.p>
              </motion.div>
            )}

            {result && !isScanning && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full p-8 bg-gray-50 rounded-2xl border border-gray-200 shadow-sm"
              >
                {result.icon}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 hover:text-indigo-600 transition-colors">Mood: {result.mood}</h3>
                <p className="text-gray-600 font-medium mb-8 text-lg">{result.reason}</p>
                
                <button
                  onClick={startScan}
                  className="text-indigo-600 font-bold hover:text-indigo-800 transition-colors underline underline-offset-4"
                >
                  Scan Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};
