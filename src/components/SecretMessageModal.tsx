import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart } from 'lucide-react';
import Confetti from 'react-confetti';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const SecretMessageModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
          <div className="fixed inset-0 pointer-events-none z-50">
            <Confetti
               width={windowSize.width}
               height={windowSize.height}
               recycle={false}
               numberOfPieces={400}
               gravity={0.12}
               colors={['#fbcfe8', '#f9a8d4', '#f472b6', '#fb7185', '#fda4af']}
            />
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full relative border-2 border-pink-100 overflow-hidden"
          >
            {/* Background hearts decoration */}
            <Heart className="absolute -top-6 -right-6 w-32 h-32 text-pink-50 opacity-40 z-0" />
            <Heart className="absolute -bottom-6 -left-6 w-32 h-32 text-pink-50 opacity-40 fill-pink-50 z-0" />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-pink-500 bg-gray-50 hover:bg-pink-50 p-2 rounded-full transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative z-10 flex flex-col items-center">
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-20 h-20 bg-gradient-to-br from-pink-100 to-rose-100 text-pink-500 rounded-full flex items-center justify-center mb-6 shadow-inner"
              >
                <Heart className="w-10 h-10 fill-pink-300" />
              </motion.div>

              <h3 className="text-2xl font-black text-center text-gray-900 mb-2">Secret Level Unlocked ❤️</h3>
              <p className="text-center text-pink-600 font-semibold mb-6">
                Congratulations. You discovered the hidden boyfriend feelings.
              </p>

              <div className="bg-gradient-to-b from-pink-50 to-white p-6 rounded-2xl mb-8 border border-pink-100 shadow-sm w-full">
                <p className="text-center text-gray-700 italic text-lg leading-relaxed font-medium">
                  "Out of billions of people in the world, somehow I found my favorite one.
                  Thank you for being the best part of my life."
                </p>
              </div>

              <button
                onClick={onClose}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-400 text-white font-bold py-4 rounded-xl hover:from-pink-600 hover:to-rose-500 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
