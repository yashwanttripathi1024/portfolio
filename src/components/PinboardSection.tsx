import React, { useEffect, useState } from 'react';
import { PINS } from '../data/portfolioData';
import { InteractiveWords } from './InteractiveText';
import { PixelIcon } from './PixelIcon';

export const PinboardSection: React.FC = () => {
  const [activePin, setActivePin] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activePin !== null) {
        setActivePin(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePin]);

  const selected = activePin !== null ? PINS[activePin] : null;

  return (
    <section id="ach">
      <p className="eyebrow">
        <b>02</b> ACHIEVEMENTS
      </p>
      <div className="head kpi-fx">
        <h3>
          <InteractiveWords text="My" /> <em><InteractiveWords text="pinboard" /></em>.
        </h3>
        <p>
          <InteractiveWords text="Hackathon shortlists, 2nd-rank CTF win, and featured builds. Tap any note for the centralized spotlight & direct project/profile link." />
        </p>
      </div>

      <div className="cork">
        {PINS.map((p, i) => (
          <div
            key={p.title}
            className={`pn ${p.color} kpi-fx`}
            tabIndex={0}
            role="button"
            aria-label={`Open ${p.title}`}
            onClick={() => setActivePin(i)}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActivePin(i);
              }
            }}
          >
            <div className="pin" aria-hidden="true" />
            <div className="pe-icon">
              <PixelIcon name={p.pixelIcon} size={28} />
            </div>
            <small>{p.type}</small>
            <h4>
              <InteractiveWords text={p.title} />
            </h4>
            <p>
              <InteractiveWords text={p.sub} />
            </p>
            <small className="tap">Tap to open</small>
          </div>
        ))}
      </div>

      {selected && (
        <div
          className="ab-back"
          role="presentation"
          onClick={e => {
            if (e.target === e.currentTarget) setActivePin(null);
          }}
        >
          <aside className="ab" role="dialog" aria-modal="true" aria-label="Achievement details">
            <button
              className="ab-x"
              type="button"
              aria-label="Close"
              onClick={() => setActivePin(null)}
            >
              ✕
            </button>
            <div className="pe-modal">
              <PixelIcon name={selected.pixelIcon} size={36} />
            </div>
            <small className="ab-tag">{selected.type}</small>
            <h3>{selected.title}</h3>
            <p>{selected.detail}</p>
            <div className="li-card">
              <div className="li-card-head">
                <PixelIcon name={selected.linkPlatform} size={16} />
                <span>{selected.spotlightTitle}</span>
              </div>
              <div className="li-card-sub">{selected.spotlightBody}</div>
            </div>
            <div className="ab-actions">
              <a
                href={selected.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn lime"
                data-mag
              >
                <PixelIcon name={selected.linkPlatform} size={16} />
                {selected.linkLabel}
                <PixelIcon name="arrowUpRight" size={14} />
              </a>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
};
