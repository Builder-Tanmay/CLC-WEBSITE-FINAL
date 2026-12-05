import React, { useEffect, useRef, useState } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { useModal } from '../../context/ModalContext';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { openBooking } = useModal();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.pageYOffset > 8);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/careers') setOpenDropdown(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handlePointer = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setOpenDropdown(null);
    };
    const handleKey = (event) => {
      if (event.key === 'Escape' && openDropdown) {
        const trigger = dropdownRef.current?.querySelector(`[data-dropdown="${openDropdown}"]`);
        setOpenDropdown(null);
        trigger?.focus();
      }
    };
    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [openDropdown]);

  const reviewsActive = ['/reviews', '/centre-reviews'].includes(location.pathname);
  const careersActive = location.pathname === '/careers';

  const dropdownItems = {
    reviews: [
      { label: 'All Reviews', to: '/reviews' },
      { label: 'Centre Wise Reviews', to: '/centre-reviews' }
    ],
    careers: [
      { label: 'Apply for a Job', to: '/careers#apply-job', hash: '#apply-job' },
      { label: 'Observership', to: '/careers#observership', hash: '#observership' },
      { label: 'Internship', to: '/careers#internship', hash: '#internship' },
      { label: 'Career in Child Development', to: '/careers#child-development', hash: '#child-development' },
      { label: 'Career in Counselling', to: '/careers#counselling', hash: '#counselling' },
      { label: 'Career in Mental Health', to: '/careers#mental-health', hash: '#mental-health' }
    ]
  };

  return (
    <>
      <header className={`site-header sticky-top ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="container site-header__inner">
          <Link to="/" className="brand" aria-label="Child Learning Centre, home">
            <img src="/assets/logo/clc-logo.png" alt="Child Learning Centre logo" height="44" />
            <span className="brand__text">
              <span className="brand__name">
                CLC<span>.</span>
              </span>
              <span className="brand__tag d-none d-sm-block">Pediatric Development</span>
            </span>
          </Link>

          <nav ref={dropdownRef} className="site-nav d-none d-xl-flex" aria-label="Main">
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? 'is-active' : '')}
              end
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => (isActive ? 'is-active' : '')}
            >
              About
            </NavLink>
            <NavLink
              to="/therapies"
              className={({ isActive }) => (isActive ? 'is-active' : '')}
            >
              Therapies
            </NavLink>
            <NavLink
              to="/how-it-works"
              className={({ isActive }) => (isActive ? 'is-active' : '')}
            >
              How It Works
            </NavLink>
            <NavLink
              to="/centres"
              className={({ isActive }) => (isActive ? 'is-active' : '')}
            >
              Centres
            </NavLink>
            <NavLink
              to="/parents-corner"
              className={({ isActive }) => (isActive ? 'is-active' : '')}
            >
              Parent's Corner
            </NavLink>
            <div
              className={`nav-dropdown${openDropdown === 'reviews' ? ' is-open' : ''}`}
              onMouseEnter={() => setOpenDropdown('reviews')}
              onMouseLeave={() => setOpenDropdown(null)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpenDropdown(null);
              }}
            >
              <button
                type="button"
                className={`nav-dropdown__trigger${reviewsActive ? ' is-active' : ''}`}
                aria-haspopup="true"
                aria-expanded={openDropdown === 'reviews'}
                data-dropdown="reviews"
                onClick={() => setOpenDropdown(openDropdown === 'reviews' ? null : 'reviews')}
              >
                Reviews <i className="bi bi-chevron-down" aria-hidden="true"></i>
              </button>
              <div className="nav-dropdown__panel">
                {dropdownItems.reviews.map((item) => (
                  <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? 'is-active' : ''}>{item.label}</NavLink>
                ))}
              </div>
            </div>
            <div
              className={`nav-dropdown${openDropdown === 'careers' ? ' is-open' : ''}`}
              onMouseEnter={() => setOpenDropdown('careers')}
              onMouseLeave={() => setOpenDropdown(null)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpenDropdown(null);
              }}
            >
              <button
                type="button"
                className={`nav-dropdown__trigger${careersActive ? ' is-active' : ''}`}
                aria-haspopup="true"
                aria-expanded={openDropdown === 'careers'}
                data-dropdown="careers"
                onClick={() => {
                  if (location.pathname !== '/careers') {
                    setOpenDropdown('careers');
                    navigate('/careers');
                  } else {
                    setOpenDropdown(openDropdown === 'careers' ? null : 'careers');
                  }
                }}
              >
                Careers <i className="bi bi-chevron-down" aria-hidden="true"></i>
              </button>
              <div className="nav-dropdown__panel nav-dropdown__panel--careers">
                {dropdownItems.careers.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={careersActive && location.hash === item.hash ? 'is-active' : ''}
                    onClick={() => setOpenDropdown(null)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          <div className="header-actions">
            <a
              href="tel:+919004460650"
              className="btn btn-clc-outline d-none d-xxl-inline-flex"
            >
              <i className="bi bi-telephone"></i>Call us
            </a>
            <button
              type="button"
              className="btn btn-clc d-none d-sm-inline-flex"
              onClick={() => openBooking()}
            >
              Book a consultation
            </button>
            <button
              type="button"
              className="menu-toggle d-xl-none"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <i className="bi bi-list" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}

