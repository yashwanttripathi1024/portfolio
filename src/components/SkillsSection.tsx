import React, { useState } from 'react';
import { ROAD_ITEMS, SKILLS, WRITES } from '../data/portfolioData';
import { InteractiveWords } from './InteractiveText';
import { PixelIcon } from './PixelIcon';

type TabKey = 'skills' | 'edu' | 'road' | 'writes';

export const SkillsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('skills');
  const [activeChip, setActiveChip] = useState<string | null>(null);
  const [activeTileIdx, setActiveTileIdx] = useState<number | null>(null);
  const [writeIdx, setWriteIdx] = useState(0);

  const activeWrite = WRITES[writeIdx];

  return (
    <section id="skills">
      <p className="eyebrow">
        <b>06</b> BEYOND THE PROJECTS
      </p>
      <div className="head kpi-fx">
        <h3>
          <InteractiveWords text="Skills," /> <em><InteractiveWords text="with proof" /></em>.
        </h3>
        <p>
          <InteractiveWords text="Click any KPI tile or skill chip to highlight the exact projects that prove it." />
        </p>
      </div>

      <div className="tabs" role="tablist">
        <button
          type="button"
          className={activeTab === 'skills' ? 'on' : ''}
          role="tab"
          aria-selected={activeTab === 'skills'}
          onClick={() => setActiveTab('skills')}
        >
          <PixelIcon name="cpu" size={14} />
          SKILLS WITH PROOF
        </button>
        <button
          type="button"
          className={activeTab === 'edu' ? 'on' : ''}
          role="tab"
          aria-selected={activeTab === 'edu'}
          onClick={() => setActiveTab('edu')}
        >
          <PixelIcon name="cap" size={14} />
          EDUCATION
        </button>
        <button
          type="button"
          className={activeTab === 'road' ? 'on' : ''}
          role="tab"
          aria-selected={activeTab === 'road'}
          onClick={() => setActiveTab('road')}
        >
          <PixelIcon name="compass" size={14} />
          LEARNING NOW
        </button>
        <button
          type="button"
          className={activeTab === 'writes' ? 'on' : ''}
          role="tab"
          aria-selected={activeTab === 'writes'}
          onClick={() => setActiveTab('writes')}
        >
          <PixelIcon name="book" size={14} />
          WRITE-UPS
        </button>
      </div>

      {activeTab === 'skills' && (
        <div className="kpi-grid">
          {SKILLS.map((s, i) => (
            <div
              key={s.cat}
              className={`kpi-tile kpi-fx ${activeTileIdx === i ? 'hi' : ''}`}
              tabIndex={0}
              onClick={() => {
                setActiveChip(null);
                setActiveTileIdx(prev => (prev === i ? null : i));
              }}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveChip(null);
                  setActiveTileIdx(prev => (prev === i ? null : i));
                }
              }}
            >
              <div className="kpi-card-top">
                <h5>{s.cat}</h5>
                <span className="kpi-pixel-badge">
                  <PixelIcon name={s.icon} size={18} />
                </span>
              </div>
              <div className="chips">
                {s.items.map(it => (
                  <button
                    key={it}
                    type="button"
                    className={`sk-chip ${activeChip === it ? 'on' : ''}`}
                    onClick={e => {
                      e.stopPropagation();
                      if (activeChip === it) {
                        setActiveChip(null);
                        setActiveTileIdx(null);
                      } else {
                        setActiveChip(it);
                        setActiveTileIdx(i);
                      }
                    }}
                  >
                    {it}
                  </button>
                ))}
              </div>
              <small>Proof: {s.projects.join(' · ')}</small>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'edu' && (
        <div className="edu card kpi-fx">
          <span className="tag lime">
            <PixelIcon name="cap" size={14} />
            UNIVERSITY OF LUCKNOW · PURSUING
          </span>
          <h4>BCA — Cyber Security &amp; Digital Forensics</h4>
          <p>
            First year · Lucknow, Uttar Pradesh. Computer applications with a forensics and
            network-security specialisation.
          </p>
          <div className="edu-pillars">
            <div className="edu-pill">
              <b>Specialisation</b>Network security fundamentals and digital forensics
            </div>
            <div className="edu-pill">
              <b>Applied through</b>CloudGuard, ThreatLens and hackathon builds
            </div>
            <div className="edu-pill">
              <b>Schooling</b>Seth M.R. Jaipuria School, Pratapgarh
            </div>
          </div>
        </div>
      )}

      {activeTab === 'road' && (
        <div className="road-grid">
          {ROAD_ITEMS.map(r => (
            <div key={r.skill} className="road-row kpi-fx">
              <div className="road-head">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <PixelIcon name={r.icon} size={18} />
                  {r.skill}
                </span>
                <span className="tag lime">{r.status}</span>
              </div>
              <p className="road-desc">
                <InteractiveWords text={r.desc} />
              </p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'writes' && (
        <div className="fn">
          <div className="fnl" role="tablist">
            {WRITES.map((w, i) => (
              <button
                key={w.title}
                type="button"
                className={writeIdx === i ? 'on' : ''}
                role="tab"
                aria-selected={writeIdx === i}
                onClick={() => setWriteIdx(i)}
              >
                <PixelIcon name="book" size={14} />
                <span>{w.title}</span>
              </button>
            ))}
          </div>
          <article className="fnr card kpi-fx" aria-live="polite">
            <small>{activeWrite.date}</small>
            <h4>
              <InteractiveWords text={activeWrite.title} />
            </h4>
            <p>
              <InteractiveWords text={activeWrite.body} />
            </p>
          </article>
        </div>
      )}
    </section>
  );
};
