import React, { useEffect, useRef } from 'react';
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
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      openerRef.current?.focus();
    };
  }, [isBookingOpen, closeBooking]);

  if (!isBookingOpen) return null;

  return (
    <>
      <div
        className="modal fade show d-block"
        id="bookingModal"
        tabIndex="-1"
        role="dialog"
        aria-labelledby="bookingModalLabel"
        aria-modal="true"
        ref={dialogRef}
        onClick={(e) => {
          if (e.target.classList.contains('modal')) {
            closeBooking();
          }
        }}
      >
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-booking">
          <div className="modal-content shadow">
            <div className="modal-header border-0 pb-0">
              <h2 className="modal-title h5" id="bookingModalLabel">Book a child evaluation</h2>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={closeBooking}
                ref={closeRef}
              ></button>
            </div>
            <div className="modal-body px-3 px-sm-4 pb-4 pt-2">
              <BookingForm
                idPrefix="modal"
                withHeading={false}
                initialConcern={bookingConcern}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" onClick={closeBooking}></div>
    </>
  );
}

