import React, { useState, useEffect } from 'react';
import { getMapsUrl } from '../../data/centresData';
import { useModal } from '../../context/ModalContext';

export default function CentresFinder({
  centres,
  filteredCentres,
  centreFilter,
  onFilterChange
}) {
  const { openBooking } = useModal();
  const [selectedId, setSelectedId] = useState(filteredCentres[0]?.id || 'nerul');

  useEffect(() => {
    if (!filteredCentres.some((c) => c.id === selectedId)) {
      setSelectedId(filteredCentres[0]?.id || centres[0]?.id);
    }
  }, [filteredCentres, selectedId, centres]);

  const selectedCentre =
    filteredCentres.find((c) => c.id === selectedId) ||
    centres.find((c) => c.id === selectedId) ||
    centres[0];

  const embedQuery = encodeURIComponent(
    selectedCentre?.mapQuery ||
      `Child Learning Centre ${selectedCentre?.area}, ${selectedCentre?.address}`
  );

  return (
    <div className="centres-finder">
      <div className="filter-bar" role="group" aria-label="Filter centres by area">
        {[
          ['all', 'All centres'],
          ['Navi Mumbai', 'Navi Mumbai'],
          ['Mumbai / Thane', 'Mumbai & Thane'],
          ['Other', 'Nagpur & Nashik']
        ].map(([val, label]) => (
          <button
            key={val}
            type="button"
            className="filter-btn"
            aria-pressed={centreFilter === val}
            onClick={() => onFilterChange(val)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="row g-4 align-items-stretch">
        {/* Left: Clean Clinic List */}
        <div className="col-lg-5">
          <div className="centres-finder__list" role="listbox" aria-label="Select a CLC centre">
            {filteredCentres.map((centre) => {
              const isSelected = centre.id === selectedCentre?.id;
              return (
                <button
                  key={centre.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`centre-list-item${isSelected ? ' is-selected' : ''}`}
                  onClick={() => setSelectedId(centre.id)}
                >
                  <div className="centre-list-item__top">
                    <span className="centre-list-item__area">{centre.area}</span>
                    {centre.id === 'nerul' && (
                      <span className="centre-list-item__hq">Head Office</span>
                    )}
                  </div>
                  <strong className="centre-list-item__name">{centre.name}</strong>
                  <span className="centre-list-item__addr">{centre.address}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Real Google Map + Clinic Details */}
        <div className="col-lg-7">
          {selectedCentre && (
            <div className="centre-spotlight" aria-live="polite">
              <div className="centre-spotlight__map">
                <iframe
                  key={selectedCentre.id}
                  title={`Map showing ${selectedCentre.name}`}
                  src={`https://maps.google.com/maps?q=${embedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                ></iframe>
              </div>

              <div className="centre-spotlight__body">
                <div className="centre-spotlight__header">
                  <div>
                    <span className="centre-spotlight__area">{selectedCentre.area}</span>
                    <h3>{selectedCentre.name}</h3>
                  </div>
                </div>

                <div className="centre-spotlight__meta">
                  <p>
                    <i className="bi bi-geo-alt" aria-hidden="true"></i>
                    <span>{selectedCentre.address}</span>
                  </p>
                  <div className="centre-spotlight__row">
                    <span>
                      <i className="bi bi-clock" aria-hidden="true"></i>
                      {selectedCentre.timing}
                    </span>
                    <a href={`tel:${selectedCentre.phone.replace(/\s+/g, '')}`}>
                      <i className="bi bi-telephone" aria-hidden="true"></i>
                      {selectedCentre.phone}
                    </a>
                  </div>
                </div>

                <div className="centre-spotlight__actions">
                  <button
                    type="button"
                    className="btn btn-clc"
                    onClick={() => openBooking(selectedCentre.name)}
                  >
                    Book a visit here
                  </button>
                  <a
                    href={getMapsUrl(selectedCentre)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-clc-outline"
                  >
                    <i className="bi bi-map me-2" aria-hidden="true"></i>
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
