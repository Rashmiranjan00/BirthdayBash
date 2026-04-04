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
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-surface to-surface-container-high"
    >
      <div className="max-w-md w-full px-8 text-center space-y-8">
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
          <span className="material-symbols-outlined text-primary text-[7.5rem] leading-none animate-heartbeat" style={{ fontVariationSettings: "'FILL' 1" }}>
            favorite
          </span>
        </div>
        <div className="space-y-4">
          <div className="w-full h-16 relative">
            <svg className="w-full h-full" viewBox="0 0 200 60" preserveAspectRatio="xMidYMid meet">
              {/* Background trace */}
              <path 
                d="M 0 35 L 40 35 L 45 25 L 50 45 L 55 35 L 100 35 L 105 5 L 115 65 L 120 35 L 130 35 L 135 25 L 140 35 L 200 35" 
                fill="none" 
                className="stroke-surface-container opacity-50" 
                strokeWidth="4" 
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Animated trace */}
              <motion.path 
                d="M 0 35 L 40 35 L 45 25 L 50 45 L 55 35 L 100 35 L 105 5 L 115 65 L 120 35 L 130 35 L 135 25 L 140 35 L 200 35" 
                fill="none" 
                className="stroke-primary" 
                strokeWidth="4" 
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: (currentStep + 1) / steps.length }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </svg>
          </div>
          <div className="text-primary-dim font-medium h-6">
            {steps[currentStep]}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
