import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { CONCERNS, TIMES, CENTRE_OPTIONS } from '../../data/servicesData';

const WHATSAPP_NUMBER = '919004460650';

const CONCERN_ICONS = {
  'Occupational therapy': 'bi-hand-index-thumb',
  'Speech & language': 'bi-chat-heart',
  'Sensory integration': 'bi-stars',
  'ADHD & attention': 'bi-lightning-charge',
  'Not sure yet': 'bi-compass',
};

function cleanPhone(value) {
  let d = value.replace(/\D/g, '');
  if (d.length > 10 && d.indexOf('91') === 0) d = d.slice(2);
  if (d.length > 10 && d.charAt(0) === '0') d = d.slice(1);
  return d.slice(0, 10);
}

export default function BookingForm({
  idPrefix = 'form',
  withHeading = false,
  showBanner = true,
  initialConcern = '',
  onSubmitted
}) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    child: '',
    age: '',
    centre: '',
    time: 'Anytime',
    concerns: initialConcern ? [initialConcern] : [],
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState('');

  useEffect(() => {
    if (initialConcern) {
      setFormData((prev) => ({
        ...prev,
        concerns: prev.concerns.includes(initialConcern)
          ? prev.concerns
          : [...prev.concerns, initialConcern]
      }));
    }
  }, [initialConcern]);

  const completedSteps = useMemo(() => {
    let count = 0;
    if (formData.name.trim().length >= 2) count += 1;
    if (/^[6-9]\d{9}$/.test(formData.phone)) count += 1;
    if (formData.age) count += 1;
    if (formData.centre) count += 1;
    if (formData.concerns.length > 0) count += 1;
    return count;
  }, [formData]);

  const progressPct = Math.round((completedSteps / 5) * 100);

  const validate = (data = formData) => {
    const newErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      newErrors.name = 'Please enter your name.';
    }
    if (!/^[6-9]\d{9}$/.test(data.phone)) {
      newErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!data.age) {
      newErrors.age = "Please choose your child's age.";
    }
    if (!data.centre) {
      newErrors.centre = 'Please choose a centre.';
    }
    if (!data.concerns.length) {
      newErrors.concern = 'Choose at least one, or "Not sure yet".';
    }
    return newErrors;
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const errs = validate();
    setErrors((prev) => ({ ...prev, [field]: errs[field] || '' }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const sanitized = cleanPhone(value);
      setFormData((prev) => ({ ...prev, phone: sanitized }));
    } else if (name === 'message') {
      setFormData((prev) => ({ ...prev, message: value.slice(0, 300) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (touched[name]) {
      const updated = { ...formData, [name]: name === 'phone' ? cleanPhone(value) : value };
      const errs = validate(updated);
      setErrors((prev) => ({ ...prev, [name]: errs[name] || '' }));
    }
  };

  const handleConcernToggle = (val) => {
    setTouched((prev) => ({ ...prev, concern: true }));
    setFormData((prev) => {
      const current = prev.concerns;
      const updated = current.includes(val)
        ? current.filter((c) => c !== val)
        : [...current, val];

      const errs = validate({ ...prev, concerns: updated });
      setErrors((e) => ({ ...e, concern: errs.concern || '' }));
      return { ...prev, concerns: updated };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      name: true,
      phone: true,
      age: true,
      centre: true,
      concern: true
    });

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      const firstField = Object.keys(newErrors)[0];
      const targetEl = document.getElementById(`${idPrefix}-${firstField}`);
      if (targetEl) targetEl.focus();
      return;
    }

    setIsLoading(true);

    const lines = [
      'Hello CLC Team,',
      '',
      'I would like to book an evaluation for my child.',
      '',
      `Parent / guardian: ${formData.name.trim()}`,
      `Mobile: +91 ${formData.phone}`,
      formData.child.trim() ? `Child's name: ${formData.child.trim()}` : null,
      `Child's age: ${formData.age}`,
      `Preferred centre: ${formData.centre}`,
      `Looking for help with: ${formData.concerns.join(', ')}`,
      `Best time to call: ${formData.time}`,
      formData.message.trim() ? `Note: ${formData.message.trim()}` : null
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    setWhatsAppUrl(url);

    window.open(url, '_blank', 'noopener,noreferrer');

    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      if (onSubmitted) onSubmitted();
    }, 700);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      child: '',
      age: '',
      centre: '',
      time: 'Anytime',
      concerns: [],
      message: ''
    });
    setErrors({});
    setTouched({});
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    const firstName = formData.name.trim().split(/\s+/)[0] || 'there';
    return (
      <motion.div
        className="enquiry-done"
        tabIndex="-1"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg viewBox="0 0 84 84" aria-hidden="true">
          <circle cx="42" cy="42" r="36"></circle>
          <path d="M26 43l11 11 21-23"></path>
        </svg>
        <h3>Your message is ready, {firstName}.</h3>
        <p>
          WhatsApp should have opened with your details. Press <strong>Send</strong> there to share the message with CLC.
        </p>
        <div className="btns">
          <a className="btn btn-clc" href={whatsAppUrl} target="_blank" rel="noopener noreferrer">
            <i className="bi bi-whatsapp"></i>Open WhatsApp again
          </a>
          <a className="btn btn-clc-outline" href="tel:+919004460650">
            <i className="bi bi-telephone"></i>Call instead
          </a>
        </div>
        <button type="button" className="link-btn again" onClick={handleReset}>
          Send another enquiry
        </button>
      </motion.div>
    );
  }

  return (
    <div className="enquiry-wrap" id={`${idPrefix}-wrap`}>
      {showBanner && (
        <div className="booking-banner">
          <div className="booking-banner__brand">
            <div className="booking-banner__logo-wrap">
              <img
                src="/assets/logo/clc-logo.png"
                alt="Child Learning Centre logo"
                className="booking-banner__logo"
              />
            </div>
            <div>
              {withHeading ? (
                <h3 className="booking-banner__title">Tell us about your child</h3>
              ) : (
                <strong className="booking-banner__title">Child Learning Centre</strong>
              )}
              <p className="booking-banner__sub">
                40-minute play-based evaluation · 9 clinics across Maharashtra
              </p>
            </div>
          </div>

          <div className="booking-banner__gallery" aria-hidden="true">
            <img src="/assets/centre/centre-1.jpg" alt="" className="booking-banner__thumb" />
            <img src="/assets/services/sensory.jpg" alt="" className="booking-banner__thumb" />
            <img src="/assets/services/speech.jpg" alt="" className="booking-banner__thumb" />
          </div>
        </div>
      )}

      {/* Dynamic form completion bar */}
      <div className="booking-progress">
        <div className="booking-progress__meta">
          <span>Takes about a minute</span>
          <strong>
            {completedSteps}/5 completed
          </strong>
        </div>
        <div className="booking-progress__track" aria-hidden="true">
          <motion.div
            className="booking-progress__fill"
            initial={{ width: 0 }}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      <form className="enquiry" onSubmit={handleSubmit} noValidate>
        <div className="enquiry__grid">
          {/* Parent Name */}
          <div className={`field ${errors.name ? 'has-error' : touched.name ? 'is-valid' : ''}`}>
            <label htmlFor={`${idPrefix}-name`}>
              <i className="bi bi-person field__ico" aria-hidden="true"></i>
              Your name
            </label>
            <input
              type="text"
              id={`${idPrefix}-name`}
              name="name"
              autoComplete="name"
              placeholder="Parent or guardian"
              value={formData.name}
              onChange={handleChange}
              onBlur={() => handleBlur('name')}
              aria-invalid={!!errors.name}
              required
            />
            {errors.name && <p className="field__err" role="alert">{errors.name}</p>}
          </div>

          {/* Mobile Number */}
          <div className={`field ${errors.phone ? 'has-error' : touched.phone ? 'is-valid' : ''}`}>
            <label htmlFor={`${idPrefix}-phone`}>
              <i className="bi bi-phone field__ico" aria-hidden="true"></i>
              Mobile number
            </label>
            <div className="phone-wrap">
              <span className="prefix" aria-hidden="true">+91</span>
              <input
                type="tel"
                id={`${idPrefix}-phone`}
                name="phone"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="98200 12345"
                value={formData.phone}
                onChange={handleChange}
                onBlur={() => handleBlur('phone')}
                aria-invalid={!!errors.phone}
                required
              />
            </div>
            {errors.phone && <p className="field__err" role="alert">{errors.phone}</p>}
          </div>

          {/* Child Name (Optional) */}
          <div className="field">
            <label htmlFor={`${idPrefix}-child`}>
              <i className="bi bi-emoji-smile field__ico" aria-hidden="true"></i>
              Child&apos;s first name <span className="opt">(optional)</span>
            </label>
            <input
              type="text"
              id={`${idPrefix}-child`}
              name="child"
              autoComplete="off"
              placeholder="e.g. Aarav"
              value={formData.child}
              onChange={handleChange}
            />
          </div>

          {/* Child Age */}
          <div className={`field ${errors.age ? 'has-error' : touched.age ? 'is-valid' : ''}`}>
            <label htmlFor={`${idPrefix}-age`}>
              <i className="bi bi-calendar2-heart field__ico" aria-hidden="true"></i>
              Child&apos;s age
            </label>
            <select
              id={`${idPrefix}-age`}
              name="age"
              value={formData.age}
              onChange={handleChange}
              onBlur={() => handleBlur('age')}
              aria-invalid={!!errors.age}
              required
            >
              <option value="">Select age</option>
              <option value="Under 2 years">Under 2 years</option>
              <option value="2 – 4 years">2 – 4 years</option>
              <option value="5 – 7 years">5 – 7 years</option>
              <option value="8 – 12 years">8 – 12 years</option>
            </select>
            {errors.age && <p className="field__err" role="alert">{errors.age}</p>}
          </div>

          {/* Preferred Centre */}
          <div className={`field ${errors.centre ? 'has-error' : touched.centre ? 'is-valid' : ''}`}>
            <label htmlFor={`${idPrefix}-centre`}>
              <i className="bi bi-geo-alt field__ico" aria-hidden="true"></i>
              Preferred centre
            </label>
            <select
              id={`${idPrefix}-centre`}
              name="centre"
              value={formData.centre}
              onChange={handleChange}
              onBlur={() => handleBlur('centre')}
              aria-invalid={!!errors.centre}
              required
            >
              <option value="">Select centre</option>
              {CENTRE_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}{c === 'Nerul' ? ' (head office)' : ''}
                </option>
              ))}
            </select>
            {errors.centre && <p className="field__err" role="alert">{errors.centre}</p>}
          </div>

          {/* Best Time to Call */}
          <div className="field">
            <label htmlFor={`${idPrefix}-time`}>
              <i className="bi bi-clock field__ico" aria-hidden="true"></i>
              Best time to call
            </label>
            <select
              id={`${idPrefix}-time`}
              name="time"
              value={formData.time}
              onChange={handleChange}
            >
              {TIMES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          {/* Concerns Checkbox Chips */}
          <fieldset className={`field field--full ${errors.concern ? 'has-error' : ''}`}>
            <legend>What would you like help with?</legend>
            <div className="chips">
              {CONCERNS.map((c) => {
                const checked = formData.concerns.includes(c.value);
                const ico = CONCERN_ICONS[c.value] || 'bi-check2-circle';
                return (
                  <motion.label
                    key={c.value}
                    className="chip"
                    whileTap={{ scale: 0.96 }}
                  >
                    <input
                      type="checkbox"
                      name="concern"
                      value={c.value}
                      checked={checked}
                      onChange={() => handleConcernToggle(c.value)}
                    />
                    <span>
                      <i className={`bi ${ico} me-1`} aria-hidden="true"></i>
                      {c.label}
                    </span>
                  </motion.label>
                );
              })}
            </div>
            {errors.concern && <p className="field__err" role="alert">{errors.concern}</p>}
          </fieldset>

          {/* Message Textarea */}
          <div className="field field--full">
            <label htmlFor={`${idPrefix}-msg`}>
              <i className="bi bi-chat-left-text field__ico" aria-hidden="true"></i>
              Anything else we should know? <span className="opt">(optional)</span>
              <span className="field__count">{formData.message.length}/300</span>
            </label>
            <textarea
              id={`${idPrefix}-msg`}
              name="message"
              maxLength={300}
              placeholder="Any notes about your child's routine, school, or comfort..."
              value={formData.message}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="enquiry__submit">
          <motion.button
            type="submit"
            className={`btn btn-clc ${isLoading ? 'is-loading' : ''}`}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.985 }}
          >
            <span className="btn__label">
              <i className="bi bi-whatsapp"></i> Submit &amp; Send on WhatsApp
            </span>
            <span className="btn__spin" aria-hidden="true"></span>
          </motion.button>
          <p className="enquiry__note">
            This opens WhatsApp with your details filled in. Nothing is sent until you press Send there.
          </p>
        </div>
      </form>
    </div>
  );
}
