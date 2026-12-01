import React, { useEffect, useRef, useState } from 'react';
import { downloadResume, GMAIL_COMPOSE_URL, RESUME_FILENAME, RESUME_URL } from '../data/portfolioData';
import { InteractiveWords } from './InteractiveText';
import { PixelIcon } from './PixelIcon';

interface ContactSectionProps {
  launchTrigger: number;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ launchTrigger }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [countdownText, setCountdownText] = useState('');
  const [bunkerStatus, setBunkerStatus] = useState('READY');

  const launchingRef = useRef(false);
  const rkwRef = useRef<SVGGElement>(null);
  const tarmRef = useRef<SVGGElement>(null);
  const shockRef = useRef<SVGEllipseElement>(null);
  const flRef = useRef<SVGGElement>(null);

  const launchRocket = () => {
    if (launchingRef.current) return;
    launchingRef.current = true;

    ['3', '2', '1', 'LIFTOFF'].forEach((txt, i) => {
      window.setTimeout(() => {
        setCountdownText(txt);
        setBunkerStatus(txt);
      }, i * 950);
    });

    window.setTimeout(() => {
      tarmRef.current?.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-88px)' }],
        { duration: 750, fill: 'forwards', easing: 'ease-out' }
      );
    }, 1900);

    window.setTimeout(() => {
      shockRef.current?.animate(
        [
          { opacity: 0.95, transform: 'scale(1)' },
          { opacity: 0, transform: 'scale(6.8)' }
        ],
        { duration: 950, fill: 'forwards', easing: 'ease-out' }
      );

      flRef.current?.animate(
        [
          { opacity: 1, transform: 'scaleY(0.9)' },
          { opacity: 1, transform: 'scaleY(1.45)' },
          { opacity: 1, transform: 'scaleY(0.95)' },
          { opacity: 0.4, transform: 'scaleY(0.4)' }
        ],
        { duration: 2200, fill: 'forwards' }
      );

      rkwRef.current?.animate(
        [{ transform: 'translateY(0)' }, { transform: 'translateY(-480px)' }],
        { duration: 1900, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }
      );
    }, 2850);

    window.setTimeout(() => {
      rkwRef.current?.animate(
        [{ transform: 'translateY(-480px)' }, { transform: 'translateY(0)' }],
        { duration: 1500, easing: 'ease-out', fill: 'forwards' }
      );
      tarmRef.current?.animate(
        [{ transform: 'translateX(-88px)' }, { transform: 'translateX(0)' }],
        { duration: 750, fill: 'forwards' }
      );
      setCountdownText('');
      setBunkerStatus('READY');
      launchingRef.current = false;
    }, 6600);
  };

  useEffect(() => {
    if (launchTrigger > 0) {
      launchRocket();
    }
  }, [launchTrigger]);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('yashwanttripathi001@gmail.com').then(() => {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      });
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="in">
        <p className="eyebrow">
          <b>07</b> CONTACT
        </p>
        <h3>
          <InteractiveWords text="Have something" />{' '}
          <em className="lm">
            <InteractiveWords text="interesting" />
          </em>{' '}
          <InteractiveWords text="in mind?" />
        </h3>
        <p className="sub2">
          <InteractiveWords text="Let's build something ridiculous. Or something useful. Ideally both." />
        </p>
        <div className="cta contact-actions">
          <span className="contact-address">yashwanttripathi001@gmail.com</span>
          <button className="btn ghost big" type="button" data-mag onClick={handleCopyEmail}>
            <PixelIcon name={copiedEmail ? 'check' : 'copy'} size={16} />
            {copiedEmail ? 'Copied' : 'Copy email'}
          </button>
        </div>

        <div className="lks">
          <a
            className="lk kpi-fx"
            data-mag
            href="https://github.com/yashwanttripathi1024"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="ico">
              <PixelIcon name="github" size={20} />
            </span>
            <span className="t">
              <b>GitHub</b>
              <small>CODE · @yashwanttripathi1024</small>
            </span>
            <span className="ar">↗</span>
          </a>

          <a
            className="lk kpi-fx"
            data-mag
            href="https://www.linkedin.com/in/yashwant-tripathi-lu"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="ico">
              <PixelIcon name="linkedin" size={20} />
            </span>
            <span className="t">
              <b>LinkedIn</b>
              <small>NETWORK · yashwant-tripathi-lu</small>
            </span>
            <span className="ar">↗</span>
          </a>

          <a
            className="lk kpi-fx"
            data-mag
            href={GMAIL_COMPOSE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="ico">
              <PixelIcon name="mail" size={20} />
            </span>
            <span className="t">
              <b>Gmail</b>
              <small>MESSAGE · compose in Gmail</small>
            </span>
            <span className="ar">↗</span>
          </a>

          <a
            className="lk lk-ig kpi-fx"
            data-mag
            href="https://www.instagram.com/want._.yash/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="ico">
              <PixelIcon name="instagram" size={20} />
            </span>
            <span className="t">
              <b>Instagram</b>
              <small>LIFE · @want._.yash</small>
            </span>
            <span className="ar">↗</span>
          </a>

          <a
            className="lk lk-res kpi-fx"
            data-mag
            href={RESUME_URL}
            download={RESUME_FILENAME}
            onClick={e => {
              e.preventDefault();
              downloadResume();
            }}
          >
            <span className="ico">
              <PixelIcon name="doc" size={20} />
            </span>
            <span className="t">
              <b>Resume</b>
              <small>CV · DOWNLOAD PDF</small>
            </span>
            <span className="ar">↓</span>
          </a>
        </div>
      </div>

      <div className="pad">
        <div className="cd" aria-live="polite">
          {countdownText}
        </div>
        <svg
          id="base"
          viewBox="0 0 440 470"
          role="img"
          aria-label="An orbital spaceship on an upgraded launch pad beside a braced gantry tower and dual-dish mission control"
        >
          <defs>
            <pattern
              id="hz"
              width="14"
              height="14"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="7" height="14" fill="#ff6b3d" />
              <rect x="7" width="7" height="14" fill="#0b0e16" />
            </pattern>
          </defs>
          <g className="stars2" fill="#fff">
            <circle cx="36" cy="40" r="2" />
            <circle cx="130" cy="86" r="1.6" />
            <circle cx="320" cy="46" r="2" />
            <circle cx="406" cy="116" r="1.6" />
            <circle cx="250" cy="16" r="1.5" />
            <circle cx="24" cy="176" r="1.5" />
            <circle cx="392" cy="210" r="1.5" />
          </g>
          <rect x="0" y="398" width="440" height="72" fill="#0b0e16" />
          <rect x="0" y="398" width="440" height="6" fill="#ff6b3d" />
          <rect x="150" y="404" width="120" height="28" fill="#1e2436" />
          <path
            d="M150 404l14 28M270 404l-14 28M178 404v28M242 404v28"
            stroke="#475569"
            strokeWidth="2"
          />
          <g fill="none" stroke="#94a3b8" strokeLinejoin="round">
            <path d="M52 398V142M98 398V142" strokeWidth="4.5" />
            <path
              d="M52 398L98 358L52 318L98 278L52 238L98 198L52 158M98 398L52 358L98 318L52 278L98 238L52 198L98 158"
              strokeWidth="2.5"
            />
            <path d="M52 358H98M52 278H98M52 198H98" strokeWidth="2" />
            <rect
              x="44"
              y="128"
              width="62"
              height="16"
              rx="4"
              fill="#f9f6ee"
              stroke="#0b0e16"
              strokeWidth="3.5"
            />
            <path d="M75 128V114" stroke="#cbd5e1" strokeWidth="3.5" />
          </g>
          <circle className="bl" cx="75" cy="108" r="6" />
          <g ref={tarmRef}>
            <rect
              x="98"
              y="248"
              width="88"
              height="12"
              rx="3"
              fill="#ff6b3d"
              stroke="#0b0e16"
              strokeWidth="3.5"
            />
            <rect
              x="180"
              y="243"
              width="12"
              height="22"
              rx="2"
              fill="#f9f6ee"
              stroke="#0b0e16"
              strokeWidth="3"
            />
          </g>
          <rect
            x="134"
            y="376"
            width="152"
            height="22"
            rx="4"
            fill="#f9f6ee"
            stroke="#0b0e16"
            strokeWidth="3.5"
          />
          <rect x="140" y="386" width="140" height="8" fill="url(#hz)" />
          <circle className="bl" cx="144" cy="370" r="5" />
          <circle className="bl" cx="276" cy="370" r="5" />
          <ellipse
            ref={shockRef}
            id="shock"
            cx="210"
            cy="376"
            rx="18"
            ry="6"
            fill="none"
            stroke="#ceff42"
            strokeWidth="4"
            opacity="0"
          />
          <g>
            <path d="M368 330V292" stroke="#94a3b8" strokeWidth="4" />
            <path d="M342 292Q368 264 394 292" fill="none" stroke="#cbd5e1" strokeWidth="4" />
            <circle className="bl" cx="368" cy="282" r="6" />
            <rect
              x="314"
              y="336"
              width="112"
              height="62"
              rx="8"
              fill="#f9f6ee"
              stroke="#0b0e16"
              strokeWidth="3.5"
            />
            <rect x="308" y="328" width="124" height="12" rx="4" fill="#0b0e16" />
            <rect x="326" y="348" width="88" height="28" rx="5" fill="#0b0e16" />
            <text
              x="370"
              y="367"
              textAnchor="middle"
              fontFamily="JetBrains Mono,monospace"
              fontWeight="700"
              fontSize="14"
              fill="#ceff42"
            >
              {bunkerStatus}
            </text>
            <circle cx="332" cy="388" r="3" fill="#ceff42" stroke="#0b0e16" strokeWidth="1.5" />
            <circle cx="342" cy="388" r="3" fill="#ff6b3d" stroke="#0b0e16" strokeWidth="1.5" />
            <text
              x="380"
              y="391"
              textAnchor="middle"
              fontFamily="JetBrains Mono,monospace"
              fontWeight="700"
              fontSize="7"
              fill="#0b0e16"
            >
              LAUNCH CTRL
            </text>
          </g>
          <g
            ref={rkwRef}
            id="rkw"
            tabIndex={0}
            role="button"
            aria-label="Launch the spaceship"
            style={{ cursor: 'pointer' }}
            onClick={launchRocket}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                launchRocket();
              }
            }}
          >
            <g transform="translate(135 205) scale(.75)">
              <g ref={flRef} id="fl">
                <path
                  d="M74 220Q100 326 126 220Z"
                  fill="#ff6b3d"
                  stroke="#0b0e16"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path d="M88 220Q100 284 112 220Z" fill="#ceff42" />
                <path d="M46 218Q54 260 62 218Z" fill="#ff6b3d" />
                <path d="M138 218Q146 260 154 218Z" fill="#ff6b3d" />
              </g>
              <rect x="44" y="138" width="20" height="74" rx="10" fill="#e2e8f0" stroke="#0b0e16" strokeWidth="3.5" />
              <rect x="136" y="138" width="20" height="74" rx="10" fill="#e2e8f0" stroke="#0b0e16" strokeWidth="3.5" />
              <path d="M44 155H64M136 155H156" stroke="#ff6b3d" strokeWidth="4" />
              <path d="M62 152L26 210L66 196Z" fill="#ff6b3d" stroke="#0b0e16" strokeWidth="4" strokeLinejoin="round" />
              <path d="M138 152L174 210L134 196Z" fill="#ff6b3d" stroke="#0b0e16" strokeWidth="4" strokeLinejoin="round" />
              <path d="M100 10C146 56 152 142 138 216H62C48 142 54 56 100 10Z" fill="#f9f6ee" stroke="#0b0e16" strokeWidth="4" strokeLinejoin="round" />
              <path d="M100 10C115 26 125 45 130 66H70C75 45 85 26 100 10Z" fill="#ff6b3d" stroke="#0b0e16" strokeWidth="4" strokeLinejoin="round" />
              <circle cx="100" cy="108" r="22" fill="#3342f5" stroke="#0b0e16" strokeWidth="4" />
              <circle cx="92" cy="100" r="6" fill="#fff" opacity=".7" />
              <path d="M64 148H136M63 182H137" stroke="#0b0e16" strokeWidth="2.5" opacity=".7" />
              <circle cx="100" cy="165" r="4" fill="#ceff42" stroke="#0b0e16" strokeWidth="2" />
              <rect x="82" y="216" width="36" height="12" rx="3" fill="#0b0e16" />
              <rect x="47" y="212" width="14" height="8" rx="2" fill="#0b0e16" />
              <rect x="139" y="212" width="14" height="8" rx="2" fill="#0b0e16" />
            </g>
            <rect x="160" y="205" width="100" height="175" fill="transparent" />
          </g>
        </svg>
        <button className="btn lime" type="button" data-mag onClick={launchRocket}>
          <PixelIcon name="rocket" size={16} />
          Launch
        </button>
        <small className="lh">click the spaceship or the button · it returns safely</small>
      </div>
    </section>
  );
};
