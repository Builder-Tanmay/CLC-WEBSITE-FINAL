import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BookingForm from '../components/forms/BookingForm';
import CentresFinder from '../components/ui/CentresFinder';
import { centres } from '../data/centresData';
import Reveal, { SplitText } from '../components/common/Motion';

export default function ContactPage() {
  const [centreFilter, setCentreFilter] = useState('all');

  const filteredCentres =
    centreFilter === 'all'
      ? centres
      : centres.filter((c) => c.category === centreFilter);

  return (
    <main id="main">
      {/* Page hero */}
      <section className="hero hero--page">
        <div className="hero__bg" style={{ top: 0 }} aria-hidden="true">
          <div
            className="hero__bg-img"
            style={{
              backgroundImage: "url('/assets/centre/centre-5.jpg')",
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
            <span aria-current="page">Contact</span>
          </nav>
          <p className="hero__note">Get In Touch</p>
          <h1>
            {'Book an evaluation or consultation'.split(' ').map((w, i) => (
              <React.Fragment key={i}>
                <span className="w" style={{ '--i': i }}>{w}</span>{' '}
              </React.Fragment>
            ))}
          </h1>
          <p className="hero__lead">
            Have questions about your child’s development? Speak with our team or fill out the short form to arrange a clinic visit.
          </p>
          <div className="hero__actions">
            <a href="#contact-form" className="btn btn-clc btn-lg-clc">
              Fill consultation form<i className="bi bi-arrow-down ms-2"></i>
            </a>
            <a
              href="https://wa.me/919004460650?text=Hello%20CLC%20Team,%20I%20would%20like%20to%20inquire%20about%20a%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-clc-outline btn-hero-outline btn-lg-clc"
            >
              <i className="bi bi-whatsapp me-2"></i>Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Contact Details + Dynamic Booking Form */}
      <section id="contact-form" className="section section--white">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-start">
            <Reveal variant="left" className="col-lg-5">
              <div className="section-head mb-0">
                <SplitText text="We're here to help" as="h2" />
                <p>
                  Tell us a little about your child. We will message you on WhatsApp to confirm a time that suits your family.
                </p>
              </div>

              <ul className="contact-list">
                <li>
                  <span className="ico">
                    <i className="bi bi-telephone" aria-hidden="true"></i>
                  </span>
                  <div>
                    <strong>Call us</strong>
                    <a href="tel:+919004460650">+91 90044 60650</a>
                  </div>
                </li>
                <li>
                  <span className="ico">
                    <i className="bi bi-whatsapp" aria-hidden="true"></i>
                  </span>
                  <div>
                    <strong>WhatsApp</strong>
                    <a
                      href="https://wa.me/919004460650"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Message the clinic directly
                    </a>
                  </div>
                </li>
                <li>
                  <span className="ico">
                    <i className="bi bi-clock" aria-hidden="true"></i>
                  </span>
                  <div>
                    <strong>Clinic hours</strong>
                    <span className="v">Monday to Saturday, 9:00 AM – 7:30 PM</span>
                  </div>
                </li>
                <li>
                  <span className="ico">
                    <i className="bi bi-geo-alt" aria-hidden="true"></i>
                  </span>
                  <div>
                    <strong>Head office</strong>
                    <span className="v">
                      Shop No. 4 &amp; 5, Beside CSB Bank, Sai Sthan Apt, Sector 29, Nerul East, Navi Mumbai - 400706
                    </span>
                  </div>
                </li>
              </ul>
            </Reveal>

            <Reveal variant="right" className="col-lg-7">
              <div className="form-card">
                <BookingForm idPrefix="contact-page" withHeading={true} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Centre Locations & Google Maps */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <SplitText text="Centre locations & Google Maps" as="h2" />
            <p>
              Select any of our {centres.length} clinics across Maharashtra to view its address, map and directions.
            </p>
          </Reveal>

          <CentresFinder
            centres={centres}
            filteredCentres={filteredCentres}
            centreFilter={centreFilter}
            onFilterChange={setCentreFilter}
          />
        </div>
      </section>
    </main>
  );
}
