import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { downloadResume, scrollBehavior } from '../data/portfolioData';
import { InteractiveChars, InteractiveWords } from './InteractiveText';
import { PixelIcon } from './PixelIcon';

interface HeroSectionProps {
  theme: 'light' | 'dark';
  pokeTrigger: number;
}

const HERO_COLORS = ['#2563eb', '#ff5a26', '#0d9488', '#7c3aed', '#0f172a'];
const HERO_COLORS_DARK = ['#ceff42', '#ff8a65', '#67e8f9', '#c4b5fd', '#f8fafc'];

const TYPE_ROLES = [
  'Cybersecurity & Digital Forensics',
  'Offline Cloud Security Auditing',
  'OSINT Evidence Graph Engineering',
  'Civic & Hindi-First AI Systems'
];

const LAPTOP_PRESETS: string[][] = [
  ['$ nmap -sV 10.0.0.0/24', 'PORT   STATE  SERVICE', '443/tcp open  https', '$ cloudguard --scan ok'],
  ['$ python3 threatlens.py', 'GRAPH  NODES  LINKED', '42 IOCs -> chain verified', '$ status: evidence locked'],
  ['$ uvicorn civiclens:app', 'SLA    ROUTER ACTIVE', '200 OK · Bihar CH26-79SF', '$ deploy: ready']
];

const QUIPS = [
  "poke? I'm debugging!",
  'OSINT engaged!',
  'nmap says hi!',
  'need a CVE? ask me!',
  'building CivicLens!',
  'forensics mode ON!',
  '0 critical leaks!'
];

export const HeroSection: React.FC<HeroSectionProps> = ({ theme, pokeTrigger }) => {
  const [colorIdx, setColorIdx] = useState(-1);
  const [roleText, setRoleText] = useState('');
  const [presetIdx, setPresetIdx] = useState(0);
  const [typedLines, setTypedLines] = useState<string[]>(['', '', '', '']);
  const [cursorPos, setCursorPos] = useState({ x: 285, y: 336 });
  const [quip, setQuip] = useState('');
  const [showBubble, setShowBubble] = useState(false);
  const [globeTurbo, setGlobeTurbo] = useState(false);
  const [robotHappy, setRobotHappy] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const rjRef = useRef<SVGGElement>(null);
  const armLRef = useRef<SVGPathElement>(null);
  const armRRef = useRef<SVGPathElement>(null);
  const antRef = useRef<SVGCircleElement>(null);
  const eLRef = useRef<SVGCircleElement>(null);
  const eRRef = useRef<SVGCircleElement>(null);
  const globeSonarRef = useRef<SVGCircleElement>(null);
  const planetRef = useRef<SVGGElement>(null);
  const moonRef = useRef<SVGGElement>(null);
  const codeBadgeRef = useRef<SVGGElement>(null);
  const mugRef = useRef<SVGGElement>(null);
  const plantRef = useRef<SVGGElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const bubbleTimerRef = useRef<number | null>(null);
  const happyTimerRef = useRef<number | null>(null);

  // Hero left-column cycling typewriter
  useEffect(() => {
    let idx = 0;
    let char = 0;
    let deleting = false;
    let timer = 0;
    let cancelled = false;

    // Reduced motion: show the first role as static text instead of typing and deleting.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRoleText(TYPE_ROLES[0]);
      return;
    }

    const step = () => {
      if (cancelled) return;
      const full = TYPE_ROLES[idx];
      if (!deleting) {
        char++;
        setRoleText(full.slice(0, char));
        if (char >= full.length) {
          deleting = true;
          timer = window.setTimeout(step, 1700);
          return;
        }
        timer = window.setTimeout(step, 46);
      } else {
        char--;
        setRoleText(full.slice(0, Math.max(0, char)));
        if (char <= 0) {
          deleting = false;
          idx = (idx + 1) % TYPE_ROLES.length;
          timer = window.setTimeout(step, 260);
          return;
        }
        timer = window.setTimeout(step, 26);
      }
    };

    step();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  // Laptop screen typewriter
  useEffect(() => {
    const lines = LAPTOP_PRESETS[presetIdx];
    let lineIdx = 0;
    let charIdx = 0;
    let timer = 0;
    let cancelled = false;

    setTypedLines(['', '', '', '']);
    setCursorPos({ x: 285, y: 336 });

    const tick = () => {
      if (cancelled) return;
      if (lineIdx >= lines.length) {
        timer = window.setTimeout(() => {
          if (cancelled) return;
          setTypedLines(['', '', '', '']);
          lineIdx = 0;
          charIdx = 0;
          setCursorPos({ x: 285, y: 336 });
          tick();
        }, 2400);
        return;
      }

      const target = lines[lineIdx];
      if (charIdx <= target.length) {
        const currentSlice = target.slice(0, charIdx);
        setTypedLines(prev => {
          const next = [...prev];
          next[lineIdx] = currentSlice;
          return next;
        });
        setCursorPos({
          x: Math.min(492, 285 + charIdx * 8.1),
          y: 336 + lineIdx * 24
        });
        charIdx++;
        timer = window.setTimeout(tick, 45);
      } else {
        charIdx = 0;
        lineIdx++;
        timer = window.setTimeout(tick, 160);
      }
    };

    tick();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [presetIdx]);

  // Global cursor tracking for the Robot's eyes!
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return;

    const onMove = (e: MouseEvent) => {
      const stage = stageRef.current;
      if (!stage || !eLRef.current || !eRRef.current) return;
      const r = stage.getBoundingClientRect();
      // Compute normalized offset relative to robot visor center (~78% X, ~62% Y of stage)
      const visorX = r.left + r.width * 0.78;
      const visorY = r.top + r.height * 0.62;
      const dx = Math.max(-4.5, Math.min(4.5, (e.clientX - visorX) / 65));
      const dy = Math.max(-3.5, Math.min(3.5, (e.clientY - visorY) / 65));
      eLRef.current.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      eRRef.current.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const pokeRobot = (customQuip?: string) => {
    setRobotHappy(true);
    if (happyTimerRef.current) window.clearTimeout(happyTimerRef.current);
    happyTimerRef.current = window.setTimeout(() => setRobotHappy(false), 1100);

    rjRef.current?.animate(
      [
        { transform: 'translateY(0) scale(1)' },
        { transform: 'translateY(-26px) scale(1.06) rotate(-4deg)' },
        { transform: 'translateY(0) scale(0.98) rotate(3deg)' },
        { transform: 'translateY(-10px) scale(1.02) rotate(-2deg)' },
        { transform: 'translateY(0) scale(1) rotate(0deg)' }
      ],
      { duration: 640, easing: 'cubic-bezier(0.22, 1.4, 0.36, 1)' }
    );

    if (armRRef.current) {
      armRRef.current.style.transformOrigin = '641px 458px';
      armRRef.current.animate(
        [
          { transform: 'rotate(0deg)' },
          { transform: 'rotate(-34deg)' },
          { transform: 'rotate(14deg)' },
          { transform: 'rotate(-28deg)' },
          { transform: 'rotate(0deg)' }
        ],
        { duration: 700, easing: 'ease-in-out' }
      );
    }

    if (armLRef.current) {
      armLRef.current.style.transformOrigin = '585px 470px';
      armLRef.current.animate(
        [
          { transform: 'rotate(0deg)' },
          { transform: 'rotate(24deg)' },
          { transform: 'rotate(-10deg)' },
          { transform: 'rotate(0deg)' }
        ],
        { duration: 600, easing: 'ease-in-out' }
      );
    }

    antRef.current?.animate(
      [
        { fill: '#ff6b3d' },
        { fill: '#ceff42' },
        { fill: '#38bdf8' },
        { fill: '#ff6b3d' }
      ],
      { duration: 650, easing: 'linear' }
    );

    [eLRef.current, eRRef.current].forEach(eye => {
      eye?.animate([{ r: '5' }, { r: '7.5' }, { r: '5' }], {
        duration: 460,
        easing: 'ease-out'
      });
    });

    setQuip(customQuip || QUIPS[Math.floor(Math.random() * QUIPS.length)]);
    setShowBubble(true);
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => setShowBubble(false), 2400);
  };

  useEffect(() => {
    if (pokeTrigger > 0) {
      pokeRobot();
    }
  }, [pokeTrigger]);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!artRef.current) return;
    const r = artRef.current.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;

    if (stageRef.current) {
      stageRef.current.style.transform = `perspective(1100px) rotateX(${(-ny * 9).toFixed(2)}deg) rotateY(${(nx * 11).toFixed(2)}deg)`;
    }

    artRef.current.querySelectorAll<SVGGElement>('[data-d]').forEach(layer => {
      const d = Number(layer.dataset.d) || 3;
      layer.style.transform = `translate3d(${(nx * d * 4.2).toFixed(1)}px, ${(ny * d * 4.2).toFixed(1)}px, 0)`;
    });
  };

  const resetStageMove = () => {
    if (stageRef.current) {
      stageRef.current.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg)';
    }
    artRef.current?.querySelectorAll<SVGGElement>('[data-d]').forEach(layer => {
      layer.style.transform = 'translate3d(0, 0, 0)';
    });
  };

  const handleBadgeTilt = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(500px) rotateX(${-y * 18}deg) rotateY(${x * 18}deg) translateY(-3px)`;
  };

  const resetBadgeTilt = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  };

  const triggerGlobePulse = () => {
    setGlobeTurbo(prev => !prev);
    globeSonarRef.current?.animate(
      [
        { r: '18', opacity: 0.95, strokeWidth: '4' },
        { r: '190', opacity: 0, strokeWidth: '1' }
      ],
      { duration: 900, easing: 'ease-out' }
    );
    pokeRobot(!globeTurbo ? 'OSINT spin: 2x!' : 'OSINT spin: 1x');
  };

  const activeGreetingColor =
    colorIdx >= 0
      ? theme === 'dark'
        ? HERO_COLORS_DARK[colorIdx]
        : HERO_COLORS[colorIdx]
      : undefined;

  const cycleGreeting = () => {
    setColorIdx(prev => (prev + 1) % HERO_COLORS.length);
  };

  const strokeInk = theme === 'dark' ? '#cbd5e1' : '#0b0e16';

  return (
    <>
      <section className="hero" id="home">
        <div className="copy">
          <span className="pill kpi-fx">
            <PixelIcon name="spark" size={14} />
            <InteractiveWords text="OPEN TO INTERNSHIPS & HACKATHONS" />
          </span>

          <h1>
            <span
              className="l1"
              role="button"
              tabIndex={0}
              aria-pressed={colorIdx >= 0}
              aria-label="Interactive greeting — click to change colour"
              style={activeGreetingColor ? { color: activeGreetingColor } : undefined}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  cycleGreeting();
                }
              }}
            >
              <InteractiveChars text="Hey, I'm" variant="greet" onCharClick={cycleGreeting} />
            </span>
            <span className="l2">
              <em>
                <InteractiveChars
                  text="Yashwant."
                  variant="hero"
                  onCharClick={() => pokeRobot('hey! nice click!')}
                />
              </em>
            </span>
          </h1>

          <div className="hero-type" aria-live="polite">
            <PixelIcon name="terminal" size={14} />
            <span className="hero-type-txt">{roleText}</span>
            <span className="hero-type-cur" aria-hidden="true" />
          </div>

          <p>
            <InteractiveWords text="BCA Cybersecurity & Digital Forensics student. I build AI for public grievances, Hindi-first tools for farmers, and OSINT platforms that connect evidence." />
          </p>

          <div className="cta">
            <a className="btn lime big" href="#work">
              <PixelIcon name="layers" size={16} />
              See the work
              <PixelIcon name="arrowRight" size={16} />
            </a>
            <button
              type="button"
              className="btn solid-white big"
              onClick={() => {
                downloadResume();
                setDownloaded(true);
                window.setTimeout(() => setDownloaded(false), 2000);
              }}
            >
              <PixelIcon name={downloaded ? 'check' : 'doc'} size={16} />
              {downloaded ? 'Downloaded' : 'Resume'}
            </button>
            <a
              className="ic"
              href="https://github.com/yashwanttripathi1024"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <PixelIcon name="github" size={20} />
            </a>
            <a
              className="ic"
              href="https://www.linkedin.com/in/yashwant-tripathi-lu"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <PixelIcon name="linkedin" size={20} />
            </a>
            <a
              className="ic"
              href="https://www.instagram.com/want._.yash/"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <PixelIcon name="instagram" size={20} />
            </a>
          </div>
          <small className="loc">
            <InteractiveWords text="Lucknow, India" />
          </small>
        </div>

        <div
          className="art"
          ref={artRef}
          onMouseMove={handleStageMove}
          onMouseLeave={resetStageMove}
        >
          <div ref={stageRef} className={`stage ${globeTurbo ? 'turbo' : ''}`}>
            <svg
              id="scene"
              viewBox="40 30 720 650"
              role="img"
              aria-label="Interactive 3D-tilting desk with revolving OSINT globe, dual satellites, terminal laptop, coffee mug, plant, and cursor-tracking robot"
            >
              <defs>
                <clipPath id="scr-clip">
                  <rect x="272" y="305" width="236" height="172" rx="14" />
                </clipPath>
                <clipPath id="globe-clip">
                  <circle cx="393" cy="325" r="226" />
                </clipPath>
                <radialGradient id="globe-grad" cx="32%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#93c5fd" />
                  <stop offset="45%" stopColor="#2563eb" />
                  <stop offset="85%" stopColor="#1e3a8a" />
                  <stop offset="100%" stopColor="#0f172a" />
                </radialGradient>
                <radialGradient id="globe-rim" cx="50%" cy="50%" r="50%">
                  <stop offset="82%" stopColor="rgba(56,189,248,0)" />
                  <stop offset="100%" stopColor="rgba(206,255,66,0.35)" />
                </radialGradient>
              </defs>

              <ellipse cx="395" cy="640" rx="268" ry="11" fill="#0f172a" opacity=".25" />

              {/* Interactive Globe + Satellites + Radar Ring */}
              <g data-d="2" id="hero-globe" onClick={triggerGlobePulse} style={{ cursor: 'pointer' }}>
                <circle
                  cx="393"
                  cy="325"
                  r="242"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeDasharray="10 10"
                  opacity=".55"
                  className="globe-orbit-ring"
                />
                <circle cx="393" cy="325" r="228" fill="url(#globe-grad)" stroke={strokeInk} strokeWidth="3.5" />
                <circle cx="393" cy="325" r="226" fill="url(#globe-rim)" pointerEvents="none" />
                <g clipPath="url(#globe-clip)">
                  <g className="globe-grid" opacity=".36" fill="none" stroke="#fff" strokeWidth="2">
                    <ellipse cx="393" cy="325" rx="228" ry="72" />
                    <ellipse cx="393" cy="325" rx="228" ry="152" />
                    <ellipse className="globe-meridian" cx="393" cy="325" rx="95" ry="228" />
                    <ellipse className="globe-meridian m2" cx="393" cy="325" rx="175" ry="228" />
                    <line x1="165" y1="325" x2="621" y2="325" />
                  </g>
                  <g className="globe-drift" fill="#93c5fd" opacity=".45">
                    <rect x="240" y="210" width="90" height="36" rx="18" />
                    <rect x="440" y="180" width="110" height="44" rx="22" />
                    <rect x="330" y="275" width="76" height="28" rx="14" />
                    <rect x="520" y="290" width="82" height="34" rx="17" />
                  </g>
                  {/* Radar Sonar Pulse */}
                  <circle
                    ref={globeSonarRef}
                    cx="393"
                    cy="255"
                    r="18"
                    fill="none"
                    stroke="#ceff42"
                    strokeWidth="3"
                    opacity="0"
                  />
                  <circle className="radar-ping" cx="465" cy="215" r="5" fill="#ceff42" />
                  <circle className="radar-ping-ring" cx="465" cy="215" r="14" fill="none" stroke="#ceff42" strokeWidth="2" />
                </g>

                <g className="sat-orbit">
                  <circle cx="393" cy="97" r="7.5" fill="#ceff42" stroke="#0b0e16" strokeWidth="2.5" />
                </g>
                <g className="sat-orbit-rev">
                  <rect x="387" y="544" width="12" height="12" rx="3" fill="#38bdf8" stroke="#0b0e16" strokeWidth="2.5" />
                </g>

                <g fill="#fff" className="tw">
                  <circle cx="437" cy="121" r="2.5" />
                  <circle cx="472" cy="167" r="3" />
                  <circle cx="310" cy="248" r="2" />
                  <circle cx="530" cy="237" r="2" />
                  <circle cx="278" cy="170" r="2.5" />
                  <circle cx="565" cy="318" r="3" />
                </g>

                <path
                  className="contrail"
                  d="M235 190 Q290 155 340 144"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  opacity=".7"
                />
                <g className="plane-orbit">
                  <g className="plane">
                    <path
                      d="M325 140L393 125L362 165L352 148Z"
                      fill="#f9f6ee"
                      stroke="#0b0e16"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <path d="M352 148L393 125" stroke="#0b0e16" strokeWidth="2" />
                  </g>
                </g>
              </g>

              {/* Floating Space Props */}
              <g data-d="5">
                <circle cx="203" cy="66" r="11" fill="none" stroke={strokeInk} strokeWidth="2.5" />
                <g
                  ref={moonRef}
                  className="moon"
                  onClick={() => {
                    moonRef.current?.animate(
                      [
                        { transform: 'scale(1) rotate(0deg)' },
                        { transform: 'scale(1.28) rotate(22deg)' },
                        { transform: 'scale(1) rotate(0deg)' }
                      ],
                      { duration: 480, easing: 'cubic-bezier(0.22, 1.4, 0.36, 1)' }
                    );
                    pokeRobot('orbit check: ok!');
                  }}
                >
                  <circle cx="229" cy="198" r="27" fill="#ceff42" stroke="#0b0e16" strokeWidth="3.5" />
                  <circle cx="221" cy="190" r="5" fill="none" stroke="#0b0e16" strokeWidth="2.5" />
                  <circle cx="237" cy="208" r="3.5" fill="none" stroke="#0b0e16" strokeWidth="2.5" />
                </g>
                <path className="sp" d="M113 232L118 242L128 246L118 250L113 261L108 250L98 246L108 242Z" fill="#ff6b3d" />
                <path className="sp s2" d="M485 98L488 104L494 107L488 110L485 116L482 110L476 107L482 104Z" fill="#ffe24a" stroke="#0b0e16" strokeWidth="1.5" />
                <path className="sp s3" d="M678 300L681 306L687 309L681 312L678 318L675 312L669 309L675 306Z" fill="#ceff42" stroke="#0b0e16" strokeWidth="1.5" />
                <path className="sp" d="M690 452L693 458L699 461L693 464L690 470L687 464L681 461L687 458Z" fill="#8ce4ff" stroke="#0b0e16" strokeWidth="1.5" />
              </g>

              {/* Saturn Planet */}
              <g
                data-d="8"
                id="planet"
                ref={planetRef}
                onClick={() => {
                  planetRef.current?.animate(
                    [{ transform: 'rotate(0deg) scale(1)' }, { transform: 'rotate(360deg) scale(1.14)' }, { transform: 'rotate(360deg) scale(1)' }],
                    { duration: 750, easing: 'ease-out' }
                  );
                  pokeRobot('planet spun!');
                }}
              >
                <path d="M523 157A88 24 0 0 1 699 157" transform="rotate(-10 611 157)" fill="none" stroke={strokeInk} strokeWidth="4" />
                <circle cx="611" cy="157" r="47" fill="#ff6b3d" stroke="#0b0e16" strokeWidth="3.5" />
                <path d="M572 140Q611 152 650 140M568 165Q611 178 654 165" fill="none" stroke="#0b0e16" strokeWidth="2" opacity=".45" />
                <path d="M523 157A88 24 0 0 0 699 157" transform="rotate(-10 611 157)" fill="none" stroke={strokeInk} strokeWidth="4" />
              </g>

              {/* Code Badge */}
              <g
                data-d="6"
                className="code-badge"
                ref={codeBadgeRef}
                onClick={() => {
                  codeBadgeRef.current?.animate(
                    [
                      { transform: 'scale(1) rotate(0deg)' },
                      { transform: 'scale(1.22) rotate(16deg)' },
                      { transform: 'scale(1) rotate(0deg)' }
                    ],
                    { duration: 450, easing: 'cubic-bezier(0.22, 1.4, 0.36, 1)' }
                  );
                  pokeRobot('</hack mode>');
                }}
              >
                <g transform="rotate(-12 167 319)">
                  <rect x="117" y="295" width="100" height="48" rx="12" fill="#ceff42" stroke="#0b0e16" strokeWidth="3.5" />
                  <text x="167" y="327" textAnchor="middle" fontFamily="monospace" fontWeight="700" fontSize="20" fill="#0b0e16">
                    &lt;/&gt;
                  </text>
                </g>
              </g>

              {/* Interactive Plant */}
              <g
                id="plant"
                ref={plantRef}
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  plantRef.current?.animate(
                    [
                      { transform: 'rotate(0deg)' },
                      { transform: 'rotate(-8deg) scale(1.06)' },
                      { transform: 'rotate(7deg) scale(1.04)' },
                      { transform: 'rotate(0deg) scale(1)' }
                    ],
                    { duration: 520 }
                  );
                  pokeRobot('oxygen: 100%!');
                }}
              >
                <path d="M126 432H178L172 495H132Z" fill="#ff6b3d" stroke="#0b0e16" strokeWidth="3.5" strokeLinejoin="round" />
                <g className="leaf">
                  <path d="M150 430C130 402 134 376 148 358C166 380 166 408 150 430Z" fill="#ceff42" stroke="#0b0e16" strokeWidth="3" />
                  <path d="M156 428C166 402 186 386 206 378C201 406 182 426 156 428Z" fill="#ceff42" stroke="#0b0e16" strokeWidth="3" />
                  <path d="M148 432C130 420 114 420 94 425C112 439 132 439 148 432Z" fill="#ceff42" stroke="#0b0e16" strokeWidth="3" />
                </g>
              </g>

              {/* Interactive Coffee Mug */}
              <g
                id="hero-mug"
                ref={mugRef}
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  mugRef.current?.animate(
                    [
                      { transform: 'translateY(0)' },
                      { transform: 'translateY(-12px) rotate(-6deg)' },
                      { transform: 'translateY(0)' }
                    ],
                    { duration: 420 }
                  );
                  pokeRobot('caffeine +100%!');
                }}
              >
                <g className="steam" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M214 392q-7 11 0 22t0 22" />
                  <path d="M231 388q-7 11 0 22t0 22" />
                </g>
                <rect x="198" y="458" width="52" height="50" rx="11" fill="#f9f6ee" stroke="#0b0e16" strokeWidth="3.5" />
                <path d="M207 477H241" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M250 470h8a10 10 0 0 1 0 22h-8" fill="none" stroke={strokeInk} strokeWidth="3.5" />
              </g>

              {/* Interactive Terminal Laptop */}
              <g
                id="hero-laptop"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  setPresetIdx(prev => (prev + 1) % LAPTOP_PRESETS.length);
                  pokeRobot('shell cycled!');
                }}
              >
                <rect className="scr-glow" x="259" y="292" width="264" height="198" rx="24" fill="none" stroke="#ceff42" strokeWidth="3" opacity=".65" />
                <rect x="262" y="295" width="258" height="192" rx="22" fill="#0b0e16" stroke="#334155" strokeWidth="3" />
                <g id="scr" clipPath="url(#scr-clip)" fontFamily="'JetBrains Mono',monospace" fontSize="13.5">
                  <circle cx="289" cy="321" r="4" fill="#ff6b3d" />
                  <circle cx="300" cy="321" r="4" fill="#ceff42" />
                  <circle cx="312" cy="321" r="4" fill="#38bdf8" />
                  <text x="285" y="347" fill="#ceff42" fontWeight="700">{typedLines[0]}</text>
                  <text x="285" y="371" fill="#cbd5e1">{typedLines[1]}</text>
                  <text x="285" y="395" fill="#ff6b3d">{typedLines[2]}</text>
                  <text x="285" y="419" fill="#ceff42" fontWeight="700">{typedLines[3]}</text>
                  <rect id="cr" x={cursorPos.x} y={cursorPos.y} width="8" height="14" fill="#ceff42" />
                </g>
              </g>

              {/* Desk */}
              <rect x="100" y="495" width="590" height="28" rx="9" fill="#ffe24a" stroke="#0b0e16" strokeWidth="3.5" />
              <path d="M114 507H676" stroke="#0b0e16" strokeWidth="2" opacity=".2" />
              <rect x="150" y="523" width="18" height="110" rx="4" fill="#cbd5e1" stroke="#0b0e16" strokeWidth="3.5" />
              <rect x="622" y="523" width="18" height="110" rx="4" fill="#cbd5e1" stroke="#0b0e16" strokeWidth="3.5" />
              <path d="M168 561H622M168 569H622" stroke={strokeInk} strokeWidth="3" />
              <path d="M552 494C612 510 626 560 596 592C578 612 560 612 556 624" fill="none" stroke={strokeInk} strokeWidth="3" />
              <rect x="544" y="622" width="24" height="18" rx="3" transform="rotate(12 556 631)" fill="#ff6b3d" stroke="#0b0e16" strokeWidth="3" />

              {/* Expressive Cursor-Tracking Robot */}
              <g ref={rjRef}>
                <g id="robot" onClick={() => pokeRobot()} style={{ cursor: 'pointer' }}>
                  <path d="M600 494V510M626 494V510" stroke={strokeInk} strokeWidth="4" strokeLinecap="round" />
                  <path ref={armLRef} d="M585 470C575 478 568 484 560 488" fill="none" stroke={strokeInk} strokeWidth="4" strokeLinecap="round" />
                  <path ref={armRRef} d="M641 458C655 452 662 440 660 424" fill="none" stroke={strokeInk} strokeWidth="4" strokeLinecap="round" />
                  <rect x="585" y="435" width="56" height="60" rx="14" fill="#ceff42" stroke="#0b0e16" strokeWidth="3.5" />
                  <rect x="600" y="450" width="27" height="12" rx="3" fill="#f9f6ee" stroke="#0b0e16" strokeWidth="2.5" />
                  <circle cx="605" cy="478" r="2.5" fill="#0b0e16" />
                  <circle cx="621" cy="478" r="2.5" fill="#0b0e16" />
                  <g id="head">
                    <line x1="613" y1="372" x2="613" y2="358" stroke={strokeInk} strokeWidth="3.5" />
                    <circle className="ant-wave" cx="613" cy="349" r="14" fill="none" stroke="#ff6b3d" strokeWidth="2" />
                    <circle ref={antRef} cx="613" cy="349" r="8" fill="#ff6b3d" stroke="#0b0e16" strokeWidth="3" />
                    <circle cx="571" cy="402" r="7" fill="#ff6b3d" stroke="#0b0e16" strokeWidth="3" />
                    <circle cx="656" cy="402" r="7" fill="#ff6b3d" stroke="#0b0e16" strokeWidth="3" />
                    <rect x="576" y="372" width="75" height="60" rx="22" fill="#f9f6ee" stroke="#0b0e16" strokeWidth="3.5" />
                    <rect x="587" y="389" width="53" height="26" rx="13" fill="#0b0e16" />
                    <g id="eyes">
                      <circle ref={eLRef} cx="601" cy="402" r="5" fill={robotHappy ? '#38bdf8' : '#ceff42'} />
                      <circle ref={eRRef} cx="626" cy="402" r="5" fill={robotHappy ? '#38bdf8' : '#ceff42'} />
                    </g>
                  </g>
                  <rect x="560" y="340" width="110" height="170" fill="transparent" />
                </g>
              </g>

              <g opacity={showBubble ? 1 : 0} pointerEvents="none" style={{ transition: 'opacity 0.2s ease' }}>
                <rect x="405" y="318" width="175" height="38" rx="14" fill="#ffffff" stroke="#0b0e16" strokeWidth="3" />
                <path d="M572 356L590 372L588 356Z" fill="#ffffff" stroke="#0b0e16" strokeWidth="3" strokeLinejoin="round" />
                <text x="492" y="342" textAnchor="middle" fontFamily="'JetBrains Mono',monospace" fontSize="12" fontWeight="700" fill="#0b0e16">
                  {quip}
                </text>
              </g>
            </svg>
            <div className="stage-hint">
              <span>click globe · laptop · robot · mug · plant</span>
            </div>
          </div>

          <div className="fbs">
            <motion.button
              type="button"
              className="fb"
              whileHover={{ scale: 1.08, y: -3 }}
              whileTap={{ scale: 0.94 }}
              onMouseMove={handleBadgeTilt}
              onMouseLeave={resetBadgeTilt}
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <PixelIcon name="radar" size={16} /> OSINT
            </motion.button>
            <motion.button
              type="button"
              className="fb"
              whileHover={{ scale: 1.08, y: -3 }}
              whileTap={{ scale: 0.94 }}
              onMouseMove={handleBadgeTilt}
              onMouseLeave={resetBadgeTilt}
              onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: scrollBehavior() })}
            >
              <PixelIcon name="shield" size={16} /> Forensics
            </motion.button>
            <motion.button
              type="button"
              className="fb"
              whileHover={{ scale: 1.08, y: -3 }}
              whileTap={{ scale: 0.94 }}
              onMouseMove={handleBadgeTilt}
              onMouseLeave={resetBadgeTilt}
              onClick={() => document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <PixelIcon name="bolt" size={16} /> FastAPI
            </motion.button>
            <motion.button
              type="button"
              className="fb"
              whileHover={{ scale: 1.08, y: -3 }}
              whileTap={{ scale: 0.94 }}
              onMouseMove={handleBadgeTilt}
              onMouseLeave={resetBadgeTilt}
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <PixelIcon name="cpu" size={16} /> CloudGuard
            </motion.button>
          </div>
          <motion.button
            type="button"
            className="poke"
            id="poke"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => pokeRobot()}
          >
            <PixelIcon name="robot" size={16} />
            PSST — POKE THE ROBOT
          </motion.button>
        </div>

        <a className="cue" href="#work" aria-label="Scroll to work">
          <i />
          <small>SCROLL</small>
        </a>
      </section>

      <div className="marquee" aria-hidden="true">
        <div id="mq">
          {[0, 1].map(loop => (
            <div className="mq-track" key={loop}>
              <span>CYBERSECURITY &amp; DIGITAL FORENSICS</span>
              <i>◆</i>
              <span>2ND RANK CTF</span>
              <i>◆</i>
              <span>BIHAR CYBER HACKATHON 2026</span>
              <i>◆</i>
              <span>APPLIED AI &amp; OSINT</span>
              <i>◆</i>
              <span>CYBERSECURITY &amp; DIGITAL FORENSICS</span>
              <i>◆</i>
              <span>2ND RANK CTF</span>
              <i>◆</i>
              <span>BIHAR CYBER HACKATHON 2026</span>
              <i>◆</i>
              <span>APPLIED AI &amp; OSINT</span>
              <i>◆</i>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
