import React, { useState } from 'react';
import { HeartLoader } from './HeartLoader';
import { motion, AnimatePresence } from 'framer-motion';

export const ReviewCard: React.FC = () => {
  const [showAuthPopup, setShowAuthPopup] = useState(false);
  const [activeChips, setActiveChips] = useState<string[]>([]);
  const [avatarLoaded, setAvatarLoaded] = useState(false);
  let clickCount = 0;

  const handleStarClick = () => {
    clickCount++;
    if (clickCount === 5) {
      document.dispatchEvent(new CustomEvent('triggerEasterEgg'));
      clickCount = 0;
    }
    setTimeout(() => { if(clickCount > 0) clickCount--; }, 3000);
  };

  const toggleChip = (chip: string) => {
    setActiveChips(prev => 
      prev.includes(chip) ? prev.filter(c => c !== chip) : [...prev, chip]
    );
  };

  const vibeTags = ["Funny", "Heartfelt", "Beautiful", "Always Right"];

  return (
    <section className="px-6 max-w-7xl mx-auto py-12" id="review">
      <div className="flex flex-col md:flex-row gap-12 items-start">
        {/* Product Detail Column */}
        <div className="w-full md:w-1/2 space-y-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <h2 className="text-[2rem] font-extrabold text-primary font-headline tracking-[-0.02em]">Best Girlfriend Ever™</h2>
              <div className="w-12 h-12 rounded-[3rem] bg-primary-container flex items-center justify-center text-primary shadow-inner">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              </div>
            </div>
            
            {/* Vibe Tags Interactive Chips */}
            <div className="flex flex-wrap gap-3">
              {vibeTags.map(chip => {
                const isActive = activeChips.includes(chip);
                return (
                  <button 
                    key={chip}
                    onClick={() => toggleChip(chip)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-sm text-sm font-bold transition-all duration-300 ${
                      isActive ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-primary cursor-pointer mt-4" id="rating-stars" onClick={handleStarClick}>
              <div className="flex">
                {[1,2,3,4,5].map(i => (
                  <span key={i} className="material-symbols-outlined text-[#d23d78]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
              <span className="font-bold font-headline">5.0 / 5.0 Rating</span>
            </div>
          </div>

          {/* Bento Pros & Cons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Pros */}
            <div className="bg-surface-container-low p-8 rounded-[3rem] space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold">
                <span className="material-symbols-outlined">check_circle</span>
                <span className="tracking-[0.05em] text-xs uppercase font-label">The Pros</span>
              </div>
              <ul className="space-y-4 text-secondary-dim font-medium text-lg pt-2 leading-[1.6]">
                <li className="flex items-start gap-3"><span className="text-primary text-sm mt-1">✦</span> Cute smile</li>
                <li className="flex items-start gap-3"><span className="text-primary text-sm mt-1">✦</span> Best hugs in the world</li>
                <li className="flex items-start gap-3"><span className="text-primary text-sm mt-1">✦</span> Laughs at my bad jokes</li>
                <li className="flex items-start gap-3"><span className="text-primary text-sm mt-1">✦</span> Makes life so much better</li>
              </ul>
            </div>
            {/* Cons */}
            <div className="bg-surface-container-low p-8 rounded-[3rem] space-y-4">
              <div className="flex items-center gap-2 text-error font-bold">
                <span className="material-symbols-outlined">cancel</span>
                <span className="tracking-[0.05em] text-xs uppercase font-label">The Cons</span>
              </div>
              <ul className="space-y-4 text-secondary-dim font-medium text-lg pt-2 leading-[1.6]">
                <li className="flex items-start gap-3"><span className="text-error text-sm mt-1">✦</span> Hits my nerve</li>
                <li className="flex items-start gap-3"><span className="text-error text-sm mt-1">✦</span> Always wins arguments</li>
                <li className="flex items-start gap-3"><span className="text-error text-sm mt-1">✦</span> Too adorable to handle</li>
              </ul>
            </div>
          </div>

          <div className="flex items-center gap-6 pt-4">
            <div className="relative w-24 h-24">
              <svg className="w-full h-full animate-[spin_10s_linear_infinite]" viewBox="0 0 100 100">
                <path d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" id="circlePath"></path>
                <text className="fill-primary font-bold text-[10px] tracking-[0.2em] font-label">
                  <textPath href="#circlePath">CERTIFIED BOYFRIEND APPROVED • </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              </div>
            </div>
            <div>
              <p className="text-primary font-bold font-headline">Boyfriend Verification</p>
              <p className="text-secondary text-sm">Authenticity checked by the guy who loves her most.</p>
            </div>
          </div>
        </div>

        {/* Interactive Signature Component: "The Love Review Card" Column */}
        <div className="w-full md:w-1/2">
          {/* Glass background layout overlapping lavendar secondary_fixed */}
          <div className="relative rounded-[3rem] overflow-hidden p-10 bg-secondary-fixed shadow-[0_20px_40px_rgba(210,61,120,0.08)]">
            <div className="absolute inset-0 bg-surface-container-lowest/80 backdrop-blur-[24px]"></div>
            <div className="absolute top-0 right-[-20px] w-48 h-48 bg-primary-container/30 rounded-bl-full z-0 transition-transform hover:scale-110 duration-500"></div>
            
            <div className="space-y-10 relative z-10">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-[3rem] bg-primary-container/20 flex items-center justify-center overflow-hidden relative">
                    {!avatarLoaded && <HeartLoader sizeClass="text-[2rem]" wrapperClass="w-8 h-8 absolute" />}
                    <img 
                      className={`w-full h-full object-cover transition-opacity duration-300 ${avatarLoaded ? 'opacity-100' : 'opacity-0'}`} 
                      alt="close up of a couple indoors" 
                      src="/hero-cake.jpg"
                      onLoad={() => setAvatarLoaded(true)}
                    />
                  </div>
                  <div className="space-y-1">
                     <h3 className="font-extrabold text-[#75525b] font-headline text-2xl tracking-[-0.02em]">The Boyfriend</h3>
                     <p className="text-secondary text-xs tracking-[0.05em] uppercase font-label font-bold">Verified Reviewer</p>
                  </div>
                </div>
                <span className="text-[0.65rem] uppercase tracking-[0.05em] text-primary font-bold border border-primary/20 px-3 py-1 rounded-full font-label ghost-border mt-2">DATE: TODAY</span>
              </div>

              <div className="flex gap-2 text-primary-dim">
                {[1,2,3,4,5].map(i => (
                  <span key={i} className="material-symbols-outlined text-[2rem]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                ))}
              </div>

              <div className="space-y-6">
                <p className="text-[1.1rem] font-medium text-[#75525b] leading-[1.6] font-body">
                  "I searched the entire database, analyzed 8 billion possibilities, and the results are conclusive: there is no one else like her. 10/10 would choose every single time."
                </p>
              </div>

              <button 
                className="w-full py-5 rounded-full btn-primary-gradient text-on-primary font-bold text-lg hover:scale-105 transition-all duration-300"
                onClick={() => setShowAuthPopup(true)}
              >
                Add Your Review
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden Popup for Auth */}
      <AnimatePresence>
        {showAuthPopup && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-6 glass-modal"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-surface-container-lowest p-12 rounded-[3rem] max-w-sm w-full text-center space-y-6 shadow-ambient"
            >
              <span className="material-symbols-outlined text-error text-6xl">lock_person</span>
              <h4 className="text-3xl font-extrabold text-primary font-headline">Access Denied</h4>
              <p className="text-secondary leading-[1.6]">Sorry, only the boyfriend is authorized to review this product. Please consult with the management.</p>
              <button 
                className="w-full py-4 rounded-full btn-primary-gradient text-on-primary font-bold mt-4"
                onClick={() => setShowAuthPopup(false)}
              >
                Understood (I'm jealous)
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

