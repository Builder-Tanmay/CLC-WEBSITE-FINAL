import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useModal } from '../context/ModalContext';
import { services, treatmentModels, programCategories } from '../data/servicesData';
import Reveal, { SplitText } from '../components/common/Motion';

const CATEGORY_VISUALS = {
  learning: {
    img: '/assets/services/adhd-clc.jpg',
    alt: 'Child engaged in structured learning and cognitive development at CLC',
  },
  behavioural: {
    img: '/assets/team/clc-play-therapy.jpg',
    alt: 'Therapist guiding play-based emotional and behavioural development at CLC',
  },
  autism: {
    img: '/assets/services/sensory-clc.jpg',
    alt: 'Sensory-friendly therapy session supporting autism development at CLC',
  },
};

export default function ServicesPage() {
  const { openBooking } = useModal();
  const [activeCategory, setActiveCategory] = useState('learning');
  const [expandedService, setExpandedService] = useState(null);

  const currentCategory =
    programCategories.find((cat) => cat.id === activeCategory) || programCategories[0];
  const categoryVisual = CATEGORY_VISUALS[currentCategory.id] || CATEGORY_VISUALS.learning;

  return (
    <main id="main">
      {/* Page hero */}
      <section className="hero hero--page">
        <div className="hero__bg" style={{ top: 0 }} aria-hidden="true">
          <div
            className="hero__bg-img"
            style={{
              backgroundImage: "url('/assets/centre/centre-3.jpg')",
              backgroundPosition: 'center center',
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
            <span aria-current="page">Services</span>
          </nav>
          <p className="hero__note">Services &amp; Specialised Programs</p>
          <h1>
            {'Child development services at CLC'.split(' ').map((w, i) => (
              <React.Fragment key={i}>
                <span className="w" style={{ '--i': i }}>{w}</span>{' '}
              </React.Fragment>
            ))}
          </h1>
          <p className="hero__lead">
            Tailored occupational therapy, speech, sensory and autism programs for every child.
          </p>
          <div className="hero__actions">
            <button type="button" className="btn btn-clc btn-lg-clc" onClick={() => openBooking()}>
              Book an evaluation
            </button>
            <a href="#programs" className="btn btn-clc-outline btn-hero-outline btn-lg-clc">
              Explore programs<i className="bi bi-arrow-down"></i>
            </a>
          </div>
        </div>
      </section>

      {/* Core Clinical Therapies - Visual 2x2 Photo Grid */}
      <section id="therapies" className="section section--white">
        <div className="container">
          <Reveal className="section-head">
            <SplitText text="Core Clinical Therapies" as="h2" />
            <p>
              One-on-one clinical therapy sessions led by certified specialists, tailored around play and everyday goals.
            </p>
          </Reveal>

          <div className="row g-4">
            {services.map((service, index) => {
              const isExpanded = expandedService === service.id;
              return (
                <Reveal key={service.id} className="col-md-6" delay={index * 70}>
                  <motion.article
                    className="therapy-visual-card"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="therapy-visual-card__media">
                      <img
                        src={service.img}
                        alt={service.title}
                        style={{ objectPosition: 'center 20%' }}
                        loading="lazy"
                      />
                      <span className="therapy-visual-card__pill">{service.concern}</span>
                    </div>

                    <div className="therapy-visual-card__body">
                      <h3>{service.title}</h3>
                      <p className="therapy-visual-card__desc">{service.desc}</p>

                      <button
                        type="button"
                        className="therapy-visual-card__toggle"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedService(isExpanded ? null : service.id)}
                      >
                        <span>{isExpanded ? 'Hide focus areas' : 'View focus areas & who it’s for'}</span>
                        <i className={`bi ${isExpanded ? 'bi-chevron-up' : 'bi-chevron-down'}`} aria-hidden="true"></i>
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            className="therapy-visual-card__details"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <div className="therapy-visual-card__details-inner">
                              <p className="therapy-visual-card__who">
                                <strong>Who is this for?</strong> {service.whoIsItFor}
                              </p>
                              {service.benefits && (
                                <ul className="tick-list mt-2 mb-0">
                                  {service.benefits.map((b, i) => (
                                    <li key={i}>{b}</li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="therapy-visual-card__actions">
                        <button
                          type="button"
                          className="btn btn-clc btn-sm"
                          onClick={() => openBooking(service.concern)}
                        >
                          <i className="bi bi-calendar-check me-2" aria-hidden="true"></i>
                          Book session
                        </button>
                        <a
                          href={`https://wa.me/919004460650?text=${encodeURIComponent(
                            `Hello CLC Team, I am interested in inquiring about ${service.title}.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-clc-outline btn-sm"
                        >
                          <i className="bi bi-whatsapp me-2" aria-hidden="true"></i>Ask on WhatsApp
                        </a>
                      </div>
                    </div>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Specialised Models of Treatment - Bento Grid */}
      <section id="models" className="section">
        <div className="container">
          <Reveal className="section-head">
            <SplitText text="Our Specialised Models of Treatment" as="h2" />
            <p>
              How our multidisciplinary teams evaluate, plan and deliver joined-up care for every child.
            </p>
          </Reveal>

          <div className="row g-4">
            {treatmentModels.map((model, idx) => (
              <Reveal key={model.id} className="col-md-6 col-lg-3" delay={idx * 70}>
                <motion.article
                  className="bento-model-card"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="bento-model-card__top">
                    <span className="bento-model-card__ico">
                      <i className={`bi ${model.icon}`} aria-hidden="true"></i>
                    </span>
                    <span className="bento-model-card__num" aria-hidden="true">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3>{model.title}</h3>
                  <p>{model.desc}</p>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Specialised Programs - Animated Tabs + Visual Spotlight */}
      <section id="programs" className="section section--white">
        <div className="container">
          <Reveal className="section-head mb-4">
            <SplitText text="Our Specialised Programs" as="h2" />
            <p>
              Choose a focus area below to explore targeted learning, behavioural, and autism support programs.
            </p>
          </Reveal>

          {/* Aceternity-style Animated Pill Tabs */}
          <div className="program-tabs" role="tablist" aria-label="Specialised program categories">
            {programCategories.map((cat) => {
              const isActive = cat.id === currentCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`program-tab${isActive ? ' is-active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="serviceProgramTabPill"
                      className="program-tab__pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="program-tab__label">
                    <span className="program-tab__code">{cat.code}</span>
                    {cat.title}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentCategory.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Visual Category Spotlight Banner */}
              <div className="program-spotlight">
                <div className="program-spotlight__media">
                  <img
                    src={categoryVisual.img}
                    alt={categoryVisual.alt}
                    style={{ objectPosition: 'center 25%' }}
                  />
                </div>
                <div className="program-spotlight__body">
                  <span className={`badge ${currentCategory.badgeClass} px-3 py-2 rounded-pill fw-bold mb-2 d-inline-block`}>
                    Category {currentCategory.code} · {currentCategory.programs.length} Programs
                  </span>
                  <h3>{currentCategory.title}</h3>
                  <p>{currentCategory.subtitle}</p>
                  <button
                    type="button"
                    className="btn btn-clc btn-sm"
                    onClick={() => openBooking(currentCategory.concern)}
                  >
                    Enquire about {currentCategory.title}
                  </button>
                </div>
              </div>

              {/* Compact Program Cards */}
              <div className="row g-3 mt-1">
                {currentCategory.programs.map((program, idx) => (
                  <motion.div
                    key={program.title}
                    className="col-md-6 col-lg-4"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: Math.min(idx * 0.035, 0.25),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <article className="program-mini-card">
                      <h4>{program.title}</h4>
                      <p>{program.desc}</p>
                      <div className="program-mini-card__actions">
                        <button
                          type="button"
                          className="link-btn"
                          onClick={() => openBooking(currentCategory.concern)}
                        >
                          Enquire
                        </button>
                        <a
                          href={`https://wa.me/919004460650?text=${encodeURIComponent(
                            `Hello CLC Team, I would like to know more about the ${program.title} program.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="program-mini-card__wa"
                        >
                          <i className="bi bi-whatsapp" aria-hidden="true"></i>
                          WhatsApp
                        </a>
                      </div>
                    </article>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Therapy Session Details Banner */}
      <section className="section">
        <div className="container">
          <Reveal variant="zoom">
            <div className="row justify-content-center text-center">
              <div className="col-lg-8">
                <div className="process-aside py-4 px-4">
                  <h3 className="h4 mb-2">Need guidance on which program is right?</h3>
                  <p className="text-muted mb-3">
                    Every child develops on their own timeline. During your initial evaluation, our multidisciplinary team assesses your child across motor, speech, learning, behavioural and sensory domains to suggest the ideal plan.
                  </p>
                  <button
                    type="button"
                    className="btn btn-clc"
                    onClick={() => openBooking('General Screening')}
                  >
                    Book a comprehensive evaluation
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
