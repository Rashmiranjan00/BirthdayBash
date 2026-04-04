import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, CheckCircle, Plus, X, Heart, ShieldCheck } from 'lucide-react';


export const ReviewCard: React.FC = () => {
  const [starClicks, setStarClicks] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  const handleStarClick = () => {
    const newClicks = starClicks + 1;
    setStarClicks(newClicks);
    if (newClicks >= 5 && !showEasterEgg) {
      setShowEasterEgg(true);
    }
  };

  return (
    <section className="py-20 px-4 bg-gray-50 flex justify-center items-center font-sans">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 relative"
      >
        {/* Header Ribbon / Badge */}
        <div className="bg-gradient-to-r from-pink-500 to-rose-400 p-4 text-white flex items-center justify-center gap-2 shadow-inner">
          <ShieldCheck className="w-5 h-5" />
          <span className="font-bold tracking-wide uppercase text-sm">Certified Boyfriend Approved</span>
        </div>

        <div className="p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-start justify-between mb-8 gap-6">
            <div>
              <p className="text-gray-500 text-sm font-medium mb-1 tracking-wide uppercase">Product Review</p>
              <h2 className="text-3xl font-black text-gray-900 mb-2">Best Girlfriend Ever™</h2>

              <div
                className="flex items-center gap-1 cursor-pointer group"
                onClick={handleStarClick}
                title="Hint: Click the stars!"
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} key={star}>
                    <Star className="w-6 h-6 fill-yellow-400 text-yellow-400 group-hover:fill-yellow-300 transition-colors" />
                  </motion.div>
                ))}
                <span className="ml-2 font-bold text-gray-700 text-lg">5.0</span>
                <span className="text-gray-400 text-sm ml-1">/ 5</span>
              </div>
            </div>

            {/* Product Image Placeholder */}
            <div className="w-24 h-24 rounded-2xl bg-pink-50 flex items-center justify-center flex-shrink-0 border-2 border-pink-100 shadow-sm">
              <Heart className="w-10 h-10 text-pink-300 fill-pink-200" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-10">
            {/* Pros */}
            <div className="space-y-4">
              <h3 className="font-bold text-gray-900 flex items-center gap-2 text-lg">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Pros
              </h3>
              <ul className="space-y-3">
                {['Cute smile', 'Best hugs', 'Laughs at my bad jokes', 'Makes life better'].map((pro, i) => (
                  <motion.li
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={i}
                    className="flex items-start gap-2 text-gray-600 bg-green-50 px-3 py-2 rounded-lg"
                  >
                    <span className="text-green-500 mt-0.5">•</span> {pro}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Cons */}
            <div className="space-y-4">
              <h3 className="font-bold text-gray-900 flex items-center gap-2 text-lg">
                <X className="w-5 h-5 text-red-400" />
                Cons
              </h3>
              <ul className="space-y-3">
                {['Gets on my nerve', 'Always right in arguments', 'Too adorable to handle'].map((con, i) => (
                  <motion.li
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={i}
                    className="flex items-start gap-2 text-gray-600 bg-red-50 px-3 py-2 rounded-lg"
                  >
                    <span className="text-red-400 mt-0.5">•</span> {con}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          <motion.div className="flex justify-center" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 border-2 border-gray-900 text-gray-900 font-bold px-8 py-4 rounded-xl hover:bg-gray-900 hover:text-white transition-colors w-full md:w-auto justify-center"
            >
              <Plus className="w-5 h-5" />
              Add Your Review
            </button>
          </motion.div>
        </div>

        {/* Easter Egg Overlay */}
        <AnimatePresence>
          {showEasterEgg && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-pink-100 border-t border-pink-200 overflow-hidden"
            >
              <div className="p-6 text-center">
                <p className="text-pink-700 font-semibold mb-2">✨ You found the secret message! ✨</p>
                <p className="text-pink-900 text-lg italic">
                  "I love you more than words can say. You're my favorite notification." ❤️
                </p>
                <button
                  onClick={() => setShowEasterEgg(false)}
                  className="mt-3 text-sm text-pink-500 hover:text-pink-700 underline"
                >
                  Hide message
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Access Denied Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full relative"
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 bg-gray-100 p-1 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-6 mx-auto">
                <ShieldCheck className="w-8 h-8" />
              </div>

              <h3 className="text-xl font-bold text-center text-gray-900 mb-2">Access Denied</h3>
              <p className="text-center text-gray-600">
                Sorry, only the boyfriend is authorized to review this product.
              </p>

              <button
                onClick={() => setShowModal(false)}
                className="mt-6 w-full bg-gray-900 text-white font-semibold py-3 rounded-xl hover:bg-gray-800 transition-colors"
              >
                Understood
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
