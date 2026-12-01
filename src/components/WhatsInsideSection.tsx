import React, { useState } from 'react';
import { downloadResume, IMPACTS, RESUME_FILENAME, RESUME_URL } from '../data/portfolioData';
import { InteractiveWords } from './InteractiveText';
import { PixelIcon } from './PixelIcon';

interface WhatsInsideSectionProps {
  onPokeRobot: () => void;
  onFocusTerminal: () => void;
  onLaunchRocket: () => void;
}

export const WhatsInsideSection: React.FC<WhatsInsideSectionProps> = ({
  onPokeRobot,
  onFocusTerminal,
  onLaunchRocket
}) => {
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [impactIdx, setImpactIdx] = useState(0);

  const handleCopySummary = () => {
    const txt = `Yashwant Tripathi · BCA Cybersecurity & Digital Forensics · University of Lucknow
Stack: Python, FastAPI, Flask, JavaScript, SQLite, SQLAlchemy
Focus: Security-config analysis, OSINT, & public-impact AI
Wins: 2nd Rank CTF · Shortlisted Bihar Cyber Hackathon 2026
Projects: CloudGuard, CivicLens, ThreatLens, FasalSetu, CampusLoop
Email: yashwanttripathi001@gmail.com
GitHub: github.com/yashwanttripathi1024
LinkedIn: linkedin.com/in/yashwant-tripathi-lu`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(txt).then(() => {
        setCopiedSummary(true);
        setTimeout(() => setCopiedSummary(false), 2000);
      });
    }
  };

  const activeImpact = IMPACTS[impactIdx];

  return (
    <section id="site">
      <p className="eyebrow">
        <b>04</b> WHAT&apos;S INSIDE
      </p>
      <div className="head kpi-fx">
        <h3>
          <InteractiveWords text="Structured" /> <em className="or"><InteractiveWords text="overview" /></em>{' '}
          <InteractiveWords text="& live shortcuts." />
        </h3>
        <p>
          <InteractiveWords text="Verified facts, plain-English project architectures, and direct jumps to every interactive corner of this portfolio." />
        </p>
      </div>

      <div className="xg">
        <div className="xc big kpi-c1 kpi-fx">
          <div className="kpi-card-top">
            <small>PROFILE KPI · VERIFIED FACTS</small>
            <span className="kpi-pixel-badge">
              <PixelIcon name="cap" size={20} />
            </span>
          </div>
          <h5>Core identity &amp; credentials</h5>
          <dl className="snap">
            <div>
              <dt>DEGREE</dt>
              <dd>BCA Cybersecurity &amp; Digital Forensics · University of Lucknow</dd>
            </div>
            <div>
              <dt>WINS</dt>
              <dd>2nd Rank CTF · Shortlisted Bihar Cyber Hackathon 2026</dd>
            </div>
            <div>
              <dt>STACK</dt>
              <dd>Python, FastAPI, Flask, JavaScript, SQLite, SQLAlchemy</dd>
            </div>
            <div>
              <dt>FOCUS</dt>
              <dd>Security-config analysis, OSINT, &amp; public-impact AI</dd>
            </div>
          </dl>
          <div className="cta">
            <button className="btn solid-white" type="button" data-mag onClick={handleCopySummary}>
              <PixelIcon name={copiedSummary ? 'check' : 'copy'} size={16} />
              {copiedSummary ? 'Copied' : 'Copy summary'}
            </button>
            <a
              className="btn lime"
              data-mag
              href={RESUME_URL}
              download={RESUME_FILENAME}
              onClick={e => {
                e.preventDefault();
                downloadResume();
              }}
            >
              <PixelIcon name="doc" size={16} />
              Download resume
            </a>
          </div>
        </div>

        <div className="xc big kpi-c2 kpi-fx">
          <div className="kpi-card-top">
            <small>PROJECT KPI · REAL-WORLD IMPACT</small>
            <span className="kpi-pixel-badge">
              <PixelIcon name={activeImpact.icon} size={20} />
            </span>
          </div>
          <h5>Problem, stack &amp; outcome</h5>
          <div className="imp-tabs" role="tablist">
            {IMPACTS.map((p, i) => (
              <button
                key={p.name}
                type="button"
                className={impactIdx === i ? 'on' : ''}
                role="tab"
                aria-selected={impactIdx === i}
                onClick={() => setImpactIdx(i)}
              >
                <PixelIcon name={p.icon} size={14} />
                {p.name}
              </button>
            ))}
          </div>
          <div className="imp-box" aria-live="polite">
            <dl className="snap">
              <div>
                <dt>PROBLEM</dt>
                <dd>{activeImpact.problem}</dd>
              </div>
              <div>
                <dt>STACK</dt>
                <dd>{activeImpact.stack}</dd>
              </div>
              <div>
                <dt>OUTCOME</dt>
                <dd>{activeImpact.outcome}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="xc kpi-c3 kpi-fx">
          <div className="kpi-card-top">
            <small>HERO · MOTION &amp; ROBOT</small>
            <span className="kpi-pixel-badge">
              <PixelIcon name="robot" size={20} />
            </span>
          </div>
          <h5>The desk robot</h5>
          <p className="get">
            <InteractiveWords text="Poke the robot on its desk—it jumps, waves, tracks your cursor, and types live commands." />
          </p>
          <button className="btn solid-white" type="button" data-mag onClick={onPokeRobot}>
            <PixelIcon name="robot" size={16} />
            Go poke it
            <PixelIcon name="arrowUp" size={14} />
          </button>
        </div>

        <div className="xc kpi-c4 kpi-fx">
          <div className="kpi-card-top">
            <small>INTERACTIVE · LAB CONSOLE</small>
            <span className="kpi-pixel-badge">
              <PixelIcon name="terminal" size={20} />
            </span>
          </div>
          <h5>Case terminal</h5>
          <p className="get">
            <InteractiveWords text="Query my skills, projects, or hackathon record directly through command chips or keyboard input." />
          </p>
          <button className="btn solid-white" type="button" data-mag onClick={onFocusTerminal}>
            <PixelIcon name="terminal" size={16} />
            Open the Lab
            <PixelIcon name="arrowRight" size={14} />
          </button>
        </div>

        <div className="xc kpi-c5 kpi-fx">
          <div className="kpi-card-top">
            <small>INTERACTIVE · LAUNCH PAD</small>
            <span className="kpi-pixel-badge">
              <PixelIcon name="rocket" size={20} />
            </span>
          </div>
          <h5>Spaceship liftoff</h5>
          <p className="get">
            <InteractiveWords text="Trigger a 3-2-1 countdown, gantry retract, shockwave ring, and orbital launch." />
          </p>
          <button className="btn solid-white" type="button" data-mag onClick={onLaunchRocket}>
            <PixelIcon name="rocket" size={16} />
            Launch rocket
            <PixelIcon name="arrowRight" size={14} />
          </button>
        </div>
      </div>
    </section>
  );
};
