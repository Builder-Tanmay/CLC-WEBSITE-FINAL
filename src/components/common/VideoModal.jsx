import React, { useEffect, useRef } from 'react';
import { useModal } from '../../context/ModalContext';

export default function VideoModal() {
  const { isVideoOpen, closeVideo, currentVideoId } = useModal();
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
          'button:not([disabled]), a[href], iframe, [tabindex]:not([tabindex="-1"])'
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

  if (!isVideoOpen) return null;

  return (
    <>
      <div
        className="modal fade show d-block"
        id="videoModal"
        tabIndex="-1"
        role="dialog"
        aria-label="Video player"
        aria-modal="true"
        ref={dialogRef}
        onClick={(e) => {
          if (e.target.classList.contains('modal')) {
            closeVideo();
          }
        }}
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content bg-dark overflow-hidden">
            <div className="modal-header border-0 pb-0">
              <button
                type="button"
                className="btn-close btn-close-white"
                aria-label="Close video"
                onClick={closeVideo}
                ref={closeRef}
              ></button>
            </div>
            <div className="modal-body p-0">
              <div className="ratio ratio-16x9">
                <iframe
                  id="videoIframe"
                  src={`https://www.youtube-nocookie.com/embed/${currentVideoId}?autoplay=1&rel=0`}
                  title="CLC therapy video"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" onClick={closeVideo}></div>
    </>
  );
}

