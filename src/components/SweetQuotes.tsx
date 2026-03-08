import React, { useState, useEffect } from 'react';

const SweetQuotes: React.FC = () => {
  const [currentQuote, setCurrentQuote] = useState(0);
  const [showQuote, setShowQuote] = useState(false);

  const quotes = [
    "I said lean with it, rock with it",
    "Your finger, I can put a rock in it",
    "Banker, they can put a block in it",
    "Your left wrist, I can put my house in it ",
    "I said, shimmy-shimmy, yay, shimmy, shimmy-shimmy, yah",
    "5'1, brown eyes, and she in it, in it"
  ];

  // Show first quote on mount
  useEffect(() => {
    setShowQuote(true);
    const timer = setInterval(() => {
      setShowQuote(true);
      setTimeout(() => {
        setShowQuote(false);
        setCurrentQuote((prev) => (prev + 1) % quotes.length);
      }, 3000); // 2 second visible
    }, 3000); // every 3 second

    return () => clearInterval(timer);
  }, [quotes.length]);

  return (
    <div
      className={`fixed top-8 left-8 z-50 transition-opacity duration-500 pointer-events-none ${
        showQuote ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="bg-white/80 rounded-2xl px-6 py-3 shadow-xl flex items-center gap-2">
        <p className="text-pink-500 font-semibold text-base md:text-lg">{quotes[currentQuote]}</p>
        <span className="text-xl">💕</span>
      </div>
    </div>
  );
};

export default SweetQuotes;