import React, { useState } from 'react';
import { useModal } from '../../context/ModalContext';

export default function ParentVideosMarquee({ items }) {
  const { openVideo } = useModal();
  const [isPaused, setIsPaused] = useState(false);

  if (!items || items.length === 0) return null;

  const handleOpen = (item, index) => {
    openVideo({
      type: 'mp4',
      src: item.videoSrc,
      poster: item.posterSrc,
      title: `Family story ${String(index + 1).padStart(2, '0')}`,
      instagramUrl: item.instagramUrl,
    });
  };

  const renderCard = (item, index, isDuplicate = false) => (
    <div
      key={`${item.id}-${isDuplicate ? 'dup' : 'orig'}`}
      className="video-marquee__item"
      aria-hidden={isDuplicate ? 'true' : undefined}
    >
      <button
        type="button"
        className="video-story-card"
        tabIndex={isDuplicate ? -1 : 0}
        onClick={() => handleOpen(item, index)}
        aria-label={`Watch family story ${index + 1}`}
      >
        <div className="video-story-card__media">
          <img
            src={item.posterSrc}
            alt={isDuplicate ? '' : `Parent sharing their family's experience at CLC (${index + 1})`}
            className="video-story-card__poster"
            loading="lazy"
          />
          <span className="video-story-card__scrim" aria-hidden="true"></span>
          <span className="video-story-card__play" aria-hidden="true">
            <i className="bi bi-play-fill"></i>
          </span>
        </div>
        <div className="video-story-card__footer">
          <span className="video-story-card__label">
            Family story {String(index + 1).padStart(2, '0')}
          </span>
          <span className="video-story-card__cta">
            <i className="bi bi-play-circle" aria-hidden="true"></i>
            Watch
          </span>
        </div>
      </button>
    </div>
  );

  return (
    <div className="video-marquee-wrap">
      <div
        className={`video-marquee${isPaused ? ' is-paused' : ''}`}
        role="region"
        aria-label="Parent video stories"
      >
        <div className="video-marquee__track">
          {items.map((item, i) => renderCard(item, i, false))}
          {items.map((item, i) => renderCard(item, i, true))}
        </div>
      </div>
      <div className="container">
        <div className="video-marquee__controls">
          <span className="video-marquee__hint">
            Hover to pause · Select any story to watch with sound
          </span>
          <button
            type="button"
            className="video-marquee__toggle"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
          >
            <i className={`bi ${isPaused ? 'bi-play-fill' : 'bi-pause-fill'}`} aria-hidden="true"></i>
            {isPaused ? 'Resume stories' : 'Pause stories'}
          </button>
        </div>
      </div>
    </div>
  );
}
