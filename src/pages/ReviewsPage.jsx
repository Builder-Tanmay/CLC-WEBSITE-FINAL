import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { reviews, statsData, parentVideoReviews } from '../data/reviewsData';
import { centres, getMapsUrl } from '../data/centresData';
import ReviewCard from '../components/ui/ReviewCard';
import ParentVideosMarquee from '../components/ui/ParentVideosMarquee';
import StatsCounter from '../components/ui/StatsCounter';
import Reveal, { SplitText } from '../components/common/Motion';
import { useModal } from '../context/ModalContext';

const CENTRE_FILTERS = [
  { value: 'all', label: 'All Centres' },
  { value: 'Navi Mumbai', label: 'Navi Mumbai' },
  { value: 'Mumbai / Thane', label: 'Mumbai & Thane' },
  { value: 'Other', label: 'Nagpur & Nashik' },
];

export default function ReviewsPage() {
  const { openBooking } = useModal();
  const [areaFilter, setAreaFilter] = useState('all');

  const filteredCentres =
    areaFilter === 'all'
      ? centres
      : centres.filter((c) => c.category === areaFilter);

  return (
    <main id="main">
      {/* Page hero */}
      <section className="hero hero--page">
        <div className="hero__bg" style={{ top: 0 }} aria-hidden="true">
          <div
            className="hero__bg-img"
            style={{
              backgroundImage: "url('/assets/reviews/reviews-hero.jpg')",
              backgroundPosition: 'center 30%',
              backgroundSize: 'cover',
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
            <span aria-current="page">Reviews</span>
          </nav>
          <p className="hero__note">Reviews &amp; Parent Stories</p>
          <h1>
            {'Stories of growth, confidence and milestones'.split(' ').map((w, i) => (
              <React.Fragment key={i}>
                <span className="w" style={{ '--i': i }}>{w}</span>{' '}
              </React.Fragment>
            ))}
          </h1>
          <p className="hero__lead">
            Watch real parent reflections and explore verified Google reviews across our {centres.length} Maharashtra centres.
          </p>
          <div className="hero__actions">
            <a href="#video-stories" className="btn btn-clc btn-lg-clc">
              Watch parent stories<i className="bi bi-arrow-down ms-2"></i>
            </a>
            <button
              type="button"
              className="btn btn-clc-outline btn-hero-outline btn-lg-clc"
              onClick={() => openBooking()}
            >
              Book an evaluation
            </button>
          </div>
        </div>
      </section>

      {/* Stats Ribbon */}
      {statsData.length > 0 && (
        <div className="stats-wrap">
          <div className="container">
            <Reveal variant="zoom">
              <dl className="stats">
                {statsData.map((stat, i) => (
                  <div key={i}>
                    <StatsCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals || 0}
                      isFormatted={stat.isFormatted}
                    />
                    <dd>{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      )}

      {/* Parent Video Stories */}
      <section id="video-stories" className="section section--white">
        <div className="container">
          <Reveal className="section-head">
            <SplitText text="What parents say" as="h2" />
            <p>
              Real families sharing their child’s progress with speech, sensory integration, occupational therapy and school readiness.
            </p>
          </Reveal>
        </div>
        <ParentVideosMarquee items={parentVideoReviews} />
      </section>

      {/* Written Parent Testimonials (if populated) */}
      {reviews.length > 0 && (
        <section id="parent-testimonials" className="section">
          <div className="container">
            <Reveal className="section-head">
              <SplitText text="Written family reflections" as="h2" />
              <p>Words from families across our Maharashtra centres.</p>
            </Reveal>
            <div className="row g-4">
              {reviews.map((rev, i) => (
                <Reveal key={rev.id} className="col-md-6 col-lg-4" delay={i * 70}>
                  <ReviewCard review={rev} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Google Reviews by Centre */}
      <section id="google-reviews" className="section">
        <div className="container">
          <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
            <Reveal className="section-head mb-0">
              <SplitText text="Verified Google reviews by centre" as="h2" />
              <p>
                Filter by region to read verified parent feedback on Google Maps for each CLC clinic.
              </p>
            </Reveal>

            <div className="centres-tabs" role="group" aria-label="Filter centres for Google reviews">
              {CENTRE_FILTERS.map((filter) => {
                const isActive = areaFilter === filter.value;
                return (
                  <button
                    key={filter.value}
                    type="button"
                    className={`centres-tab${isActive ? ' is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => setAreaFilter(filter.value)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="reviewsCentreFilterPill"
                        className="centres-tab__pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="centres-tab__label">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div className="row g-3" layout aria-live="polite">
            <AnimatePresence mode="popLayout">
              {filteredCentres.map((centre, idx) => (
                <motion.div
                  key={centre.id}
                  layout
                  className="col-sm-6 col-lg-4"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.25,
                    delay: Math.min(idx * 0.03, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <article className="tile p-4 h-100 d-flex flex-column">
                    <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
                      <span className="badge bg-danger-subtle text-danger rounded-pill fw-bold">
                        {centre.area}
                      </span>
                      <span className="text-warning small" aria-label="Google Maps reviews">
                        <i className="bi bi-star-fill me-1"></i>
                        <i className="bi bi-star-fill me-1"></i>
                        <i className="bi bi-star-fill me-1"></i>
                        <i className="bi bi-star-fill me-1"></i>
                        <i className="bi bi-star-fill"></i>
                      </span>
                    </div>

                    <h3 className="h5 mb-1">{centre.name}</h3>
                    <p className="small text-muted mb-3 flex-grow-1">{centre.address}</p>

                    <div className="d-flex flex-wrap gap-2 pt-2 border-top">
                      <a
                        href={getMapsUrl(centre)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-clc-outline btn-sm flex-grow-1"
                      >
                        <i className="bi bi-google me-1" aria-hidden="true"></i>
                        Read on Google
                      </a>
                      <button
                        type="button"
                        className="btn btn-clc btn-sm"
                        onClick={() => openBooking(centre.name)}
                      >
                        Book visit
                      </button>
                    </div>
                  </article>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <Reveal className="mt-5">
            <div className="centres-contact">
              <div className="centres-contact__content">
                <h2>Want to explore centre-wise parent stories?</h2>
                <p>
                  Visit our dedicated centre reviews directory or schedule an evaluation for your child.
                </p>
              </div>
              <div className="centres-contact__actions">
                <Link to="/centre-reviews" className="btn btn-clc-outline">
                  Centre Wise Reviews
                </Link>
                <button
                  type="button"
                  className="btn btn-clc"
                  onClick={() => openBooking()}
                >
                  Book a Consultation
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
