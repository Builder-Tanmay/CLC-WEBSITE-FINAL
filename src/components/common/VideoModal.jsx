import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useModal } from '../../context/ModalContext';

export default function VideoModal() {
  const { isVideoOpen, closeVideo, currentVideo } = useModal();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    if (!isVideoOpen) return;

    openerRef.current = document.activeElement;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isVideoOpen) {
        closeVideo();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const controls = dialogRef.current.querySelectorAll(
          'button:not([disabled]), a[href], iframe, video, [tabindex]:not([tabindex="-1"])'
        );
        if (!controls.length) return;

        const first = controls[0];
        const last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      openerRef.current?.focus();
    };
  }, [isVideoOpen, closeVideo]);

  const isMp4 = currentVideo?.type === 'mp4';

  return (
    <AnimatePresence>
      {isVideoOpen && (
        <>
          <motion.div
            key="video-backdrop"
            className="modal-backdrop show"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeVideo}
          />
          <motion.div
            key="video-dialog"
            className="modal show d-block"
            id="videoModal"
            tabIndex="-1"
            role="dialog"
            aria-label={currentVideo?.title || 'Video player'}
            aria-modal="true"
            ref={dialogRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => {
              if (e.target.classList.contains('modal')) {
                closeVideo();
              }
            }}
          >
            <motion.div
              className={`modal-dialog modal-dialog-centered ${
                isMp4 ? 'video-modal-dialog--portrait' : 'modal-lg'
              }`}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={`modal-content overflow-hidden ${isMp4 ? 'video-modal-content--portrait' : 'bg-dark'}`}>
                <div className="modal-header border-0 pb-2 pt-2 px-3 align-items-center">
                  {isMp4 && currentVideo?.title ? (
                    <span className="video-modal-title">{currentVideo.title}</span>
                  ) : (
                    <span />
                  )}
                  <button
                    type="button"
                    className="btn-close btn-close-white ms-auto"
                    aria-label="Close video"
                    onClick={closeVideo}
                    ref={closeRef}
                  ></button>
                </div>
                <div className="modal-body p-0">
                  {isMp4 ? (
                    <div className="video-modal-portrait">
                      <video
                        key={currentVideo.src}
                        src={currentVideo.src}
                        poster={currentVideo.poster}
                        controls
                        autoPlay
                        playsInline
                        preload="metadata"
                      />
                    </div>
                  ) : (
                    <div className="ratio ratio-16x9">
                      <iframe
                        id="videoIframe"
                        src={`https://www.youtube-nocookie.com/embed/${currentVideo?.id || 'D1gxGckdo4c'}?autoplay=1&rel=0`}
                        title="CLC therapy video"
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  )}
                </div>
                {isMp4 && currentVideo?.instagramUrl && (
                  <div className="video-modal-footer">
                    <a
                      href={currentVideo.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="video-modal-ig-link"
                    >
                      <i className="bi bi-instagram" aria-hidden="true"></i>
                      View original reel on Instagram
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

