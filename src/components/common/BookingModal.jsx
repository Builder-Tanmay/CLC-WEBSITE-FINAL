import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useModal } from '../../context/ModalContext';
import BookingForm from '../forms/BookingForm';

export default function BookingModal() {
  const { isBookingOpen, closeBooking, bookingConcern } = useModal();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    if (!isBookingOpen) return;

    openerRef.current = document.activeElement;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isBookingOpen) {
        closeBooking();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const controls = dialogRef.current.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      openerRef.current?.focus();
    };
  }, [isBookingOpen, closeBooking]);

  return (
    <AnimatePresence>
      {isBookingOpen && (
        <>
          <motion.div
            key="booking-backdrop"
            className="modal-backdrop show"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.52 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={closeBooking}
          />
          <motion.div
            key="booking-dialog"
            className="modal show d-block"
            id="bookingModal"
            tabIndex="-1"
            role="dialog"
            aria-labelledby="bookingModalLabel"
            aria-modal="true"
            ref={dialogRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => {
              if (e.target.classList.contains('modal')) {
                closeBooking();
              }
            }}
          >
            <motion.div
              className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-booking modal-booking--rich"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="modal-content shadow overflow-hidden">
                <div className="booking-modal-split">
                  {/* Left Visual Sidebar */}
                  <aside className="booking-modal-aside" aria-hidden="true">
                    <div className="booking-modal-aside__brand">
                      <img
                        src="/assets/logo/clc-logo.png"
                        alt="Child Learning Centre"
                        className="booking-modal-aside__logo"
                      />
                    </div>
                    <div className="booking-modal-aside__photo">
                      <img
                        src="/assets/centre/centre-2.jpg"
                        alt="CLC sensory therapy room"
                      />
                    </div>
                    <ul className="booking-modal-aside__points">
                      <li>
                        <i className="bi bi-check-circle-fill"></i>
                        <span>Play-based 40-min evaluation</span>
                      </li>
                      <li>
                        <i className="bi bi-check-circle-fill"></i>
                        <span>Parent debrief after every visit</span>
                      </li>
                      <li>
                        <i className="bi bi-check-circle-fill"></i>
                        <span>Mon – Sat · 9 AM – 7:30 PM</span>
                      </li>
                    </ul>
                  </aside>

                  {/* Right Form Area */}
                  <div className="booking-modal-main">
                    <div className="modal-header border-0 pb-0 align-items-start">
                      <div>
                        <h2 className="modal-title h5 mb-1" id="bookingModalLabel">
                          Book a consultation
                        </h2>
                        <p className="mb-0 text-muted" style={{ fontSize: '0.88rem' }}>
                          Share a few details and our care team will confirm a time on WhatsApp.
                        </p>
                      </div>
                      <button
                        type="button"
                        className="btn-close"
                        aria-label="Close"
                        onClick={closeBooking}
                        ref={closeRef}
                      ></button>
                    </div>
                    <div className="modal-body px-3 px-sm-4 pb-4 pt-3">
                      <BookingForm
                        idPrefix="modal"
                        withHeading={false}
                        showBanner={false}
                        initialConcern={bookingConcern}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
