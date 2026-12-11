import React, { useState } from 'react';

export default function Faq({ items, numbered = false }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={`faq__item${isOpen ? ' is-open' : ''}`}>
            <button
              type="button"
              className="faq__q"
              aria-expanded={isOpen}
              aria-controls={`faq-a-${i}`}
              id={`faq-q-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              <span className="faq__q-main">
                {numbered && (
                  <span className="faq__num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                )}
                <span className="faq__q-text">{it.q}</span>
              </span>
              <span className="faq__icon" aria-hidden="true">
                <i className="bi bi-plus-lg"></i>
              </span>
            </button>
            <div className="faq__a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
              <div>
                <p>{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
