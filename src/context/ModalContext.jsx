import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';

const ModalContext = createContext();
const CONSULT_PROMPT_DELAY_MS = 3500;

export function ModalProvider({ children }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingConcern, setBookingConcern] = useState('');
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState({ type: 'youtube', id: 'D1gxGckdo4c' });

  const hasInteractedRef = useRef(false);

  const openBooking = useCallback((concern = '') => {
    hasInteractedRef.current = true;
    setBookingConcern(concern);
    setIsBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsBookingOpen(false);
  }, []);

  const openVideo = useCallback((video = 'D1gxGckdo4c') => {
    hasInteractedRef.current = true;
    if (typeof video === 'string') {
      setCurrentVideo({ type: 'youtube', id: video });
    } else if (video && typeof video === 'object') {
      setCurrentVideo(video);
    }
    setIsVideoOpen(true);
  }, []);

  const closeVideo = useCallback(() => {
    setIsVideoOpen(false);
  }, []);

  // Open the consultation modal automatically 3.5s after page load unless user already opened a modal
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (hasInteractedRef.current) return;
      setBookingConcern('');
      setIsBookingOpen(true);
    }, CONSULT_PROMPT_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <ModalContext.Provider
      value={{
        isBookingOpen,
        bookingConcern,
        openBooking,
        closeBooking,
        isVideoOpen,
        currentVideo,
        currentVideoId: currentVideo?.id || 'D1gxGckdo4c',
        openVideo,
        closeVideo
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
}
