import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal, { SplitText } from '../components/common/Motion';
import ReviewCard from '../components/ui/ReviewCard';
import { centres, getMapsUrl } from '../data/centresData';
import { reviews } from '../data/reviewsData';

export default function CentreReviewsPage() {
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    document.title = 'Centre Wise Reviews | Child Learning Centre';
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.setAttribute('name', 'description');
      document.head.appendChild(description);
    }
    description.setAttribute('content', 'Browse parent reviews and centre details at Child Learning Centre locations across Maharashtra.');
  }, []);

  const visibleCentres = filter === 'all' ? centres : centres.filter((centre) => centre.id === filter);

  return (
    <main id="main" className="centre-reviews-page">
      <section className="hero hero--page">
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__bg-img" style={{ backgroundImage: "url('/assets/centre/centre-1.jpg')" }}></div>
        </div>
        <div className="hero__shapes" aria-hidden="true">
          <span className="shape shape--1"></span>
          <span className="shape shape--2"></span>
        </div>
        <div className="container position-relative">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right" aria-hidden="true"></i>
            <span aria-current="page">Centre Wise Reviews</span>
          </nav>
          <p className="hero__note">Parent experiences</p>
          <h1>
            {'Read reviews from CLC centres'.split(' ').map((word, i) => (
              <React.Fragment key={i}><span className="w" style={{ '--i': i }}>{word}</span>{' '}</React.Fragment>
            ))}
          </h1>
          <p className="hero__lead">Find a centre and read the parent experiences shared for that location.</p>
          <div className="hero__actions">
            <a href="#reviews-list" className="btn btn-clc btn-lg-clc">Browse reviews</a>
            <Link to="/centres" className="btn btn-clc-outline btn-hero-outline btn-lg-clc">View all centres</Link>
          </div>
        </div>
      </section>

      <section id="reviews-list" className="section">
        <div className="container">
          <Reveal className="section-head">
            <SplitText text="Choose a centre" as="h2" />
            <p>View reviews and visit details for each CLC location.</p>
          </Reveal>
          <div className="filter-bar" role="group" aria-label="Filter reviews by centre">
            <button type="button" className="filter-btn" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All centres</button>
            {centres.map((centre) => (
              <button
                key={centre.id}
                type="button"
                className="filter-btn"
                aria-pressed={filter === centre.id}
                onClick={() => setFilter(centre.id)}
              >
                {centre.area}
              </button>
            ))}
          </div>

          {visibleCentres.map((centre, centreIndex) => {
            const centreReviews = reviews.filter((review) => review.centreId === centre.id);
            return (
              <section id={centre.id} key={centre.id} className="centre-reviews-block">
                <Reveal className="centre-reviews-block__head">
                  <div>
                    <p className="centre-reviews-block__area">{centre.area}</p>
                    <h2>{centre.name}</h2>
                  </div>
                  <div className="centre-reviews-block__actions">
                    <a className="btn btn-clc-outline" href={getMapsUrl(centre)} target="_blank" rel="noopener noreferrer"><i className="bi bi-map"></i>Get directions</a>
                    {centre.phone && <a className="btn btn-clc" href={`tel:${String(centre.phone).replace(/\s+/g, '')}`}><i className="bi bi-telephone"></i>Call</a>}
                  </div>
                </Reveal>
                <p className="centre-reviews-block__address"><i className="bi bi-pin-map-fill" aria-hidden="true"></i>{centre.address}</p>
                {centreReviews.length ? (
                  <div className="row g-4" key={`reviews-${centre.id}`}>
                    {centreReviews.map((review, i) => (
                      <Reveal key={review.id} className="col-md-6 col-lg-4 review-col" delay={(i % 3) * 90}>
                        <ReviewCard review={review} />
                      </Reveal>
                    ))}
                  </div>
                ) : (
                  <Reveal variant="zoom" className="centre-reviews-empty" key={`empty-${centre.id}`}>
                    <i className="bi bi-chat-heart" aria-hidden="true"></i>
                    <h3>Reviews from this centre are coming soon</h3>
                    <p>There are no reviews listed for this centre yet. You can still visit or book an evaluation.</p>
                    <Link className="btn btn-clc" to="/contact">Visit or book</Link>
                  </Reveal>
                )}
              </section>
            );
          })}
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <Reveal variant="zoom" className="cta-band">
            <div className="shape shape--1" aria-hidden="true"></div>
            <h2>Visit the centre that suits your family</h2>
            <p>Choose a location and speak with the CLC team about the next step.</p>
            <Link to="/contact" className="btn btn-clc-outline btn-hero-outline">Contact CLC</Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
