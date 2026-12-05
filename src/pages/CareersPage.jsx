import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Reveal, { SplitText } from '../components/common/Motion';
import Timeline from '../components/ui/Timeline';
import Faq from '../components/ui/Faq';
import { centres } from '../data/centresData';
import {
  CAREERS_WHATSAPP,
  CAREERS_EMAIL,
  careersPaths,
  openRoles,
  joinSections,
  careerSections,
  careersFaqs
} from '../data/careersData';

function cleanPhone(value) {
  let digits = String(value).replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length > 10 && digits.startsWith('0')) digits = digits.slice(1);
  return digits.slice(0, 10);
}

export default function CareersPage() {
  const location = useLocation();
  const [form, setForm] = useState({ name: '', phone: '', track: '', centre: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useEffect(() => {
    document.title = 'Careers at CLC | Child Learning Centre';
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.setAttribute('name', 'description');
      document.head.appendChild(description);
    }
    description.setAttribute('content', 'Explore jobs, observership, internship and career paths with the Child Learning Centre clinical team.');
  }, []);

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) window.requestAnimationFrame(() => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    }
  }, [location.pathname, location.hash]);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[6-9]\d{9}$/.test(form.phone)) next.phone = 'Enter a valid 10-digit mobile number.';
    if (!form.track) next.track = 'Please choose a track.';
    if (!form.centre) next.centre = 'Please choose a preferred centre.';
    return next;
  };

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: name === 'phone' ? cleanPhone(value) : name === 'message' ? value.slice(0, 300) : value
    }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      document.getElementById(`careers-${first}`)?.focus();
      return;
    }
    const lines = [
      'Hello CLC Team,',
      '',
      'I would like to make a careers enquiry.',
      '',
      `Name: ${form.name.trim()}`,
      `Mobile: +91 ${form.phone}`,
      `Track: ${form.track}`,
      `Preferred centre: ${form.centre}`,
      form.message.trim() ? `Message: ${form.message.trim()}` : null
    ].filter(Boolean);
    const url = `https://wa.me/${CAREERS_WHATSAPP.replace(/\D/g, '')}?text=${encodeURIComponent(lines.join('\n'))}`;
    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <main id="main" className="careers-page">
      <section className="hero hero--page">
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__bg-img" style={{ backgroundImage: "url('/assets/centre/centre-2.jpg')" }}></div>
        </div>
        <div className="hero__shapes" aria-hidden="true">
          <span className="shape shape--1"></span>
          <span className="shape shape--2"></span>
        </div>
        <div className="container position-relative">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right" aria-hidden="true"></i>
            <span aria-current="page">Careers</span>
          </nav>
          <p className="hero__note">Careers at CLC</p>
          <h1>
            {'Build a thoughtful career around children and families'.split(' ').map((word, i) => (
              <React.Fragment key={i}><span className="w" style={{ '--i': i }}>{word}</span>{' '}</React.Fragment>
            ))}
          </h1>
          <p className="hero__lead">Explore opportunities to learn, apply, observe or contribute to multidisciplinary child development care.</p>
          <div className="hero__actions">
            <a href="#apply-job" className="btn btn-clc btn-lg-clc">Explore opportunities</a>
            <a href="#careers-form" className="btn btn-clc-outline btn-hero-outline btn-lg-clc">Start an application</a>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <Reveal className="section-head">
            <SplitText text="Choose your path" as="h2" />
            <p>See the route that best matches your interest or current stage.</p>
          </Reveal>
          <div className="row g-4">
            {careersPaths.map((path, i) => (
              <Reveal key={path.id} className="col-md-6 col-lg-4" delay={(i % 3) * 90}>
                <a className="concern" href={`#${path.id}`}>
                  <span className="concern__ico"><i className={`bi ${path.icon}`} aria-hidden="true"></i></span>
                  <span className="concern__body"><strong>{path.title}</strong><span>{path.description}</span></span>
                  <i className="bi bi-arrow-right concern__go" aria-hidden="true"></i>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {joinSections.map((section, index) => (
        <section id={section.id} key={section.id} className={`section${index % 2 ? ' section--white' : ''}`}>
          <div className="container">
            <Reveal className="section-head">
              <SplitText text={section.title} as="h2" />
              <p>{section.intro}</p>
            </Reveal>
            <div className="row g-4 g-lg-5 align-items-start">
              <Reveal variant="left" className="col-lg-5">
                <ul className="tick-list">
                  <li><strong>Who it is for</strong><br />{section.forWho}</li>
                  <li><strong>What to expect</strong><br />{section.expect}</li>
                </ul>
                {section.id === 'apply-job' && (
                  <div className="careers-open-roles">
                    {openRoles.length ? openRoles.map((role) => (
                      <article className="tile careers-role" key={role.title}>
                        <div className="tile__body">
                          <h3>{role.title}</h3>
                          <p className="tile__role">{role.location}</p>
                          <p>{role.description}</p>
                        </div>
                      </article>
                    )) : (
                      <article className="tile careers-role">
                        <div className="tile__body"><h3>Open roles</h3><p>Confirmed open roles will appear here. For now, you can send a general application.</p></div>
                      </article>
                    )}
                  </div>
                )}
                <a href="#careers-form" className="btn btn-clc mt-3">Apply</a>
              </Reveal>
              <Reveal variant="right" className="col-lg-7">
                <Timeline items={section.process} />
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      {careerSections.map((section, index) => (
        <section id={section.id} key={section.id} className={`section${(index + 1) % 2 ? ' section--white' : ''}`}>
          <div className="container">
            <Reveal className="section-head">
              <SplitText text={section.title} as="h2" />
              <p>{section.intro}</p>
            </Reveal>
            <div className="row align-items-center g-4 g-lg-5">
              <Reveal variant={index % 2 ? 'right' : 'left'} className={`col-lg-6${index % 2 ? ' order-lg-2' : ''}`}>
                <div className="about-wrap">
                  <div className="about-frame">
                    <img src={section.image} alt={section.imageAlt} loading="lazy" decoding="async" />
                  </div>
                </div>
              </Reveal>
              <Reveal variant={index % 2 ? 'left' : 'right'} className="col-lg-6 about-copy">
                <h3>What the work involves</h3>
                <p>{section.involves}</p>
                <h3>Skills and qualifications</h3>
                <p>{section.skills}</p>
                <div className="chips" aria-label="Kinds of roles">
                  {section.roles.map((role) => <span key={role}><i className="bi bi-check2" aria-hidden="true"></i>{role}</span>)}
                </div>
                <a href="#careers-form" className="btn btn-clc mt-4">{section.action}</a>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <section id="careers-form" className="section section--white">
        <div className="container">
          <Reveal className="section-head">
            <SplitText text="Send a careers enquiry" as="h2" />
            <p>This opens WhatsApp with your details filled in. Nothing is sent until you press Send.</p>
          </Reveal>
          <Reveal variant="zoom" className="form-card careers-form-card">
            {submitted ? (
              <div className="enquiry-done" role="status">
                <h3>Your careers enquiry is ready.</h3>
                <p>WhatsApp should have opened with your details. Press Send there to share the enquiry with CLC.</p>
                <div className="btns">
                  <a className="btn btn-clc" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><i className="bi bi-whatsapp"></i>Open WhatsApp again</a>
                  {CAREERS_EMAIL && <a className="btn btn-clc-outline" href={`mailto:${CAREERS_EMAIL}`}><i className="bi bi-envelope"></i>Email</a>}
                  <button type="button" className="link-btn" onClick={() => setSubmitted(false)}>Send another enquiry</button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="enquiry__grid">
                  <div className={`field ${errors.name ? 'has-error' : ''}`}>
                    <label htmlFor="careers-name">Name</label>
                    <input id="careers-name" name="name" type="text" autoComplete="name" value={form.name} onChange={update} aria-invalid={!!errors.name} required />
                    {errors.name && <p className="field__err" role="alert">{errors.name}</p>}
                  </div>
                  <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                    <label htmlFor="careers-phone">Mobile number</label>
                    <div className="phone-wrap">
                      <span className="prefix" aria-hidden="true">+91</span>
                      <input id="careers-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" value={form.phone} onChange={update} aria-invalid={!!errors.phone} required />
                    </div>
                    {errors.phone && <p className="field__err" role="alert">{errors.phone}</p>}
                  </div>
                  <fieldset className={`field field--full ${errors.track ? 'has-error' : ''}`}>
                    <legend>Track</legend>
                    <div className="chips">
                      {careersPaths.map((path) => (
                        <label className="chip" key={path.id}>
                          <input id={path.id === careersPaths[0].id ? 'careers-track' : undefined} type="radio" name="track" value={path.title} checked={form.track === path.title} onChange={update} />
                          <span>{path.title}</span>
                        </label>
                      ))}
                    </div>
                    {errors.track && <p id="careers-track-error" className="field__err" role="alert">{errors.track}</p>}
                  </fieldset>
                  <div className={`field ${errors.centre ? 'has-error' : ''}`}>
                    <label htmlFor="careers-centre">Preferred centre</label>
                    <select id="careers-centre" name="centre" value={form.centre} onChange={update} aria-invalid={!!errors.centre} required>
                      <option value="">Select centre</option>
                      {centres.map((centre) => <option key={centre.id} value={centre.name}>{centre.name}</option>)}
                    </select>
                    {errors.centre && <p className="field__err" role="alert">{errors.centre}</p>}
                  </div>
                  <div className="field">
                    <label htmlFor="careers-message">Short message <span className="opt">(optional)</span><span className="field__count">{form.message.length}/300</span></label>
                    <textarea id="careers-message" name="message" maxLength={300} value={form.message} onChange={update} />
                  </div>
                </div>
                <div className="enquiry__submit">
                  <button type="submit" className="btn btn-clc"><i className="bi bi-whatsapp"></i>Send enquiry on WhatsApp</button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head"><SplitText text="Careers questions" as="h2" /></Reveal>
          <Reveal variant="up"><Faq items={careersFaqs} /></Reveal>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <Reveal variant="zoom" className="cta-band">
            <div className="shape shape--1" aria-hidden="true"></div>
            <h2>Interested in joining CLC?</h2>
            <p>Share your interest and preferred track. The CLC team can guide you to the most relevant next step.</p>
            <a href="#careers-form" className="btn btn-clc-outline btn-hero-outline">Start an enquiry</a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
