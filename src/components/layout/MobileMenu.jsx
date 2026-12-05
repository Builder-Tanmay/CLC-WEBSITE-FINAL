import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { useModal } from '../../context/ModalContext';

export default function MobileMenu({ isOpen, onClose }) {
  const { openBooking } = useModal();
  const location = useLocation();
  const navigate = useNavigate();
  const [openGroup, setOpenGroup] = useState(
    location.pathname === '/careers' ? 'careers' : ['/reviews', '/centre-reviews'].includes(location.pathname) ? 'reviews' : null
  );

  useEffect(() => {
    setOpenGroup(location.pathname === '/careers' ? 'careers' : ['/reviews', '/centre-reviews'].includes(location.pathname) ? 'reviews' : null);
    if (isOpen) onClose();
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const handleBookingClick = () => {
    onClose();
    openBooking();
  };

  const primaryLinks = [
    { label: 'Home', to: '/', end: true },
    { label: 'About & Team', to: '/about' },
    { label: 'Therapies', to: '/therapies' },
    { label: 'How It Works', to: '/how-it-works' },
    { label: 'Centres', to: '/centres' },
    { label: "Parent's Corner", to: '/parents-corner' }
  ];

  const careerLinks = [
    { label: 'Apply for a Job', to: '/careers#apply-job', hash: '#apply-job' },
    { label: 'Observership', to: '/careers#observership', hash: '#observership' },
    { label: 'Internship', to: '/careers#internship', hash: '#internship' },
    { label: 'Career in Child Development', to: '/careers#child-development', hash: '#child-development' },
    { label: 'Career in Counselling', to: '/careers#counselling', hash: '#counselling' },
    { label: 'Career in Mental Health', to: '/careers#mental-health', hash: '#mental-health' }
  ];

  return (
    <>
      <div
        className={`offcanvas offcanvas-end mobile-menu ${isOpen ? 'show' : ''}`}
        tabIndex="-1"
        id="mobileMenu"
        aria-labelledby="mobileMenuLabel"
        style={{ visibility: isOpen ? 'visible' : 'hidden' }}
      >
        <div className="offcanvas-header">
          <h2 className="h5 mb-0" id="mobileMenuLabel">Menu</h2>
          <button
            type="button"
            className="btn-close"
            aria-label="Close menu"
            onClick={onClose}
          ></button>
        </div>
        <div className="offcanvas-body d-flex flex-column">
          <nav aria-label="Mobile">
            {primaryLinks.map((item, index) => (
              <NavLink
                key={item.to}
                className={({ isActive }) => `mobile-link ${isActive ? 'is-active' : ''}`}
                to={item.to}
                onClick={onClose}
                end={item.end}
                style={{ '--i': index }}
              >
                {item.label}
              </NavLink>
            ))}

            <div className={`mobile-group${openGroup === 'reviews' ? ' is-open' : ''}`}>
              <button type="button" className="mobile-group__trigger" aria-expanded={openGroup === 'reviews'} onClick={() => setOpenGroup(openGroup === 'reviews' ? null : 'reviews')}>
                Reviews <i className="bi bi-chevron-down" aria-hidden="true"></i>
              </button>
              <div className="mobile-group__links">
                <div>
                  <NavLink className={({ isActive }) => `mobile-sublink ${isActive ? 'is-active' : ''}`} to="/reviews" onClick={onClose}>All Reviews</NavLink>
                  <NavLink className={({ isActive }) => `mobile-sublink ${isActive ? 'is-active' : ''}`} to="/centre-reviews" onClick={onClose}>Centre Wise Reviews</NavLink>
                </div>
              </div>
            </div>

            <div className={`mobile-group${openGroup === 'careers' ? ' is-open' : ''}`}>
              <button
                type="button"
                className="mobile-group__trigger"
                aria-expanded={openGroup === 'careers'}
                onClick={() => {
                  setOpenGroup(openGroup === 'careers' ? null : 'careers');
                  if (location.pathname !== '/careers') navigate('/careers');
                }}
              >
                Careers <i className="bi bi-chevron-down" aria-hidden="true"></i>
              </button>
              <div className="mobile-group__links">
                <div>
                  {careerLinks.map((item) => (
                    <Link key={item.to} className={`mobile-sublink${location.pathname === '/careers' && location.hash === item.hash ? ' is-active' : ''}`} to={item.to} onClick={onClose}>{item.label}</Link>
                  ))}
                </div>
              </div>
            </div>

            <NavLink
              className={({ isActive }) => `mobile-link ${isActive ? 'is-active' : ''}`}
              to="/contact"
              onClick={onClose}
              style={{ '--i': 8 }}
            >
              Contact
            </NavLink>
          </nav>
          <div className="mt-auto pt-4 d-grid gap-2">
            <button
              type="button"
              className="btn btn-clc"
              onClick={handleBookingClick}
            >
              Book a consultation
            </button>
            <a href="tel:+919004460650" className="btn btn-clc-outline">
              <i className="bi bi-telephone"></i>+91 90044 60650
            </a>
          </div>
        </div>
      </div>
      {isOpen && <div className="offcanvas-backdrop fade show" onClick={onClose}></div>}
    </>
  );
}

