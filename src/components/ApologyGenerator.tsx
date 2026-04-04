import React, { useState } from 'react';

const apologies = [
  "I'm sorry I ate the last piece of chocolate. It was a moment of weakness and I've already bought you a box to compensate. 🍫",
  "I apologize for being right in that argument. It won't happen again (mostly because I'll let you win). 🏆",
  "I'm sorry for breathing too loudly while you were trying to concentrate on your show. 📺",
  "I apologize for my bad jokes. Actually, I'm not sorry for those, they're hilarious. But I'm sorry you don't realize it yet. 😂",
  "I'm sorry I forgot to text you back for 5 minutes. I was literally fighting a bear (in my mind). 🐻",
  "I'm sorry for being so incredibly lucky to have you. It's a lot for one man to handle. ❤️"
];

export const ApologyGenerator: React.FC = () => {
  const [apology, setApology] = useState<string | null>(null);

  const handleGenerate = () => {
    let randomApology = apologies[Math.floor(Math.random() * apologies.length)];
    // Make sure we get a different one each time if possible
    while (apology && randomApology === apology) {
      randomApology = apologies[Math.floor(Math.random() * apologies.length)];
    }
    setApology(randomApology);
  };

  return (
    <div className="glass-card p-10 rounded-xl shadow-xl flex flex-col items-center text-center space-y-8 relative overflow-hidden h-full">
      <div className="absolute top-0 left-0 w-full h-1 bg-secondary-fixed"></div>
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-primary font-headline">Boyfriend Apology Generator 🙇‍♂️</h3>
        <p className="text-secondary text-sm">For when I mess up (inevitable)</p>
      </div>

      <div className="min-h-[200px] flex flex-col items-center justify-center space-y-6 w-full p-6 rounded-3xl bg-surface-container-low/50">
        {!apology ? (
          <>
            <span className="material-symbols-outlined text-primary-dim/30 text-5xl">chat_bubble</span>
            <p className="text-secondary italic">No mistakes detected yet. I'm doing great!</p>
          </>
        ) : (
          <div className="animate-in fade-in zoom-in duration-500 flex flex-col items-center gap-4">
            <span className="material-symbols-outlined text-primary text-4xl">favorite</span>
            <p className="text-primary-dim font-medium text-lg italic leading-relaxed">"{apology}"</p>
          </div>
        )}
      </div>

      <button 
        className="w-full py-4 rounded-full border-2 border-primary/20 text-primary font-bold hover:bg-primary hover:text-on-primary transition-all duration-300 flex items-center justify-center gap-2"
        onClick={handleGenerate}
      >
        <span className="material-symbols-outlined">{apology ? 'refresh' : 'auto_fix_high'}</span>
        {apology ? 'Generate Another Apology' : 'Generate Apology'}
      </button>
    </div>
  );
};
