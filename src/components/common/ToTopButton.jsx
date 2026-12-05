import React, { useState, useEffect } from 'react';

export default function ToTopButton() {
  const [isShown, setIsShown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsShown(window.pageYOffset > 500);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth'
    });
  };

  if (!isShown) return null;

  return (
    <button
      type="button"
      className={`to-top ${isShown ? 'is-shown' : ''}`}
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      <i className="bi bi-arrow-up" aria-hidden="true"></i>
    </button>
  );
}

