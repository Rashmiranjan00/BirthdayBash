import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const steps = [
  "Loading Girlfriend Appreciation System...",
  "Scanning for the cutest human...",
  "Analyzing smile quality...",
  "Result found: Bubbu",
  "Status: 100% Perfect Girlfriend"
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(onComplete, 800);
          return prev;
        }
      });
    }, 800);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#faf5f6] to-[#e1e1f5]"
    >
      <div className="max-w-md w-full px-8 text-center space-y-8">
        <div className="relative w-24 h-24 mx-auto">
          <span className="material-symbols-outlined text-primary text-6xl animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>
            favorite
          </span>
        </div>
        <div className="space-y-4">
          <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-1000 ease-out" 
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            ></div>
          </div>
          <div className="text-primary-dim font-medium h-6">
            {steps[currentStep]}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
