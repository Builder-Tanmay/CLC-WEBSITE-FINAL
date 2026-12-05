
import React from 'react';
import { getMapsUrl } from '../../data/centresData';

export default function CentreCard({ centre, delay = 0 }) {
  return (
    <div
      className="col-md-6 col-lg-4 centre-card"
      style={{ animationDelay: `${delay}ms` }}
    >
      <article className="centre-card__content h-100">

        <div className="centre-card__top">
          <span className="centre-card__location">
            <i className="bi bi-geo-alt-fill"></i>
            {centre.area}
          </span>

        </div>

        <h3>{centre.name}</h3>

        <div className="centre-card__address">
          <i className="bi bi-pin-map-fill"></i>
          <p>{centre.address}</p>
        </div>

        <div className="centre-card__actions">
          <a
            className="btn centres-directions-btn"
            href={getMapsUrl(centre)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Get directions to ${centre.name}`}
          >
            <i className="bi bi-map me-2"></i>
            Directions
          </a>

        </div>

      </article>
    </div>
  );
}
