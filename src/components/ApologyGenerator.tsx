import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCcw, MessageSquareQuote } from 'lucide-react';

const APOLOGIES = [
  "I apologize for something I probably did.",
  "I’m sorry for eating your fries.",
  "I’m sorry even if I’m technically right.",
  "I’m sorry for existing before meeting you.",
  "I deeply regret being hungry when you wanted my food.",
  "I accept responsibility for all unknown mistakes."
];

export const ApologyGenerator: React.FC = () => {
  const [apology, setApology] = useState<string | null>(null);

  const generateApology = () => {
    let nextApology = APOLOGIES[Math.floor(Math.random() * APOLOGIES.length)];
    while (nextApology === apology && APOLOGIES.length > 1) {
      nextApology = APOLOGIES[Math.floor(Math.random() * APOLOGIES.length)];
    }
    setApology(nextApology);
  };

  return (
    <section className="flex justify-center items-center font-sans pb-24 w-full px-4 bg-transparent">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col items-center text-center p-8 md:p-10"
      >
        <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mb-6 shadow-inner border border-rose-100">
          <MessageSquareQuote className="w-10 h-10" />
        </div>
        
        <h2 className="text-3xl font-black text-gray-900 mb-2">Boyfriend Apology Generator 🙇‍♂️</h2>
        <p className="text-gray-500 mb-8 font-medium">For when you don't know what you did wrong yet.</p>
        
        <div className="min-h-[160px] w-full flex items-center justify-center mb-8 bg-gray-50 rounded-2xl border border-gray-100 p-6">
          <AnimatePresence mode="wait">
            {!apology ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-gray-400 italic font-medium"
              >
                Ready to generate an apology when needed.
              </motion.div>
            ) : (
              <motion.div
                key={apology}
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="w-full"
              >
                <p className="text-2xl font-bold text-gray-800 leading-relaxed">
                  "{apology}"
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button
          onClick={generateApology}
          className="flex items-center justify-center gap-3 bg-gray-900 text-white font-bold px-8 py-4 rounded-xl hover:bg-gray-800 transition-all hover:shadow-lg hover:-translate-y-1 w-full md:w-auto"
        >
          {apology ? <RefreshCcw className="w-5 h-5" /> : null}
          <span>{apology ? "Generate Another Apology" : "Generate Apology"}</span>
        </button>
      </motion.div>
    </section>
  );
};
