import { useEffect, useState } from 'react';

// Слайдер з автопрокруткою; ручне перемикання перезапускає таймер
export default function Slider({ slides, interval = 5000, children }) {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(2); // скільки слайдів уже можна вантажити: поточний + наступний

  const show = (next) => {
    const i = (next + slides.length) % slides.length;
    setIndex(i);
    setLoaded((n) => Math.max(n, i + 2));
  };

  useEffect(() => {
    const id = setTimeout(() => show(index + 1), interval);
    return () => clearTimeout(id);
  });

  return (
    <div className="slider">
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          src={i < loaded ? slide.src : undefined}
          alt={slide.alt}
          className={`slider__img${i === index ? ' is-active' : ''}`}
          fetchPriority={i === 0 ? 'high' : 'low'}
        />
      ))}
      <div className="slider__overlay">
        {children}
        <p className="slider__caption">{slides[index].caption}</p>
      </div>
      <button type="button" className="slider__arrow slider__arrow--prev" aria-label="Попередній слайд" onClick={() => show(index - 1)}>‹</button>
      <button type="button" className="slider__arrow slider__arrow--next" aria-label="Наступний слайд" onClick={() => show(index + 1)}>›</button>
    </div>
  );
}
