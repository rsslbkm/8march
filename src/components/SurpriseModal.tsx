import React, { useState, useEffect } from "react";

interface SurpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SurpriseModal: React.FC<SurpriseModalProps> = ({ isOpen, onClose }) => {
  const [sparkles, setSparkles] = useState<
    Array<{ id: number; x: number; y: number; delay: number }>
  >([]);
  const [showLetter, setShowLetter] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Create sparkles
      const sparklesData = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 2,
      }));
      setSparkles(sparklesData);

      // Show letter after sparkles animation
      setTimeout(() => setShowLetter(true), 1000);
    } else {
      setShowLetter(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="surprise-modal-overlay" onClick={onClose}>
      <div className="surprise-modal" onClick={(e) => e.stopPropagation()}>
        {/* Sparkles Animation */}
        <div className="modal-sparkles">
          {sparkles.map((sparkle) => (
            <div
              key={sparkle.id}
              className="modal-sparkle"
              style={{
                left: `${sparkle.x}%`,
                top: `${sparkle.y}%`,
                animationDelay: `${sparkle.delay}s`,
              }}
            >
              ✨
            </div>
          ))}
        </div>

        {/* Handwritten Love Letter */}
        <div className={`handwritten-letter ${showLetter ? "show" : ""}`}>
          <div className="letter-paper">
            <div className="letter-header">
  <h2 className="handwritten-title">Моя Азека</h2>
</div>

<div className="surprise-photo-wrapper">
  <img
    src="/images/love-letter.jpg"
    alt="Our special memory"
    className="surprise-photo"
  />
</div>

<div className="handwritten-content">
              <p className="handwritten-line">
                Каждый момент с тобой ощущается как магия...
              </p>
              <p className="handwritten-line">
                Ты луч света в тёмное время,
              </p>
              <p className="handwritten-line">
                Мелодия которая заставляет моё сердце петь,
              </p>
              <p className="handwritten-line">
                Рядом с тобой я чувствую себя дома.
              </p>
              <p className="handwritten-line">
                Я люблю тебя больше, чем можно выразить словами.
              </p>
              <div className="handwritten-signature">
                С любовью,
                <br />
                <span className="signature-name">Твой Расул</span>
              </div>
            </div>
          </div>
        </div>

        <button className="close-modal" onClick={onClose}>
          ×
        </button>
      </div>
    </div>
  );
};

export default SurpriseModal;
