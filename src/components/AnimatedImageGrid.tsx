import React, { useState } from 'react';

const AnimatedImageGrid: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const images = [
    {
      src: "/images/photo1.jpg",
      caption: "Ты сделала мою жизнь прекраснее",
      delay: 0
    },
    {
      src: "/images/photo2.jpg",
      caption: "Каждый момент с тобой особенный",
      delay: 0.2
    },
    {
      src: "/images/photo3.jpg",
      caption: "Ты всегда в моем сердце",
      delay: 0.4
    },
    {
      src: "/images/photo4.jpg",
      caption: "Ты мое счастье",
      delay: 0.6
    },
    {
      src: "/images/photo5.jpg",
      caption: "Люблю тебя всем сердцем",
      delay: 0.8
    },
    {
      src: "/images/photo6.jpg",
      caption: "Ты самая красивая",
      delay: 1.0
    }
  ];

  const decorativeElements = [
    { emoji: '🌸', top: '10%', left: '5%', delay: 0 },
    { emoji: '💕', top: '15%', left: '85%', delay: 0.5 },
    { emoji: '🦋', top: '25%', left: '15%', delay: 1 },
    { emoji: '✨', top: '35%', left: '90%', delay: 1.5 },
    { emoji: '🌺', top: '45%', left: '8%', delay: 2 },
    { emoji: '💖', top: '55%', left: '92%', delay: 2.5 },
    { emoji: '🌹', top: '65%', left: '12%', delay: 3 },
    { emoji: '🎀', top: '75%', left: '88%', delay: 3.5 },
    { emoji: '🍓', top: '85%', left: '10%', delay: 4 },
    { emoji: '🌟', top: '95%', left: '85%', delay: 4.5 }
  ];

  return (
    <div className="animated-image-grid-container">
      <div className="grid-background-decoration">
        {decorativeElements.map((element, index) => (
          <div
            key={index}
            className="floating-decoration"
            style={{
              top: element.top,
              left: element.left,
              animationDelay: `${element.delay}s`
            }}
          >
            {element.emoji}
          </div>
        ))}
      </div>

      <div className="grid-header">
        <h2 className="grid-title">
          <span className="title-line">Ты сделала</span>
          <span className="title-line">Мой мир</span>
          <span className="title-line">Еще более</span>
          <span className="title-line">красивым</span>
        </h2>
      </div>

      <div className="image-grid">
        {images.map((image, index) => (
          <div
            key={index}
            className={`grid-item ${hoveredIndex === index ? 'hovered' : ''}`}
            style={{ animationDelay: `${image.delay}s` }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="image-container">
              <img
                src={image.src}
                alt={image.caption}
                className="grid-image"
              />
              <div className="image-overlay">
                <div className="image-hearts">
                  <span className="heart-1">💕</span>
                  <span className="heart-2">💖</span>
                  <span className="heart-3">💕</span>
                </div>
                <p className="image-caption">{image.caption}</p>
              </div>
            </div>
            <div className="item-border"></div>
          </div>
        ))}
      </div>

      <div className="grid-message">
        <p className="romantic-message">
          Каждая фотография — это наша история, и в каждой из них есть жизнь 💕
        </p>
      </div>
    </div>
  );
};

export default AnimatedImageGrid;