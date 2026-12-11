import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { centres, getMapsUrl } from '../data/centresData';
import { useModal } from '../context/ModalContext';
import Reveal, { SplitText } from '../components/common/Motion';

const filters = [
  { value: 'all', label: 'All Centres' },
  { value: 'Navi Mumbai', label: 'Navi Mumbai' },
  { value: 'Mumbai / Thane', label: 'Mumbai & Thane' },
  { value: 'Other', label: 'Nagpur & Nashik' }
];

const CENTRE_PHOTOS = {
  nerul: { img: '/assets/centre/centre-1.jpg', pos: 'center center' },
  thane: { img: '/assets/centre/centre-2.jpg', pos: 'center center' },
  chembur: { img: '/assets/centre/centre-3.jpg', pos: 'center center' },
  sion: { img: '/assets/centre/centre-4.jpg', pos: 'center center' },
  kharghar: { img: '/assets/centre/centre-5.jpg', pos: 'center center' },
  vashi: { img: '/assets/services/ot-clc.jpg', pos: 'center 20%' },
  ulwe: { img: '/assets/services/sensory-clc.jpg', pos: 'center 20%' },
  nagpur: { img: '/assets/services/speech-clc.jpg', pos: 'center 20%' },
  nashik: { img: '/assets/services/adhd-clc.jpg', pos: 'center 20%' },
};

const CLINIC_GALLERY = [
  {
    src: '/assets/centre/centre-2.jpg',
    title: 'Parent debrief & guidance',
    pos: 'center center',
  },
  {
    src: '/assets/services/sensory-clc.jpg',
    title: 'Sensory-equipped play rooms',
    pos: 'center 20%',
  },
  {
    src: '/assets/centre/centre-4.jpg',
    title: 'Parent workshops & community',
    pos: 'center center',
  },
  {
    src: '/assets/services/ot-clc.jpg',
    title: '1-on-1 occupational therapy',
    pos: 'center 20%',
  },
];

export default function CentresPage() {
  const [centreFilter, setCentreFilter] = useState('all');
  const [openMapId, setOpenMapId] = useState(null);
  const { openBooking, openVideo } = useModal();

  const filteredCentres =
    centreFilter === 'all'
      ? centres
      : centres.filter((centre) => centre.category === centreFilter);

  const cityCount = new Set(centres.map((centre) => centre.area)).size;

  return (
    <main id="main" className="centres-page">
      {/* Page hero */}
      <section className="hero hero--page">
        <div className="hero__bg" style={{ top: 0 }} aria-hidden="true">
          <div
            className="hero__bg-img"
            style={{
              backgroundImage: "url('/assets/centre/clc-centres-hero.jpg')",
              backgroundPosition: 'center 25%',
              backgroundSize: 'cover'
            }}
          ></div>
        </div>
        <div className="hero__shapes" aria-hidden="true">
          <span className="shape shape--1"></span>
          <span className="shape shape--2"></span>
        </div>
        <div className="container position-relative">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right" aria-hidden="true"></i>
            <span aria-current="page">Centres</span>
          </nav>
          <p className="hero__note">
            {centres.length} Centres Across {cityCount} Areas
          </p>
          <h1>
            {'Find a CLC centre near you'.split(' ').map((w, i) => (
              <React.Fragment key={i}>
                <span className="w" style={{ '--i': i }}>{w}</span>{' '}
              </React.Fragment>
            ))}
          </h1>
          <p className="hero__lead">
            View CLC locations, addresses, opening hours and directions across Maharashtra.
          </p>
          <div className="hero__actions">
            <button type="button" className="btn btn-clc btn-lg-clc" onClick={() => openBooking()}>
              Book an evaluation
            </button>
            <a href="#centres-directory" className="btn btn-clc-outline btn-hero-outline btn-lg-clc">
              Browse centres<i className="bi bi-arrow-down"></i>
            </a>
          </div>
        </div>
      </section>

      {/* Inside Our Clinics - Video & Bento Photo Tour */}
      <section className="section section--white">
        <div className="container">
          <Reveal className="section-head">
            <SplitText text="Inside our clinics" as="h2" />
            <p>
              Every CLC centre is designed to feel warm, safe, and sensory-friendly for children and welcoming for parents.
            </p>
          </Reveal>

          <div className="row g-4 align-items-stretch">
            {/* Left: Clinic Session Video */}
            <Reveal variant="left" className="col-lg-6">
              <div className="centre-tour-video-card">
                <button
                  type="button"
                  className="video-thumb"
                  onClick={() => openVideo('D1gxGckdo4c')}
                  aria-label="Play video: Inside a CLC therapy session"
                >
                  <img
                    src="/assets/centre/centre-1.jpg"
                    alt="Children and therapists inside a CLC centre"
                  />
                  <span className="video-thumb__play" aria-hidden="true">
                    <i className="bi bi-play-fill"></i>
                  </span>
                </button>

                <div className="centre-tour-video-card__body">
                  <div>
                    <span className="centre-tour-video-card__tag">Virtual Tour · 2 min</span>
                    <h3>See how a 40-minute session feels</h3>
                    <p>
                      Take a look inside our sensory gyms, speech rooms, and the parent debrief that follows every session.
                    </p>
                  </div>
                  <div className="centre-tour-stats">
                    <div>
                      <strong>{centres.length}</strong>
                      <span>Clinics</span>
                    </div>
                    <div>
                      <strong>{cityCount}</strong>
                      <span>Regions</span>
                    </div>
                    <div>
                      <strong>Mon – Sat</strong>
                      <span>9 AM – 7:30 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right: Bento Photo Grid */}
            <Reveal variant="right" className="col-lg-6">
              <div className="centre-bento-grid">
                {CLINIC_GALLERY.map((item) => (
                  <motion.figure
                    key={item.title}
                    className="centre-bento-item"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      style={{ objectPosition: item.pos }}
                      loading="lazy"
                    />
                    <figcaption>{item.title}</figcaption>
                  </motion.figure>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Centre Directory */}
      <section id="centres-directory" className="centres-directory section">
        <div className="container">
          <Reveal className="section-head mb-4">
            <SplitText text="Our centres" as="h2" />
            <p>
              Filter by region, preview the Google Map right on the card, or book a visit at your preferred clinic.
            </p>
          </Reveal>

          {/* Animated Filter Tabs */}
          <div className="centres-tabs-bar">
            <div className="centres-tabs" role="group" aria-label="Filter centres by location">
              {filters.map((filter) => {
                const isActive = centreFilter === filter.value;
                return (
                  <button
                    key={filter.value}
                    type="button"
                    className={`centres-tab${isActive ? ' is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => setCentreFilter(filter.value)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="centresFilterPill"
                        className="centres-tab__pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="centres-tab__label">
                      {filter.label}
                      {filter.value === 'all' && (
                        <span className="centres-tab__count">{centres.length}</span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="centres-result-count mb-0" aria-live="polite">
              Showing <strong>{filteredCentres.length}</strong>{' '}
              {filteredCentres.length === 1 ? 'centre' : 'centres'}
            </p>
          </div>

          {/* Dynamic Visual Centre Cards */}
          <motion.div className="row g-4 mt-1" layout aria-live="polite">
            <AnimatePresence mode="popLayout">
              {filteredCentres.map((centre, index) => {
                const photo = CENTRE_PHOTOS[centre.id] || {
                  img: '/assets/centre/centre-1.jpg',
                  pos: 'center center'
                };
                const isMapOpen = openMapId === centre.id;
                const embedQuery = encodeURIComponent(
                  centre.mapQuery || `Child Learning Centre ${centre.area}, ${centre.address}`
                );

                return (
                  <motion.div
                    key={centre.id}
                    layout
                    className="col-md-6 col-lg-4"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.3,
                      delay: Math.min(index * 0.04, 0.25),
                      ease: [0.22, 1, 0.36, 1]
                    }}
                  >
                    <article className="centre-visual-card">
                      <div className="centre-visual-card__media">
                        <img
                          src={photo.img}
                          alt={`${centre.name} in ${centre.area}`}
                          style={{ objectPosition: photo.pos }}
                          loading="lazy"
                        />
                        <span className="centre-visual-card__area">{centre.area}</span>
                        {centre.id === 'nerul' && (
                          <span className="centre-visual-card__hq">Head Office</span>
                        )}
                      </div>

                      <div className="centre-visual-card__body">
                        <h3>{centre.name}</h3>
                        <p className="centre-visual-card__addr">
                          <i className="bi bi-geo-alt" aria-hidden="true"></i>
                          <span>{centre.address}</span>
                        </p>

                        <div className="centre-visual-card__meta">
                          <span>
                            <i className="bi bi-clock" aria-hidden="true"></i>
                            {centre.timing}
                          </span>
                          <a href={`tel:${centre.phone.replace(/\s+/g, '')}`}>
                            <i className="bi bi-telephone" aria-hidden="true"></i>
                            {centre.phone}
                          </a>
                        </div>

                        <button
                          type="button"
                          className="centre-visual-card__map-toggle"
                          aria-expanded={isMapOpen}
                          onClick={() => setOpenMapId(isMapOpen ? null : centre.id)}
                        >
                          <span>
                            <i className="bi bi-pin-map me-2" aria-hidden="true"></i>
                            {isMapOpen ? 'Hide map preview' : 'Preview location on map'}
                          </span>
                          <i className={`bi ${isMapOpen ? 'bi-chevron-up' : 'bi-chevron-down'}`} aria-hidden="true"></i>
                        </button>

                        <AnimatePresence initial={false}>
                          {isMapOpen && (
                            <motion.div
                              className="centre-visual-card__map-wrap"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            >
                              <div className="centre-visual-card__map-frame">
                                <iframe
                                  title={`Map of ${centre.name}`}
                                  src={`https://maps.google.com/maps?q=${embedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                                  loading="lazy"
                                  referrerPolicy="no-referrer-when-downgrade"
                                />
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <div className="centre-visual-card__actions">
                          <button
                            type="button"
                            className="btn btn-clc btn-sm"
                            onClick={() => openBooking(centre.name)}
                          >
                            Book visit
                          </button>
                          <a
                            href={getMapsUrl(centre)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-clc-outline btn-sm"
                          >
                            <i className="bi bi-map me-1" aria-hidden="true"></i>
                            Directions
                          </a>
                        </div>
                      </div>
                    </article>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="centres-contact-section">
        <div className="container">
          <Reveal>
            <div className="centres-contact">
              <div className="centres-contact__content">
                <h2>Need help choosing a centre?</h2>
                <p>
                  Ask CLC about locations, appointments and the first visit.
                </p>
              </div>

              <div className="centres-contact__actions">
                <button
                  type="button"
                  className="btn btn-clc"
                  onClick={() => openBooking()}
                >
                  <i className="bi bi-calendar-check me-2"></i>
                  Book Consultation
                </button>

                <a
                  href="https://wa.me/919004460650?text=Hello%2C%20I%20would%20like%20help%20choosing%20a%20CLC%20centre."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn centres-whatsapp-btn"
                >
                  <i className="bi bi-whatsapp me-2"></i>
                  WhatsApp Us
                </a>

                <a
                  href="tel:+919004460650"
                  className="centres-contact__phone"
                >
                  <i className="bi bi-telephone me-2"></i>
                  +91 90044 60650
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
