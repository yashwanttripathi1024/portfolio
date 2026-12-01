import React, { useState } from 'react';
import { ABOUT_STATS, PROJECTS } from '../data/portfolioData';
import { InteractiveWords } from './InteractiveText';
import { PixelIcon } from './PixelIcon';

export const AboutSection: React.FC = () => {
  const [storyIdx, setStoryIdx] = useState(0);
  const [selectedStat, setSelectedStat] = useState<number | null>(null);
  const [peekProjectName, setPeekProjectName] = useState<string | null>(null);

  const peekProject = peekProjectName
    ? PROJECTS.find(p => p.name === peekProjectName) ?? null
    : null;

  const renderProjRef = (name: string) => (
    <button
      type="button"
      className="proj-ref"
      onClick={() => {
        setSelectedStat(null);
        setPeekProjectName(name);
      }}
    >
      {name}
    </button>
  );

  return (
    <section id="about">
      <p className="eyebrow">
        <b>03</b> ABOUT
      </p>
      <div className="head kpi-fx">
        <h3>
          <InteractiveWords text="Who I am &" /> <em className="or"><InteractiveWords text="what I build" /></em>.
        </h3>
        <p>
          <InteractiveWords text="BCA Cybersecurity & Digital Forensics student turning security concepts and civic challenges into working software." />
        </p>
      </div>

      <div className="abt-shell">
        <div className="ak-row">
          {ABOUT_STATS.map((s, idx) => (
            <div
              key={s.label}
              className={`ak-card kpi-fx ${selectedStat === idx ? 'hi' : ''}`}
              tabIndex={0}
              role="button"
              onClick={() => {
                setPeekProjectName(null);
                setSelectedStat(idx);
              }}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPeekProjectName(null);
                  setSelectedStat(idx);
                }
              }}
            >
              <div className="ak-head">
                <b>{s.num}</b>
                <span className="kpi-pixel-badge">
                  <PixelIcon name={s.pixelIcon} size={20} />
                </span>
              </div>
              <small>{s.label}</small>
              <p>
                <InteractiveWords text={s.list} />
              </p>
            </div>
          ))}
        </div>

        <div className="abt-tabs" role="tablist">
          {(['Who I Am', 'How I Build', 'Right Now'] as const).map((label, i) => (
            <button
              key={label}
              type="button"
              className={storyIdx === i ? 'on' : ''}
              role="tab"
              aria-selected={storyIdx === i}
              onClick={() => setStoryIdx(i)}
            >
              <PixelIcon
                name={i === 0 ? 'spark' : i === 1 ? 'code' : 'bolt'}
                size={14}
              />
              {label}
            </button>
          ))}
        </div>

        <div className="abt-cont kpi-fx">
          {storyIdx === 0 && (
            <>
              I&apos;m <span className="hl-name">Yashwant Tripathi</span>, studying{' '}
              <span className="hl-deg">BCA Cybersecurity &amp; Digital Forensics</span> at{' '}
              <span className="hl-uni">University of Lucknow</span>.
              <br />
              <br />
              I started with a curiosity about how systems break — and stayed because fixing them is
              harder. That curiosity shaped {renderProjRef('CloudGuard')} and{' '}
              {renderProjRef('ThreatLens')}.
              <br />
              <br />
              Today I focus on building software that solves tangible problems: from auditing
              security-group configs offline to helping farmers access AI in Hindi with{' '}
              {renderProjRef('FasalSetu')}.
            </>
          )}

          {storyIdx === 1 && (
            <>
              Every project starts with a strict habit: show the evidence first. Whether it&apos;s
              an OSINT link in {renderProjRef('ThreatLens')} or an exposed port in{' '}
              {renderProjRef('CloudGuard')}, findings must trace back to their source.
              <br />
              <br />
              I ship rough prototypes early, validate them with tests and real users, and refine what
              actually matters. My stack pairs Python (FastAPI, Flask) with SQLite, and clean
              frontend code.
              <br />
              <br />
              Security isn&apos;t an afterthought — it&apos;s the starting point.
            </>
          )}

          {storyIdx === 2 && (
            <>
              Finishing my BCA at the University of Lucknow while actively competing in CTFs and
              hackathons — latest wins include 2nd rank in CTF Round 2 and being shortlisted at
              Bihar Cyber Hackathon 2026 with {renderProjRef('CivicLens')}.
              <br />
              <br />
              I&apos;m actively developing {renderProjRef('ThreatLens')},{' '}
              {renderProjRef('FasalSetu')}, and {renderProjRef('CampusLoop')} while expanding{' '}
              {renderProjRef('CloudGuard')}&apos;s rule engine.
              <br />
              <br />
              Open to security engineering internships, OSINT research, hackathon teams, and
              open-source collaborations.
            </>
          )}
        </div>

        <div className="abt-peek">
          {peekProject ? (
            <div className="abt-peek-card">
              <div>
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <PixelIcon name={peekProject.pixelIcon} size={18} />
                  {peekProject.name} — {peekProject.sub}
                </strong>
                <div>{peekProject.desc}</div>
              </div>
              {peekProject.gh ? (
                <a
                  href={peekProject.gh}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn lime"
                  data-mag
                >
                  <PixelIcon name="github" size={16} />
                  GitHub
                  <PixelIcon name="arrowUpRight" size={14} />
                </a>
              ) : (
                <span className="dev-pill">
                  <PixelIcon name="wrench" size={14} />
                  In Development
                </span>
              )}
            </div>
          ) : selectedStat !== null ? (
            ABOUT_STATS[selectedStat].peek
          ) : (
            'Tap any highlighted project or stat card above to preview it here ↑'
          )}
        </div>
      </div>
    </section>
  );
};
