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

  const worldRef = useRef<SVGGElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const padRef = useRef<HTMLDivElement>(null);
  const cvsRef = useRef<HTMLCanvasElement>(null);
  const bgRef = useRef<HTMLCanvasElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number; k: 0 | 1 };

  const launchRocket = () => {
    if (launchingRef.current) return;
    launchingRef.current = true;
    const cvs = cvsRef.current!;
    const ctx = cvs.getContext('2d')!;
    const bg = bgRef.current!;
    const bctx = bg.getContext('2d')!;
    const PLANETS = [
      { a: 430, x: 70, r: 24, c: ['#fecaca', '#b91c1c'], ring: false },
      { a: 760, x: 360, r: 42, c: ['#fde68a', '#d97706'], ring: true },
      { a: 1050, x: 95, r: 19, c: ['#a5f3fc', '#0e7490'], ring: false },
      { a: 1330, x: 335, r: 56, c: ['#ddd6fe', '#5b21b6'], ring: true },
      { a: 1620, x: 120, r: 30, c: ['#bbf7d0', '#15803d'], ring: false }
    ];
    const rk = rkwRef.current!;
    const world = worldRef.current!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const parts: P[] = [];
    const streaks = Array.from({ length: 36 }, () => ({ x: Math.random() * 440, y: Math.random() * 470, l: 14 + Math.random() * 40 }));

    // timeline (seconds)
    const T_IGN = 1.95, T_LIFT = 2.9, ASC = 3.8, T_MECO = T_LIFT + ASC, ORB = 1.3, DESC = 3.6;
    const T_DESC = T_MECO + ORB, T_END = T_DESC + DESC;
    const PEAK = 1700, CAM = 190;
    let t0 = 0, last = 0, prevWorld = 0, label = '', landedBurst = false;
    const setLabel = (txt: string) => {
      if (txt === label) return;
      label = txt;
      setCountdownText(txt);
      setBunkerStatus(txt.length > 7 ? 'GO' : txt || 'READY');
    };
    const spawn = (p: P) => parts.push(p);

    const frame = (now: number) => {
      if (!t0) { t0 = now; last = now; }
      const t = (now - t0) / 1000;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // altitude + thrust
      let alt = 0, thrust = 0, phase = 'count';
      if (t >= T_IGN) { phase = 'ignite'; thrust = Math.min(1, (t - T_IGN) / (T_LIFT - T_IGN)) * 0.85; }
      if (t >= T_LIFT) {
        phase = 'ascent';
        const s = Math.min(1, (t - T_LIFT) / ASC);
        alt = PEAK * Math.pow(s, 2.4);
        thrust = 1;
      }
      if (t >= T_MECO) { phase = 'orbit'; alt = PEAK + Math.sin((t - T_MECO) * 3) * 14; thrust = 0; }
      if (t >= T_DESC) {
        phase = 'descent';
        const p = Math.min(1, (t - T_DESC) / DESC);
        alt = PEAK * Math.pow(1 - p, 2);
        thrust = p > 0.3 ? 0.55 + 0.45 * p : 0;
      }
      const vel = Math.abs(PEAK * (phase === 'ascent' ? 2.4 * Math.pow((t - T_LIFT) / ASC, 1.4) / ASC : phase === 'descent' ? 2 * (1 - Math.min(1, (t - T_DESC) / DESC)) / DESC : 0));

      // camera: rocket rises to CAM then the world falls away
      const screenAlt = Math.min(alt, CAM);
      const worldY = Math.max(0, alt - CAM);
      const dWorld = worldY - prevWorld;
      prevWorld = worldY;

      // sway + shake
      const sway = phase === 'ascent' ? Math.sin(t * 2.1) * Math.min(1, (t - T_LIFT) / 1.5) * (1 - (t - T_LIFT) / ASC * 0.6) : 0;
      const shake = phase === 'ignite' ? 0.4 + 2.2 * thrust : phase === 'ascent' ? Math.max(0.8, 3.2 - (t - T_LIFT) * 1.2) : phase === 'descent' ? thrust * 1.4 : 0;
      const sx = reduce ? 0 : (Math.random() - 0.5) * shake;
      const sy = reduce ? 0 : (Math.random() - 0.5) * shake;
      if (viewRef.current) viewRef.current.style.transform = `translate(${sx}px, ${sy}px)`;
      rk.style.transform = `translate(${sway * 7 + sx}px, ${-screenAlt + sy}px) rotate(${sway * 3.2}deg)`;
      world.style.transform = `translateY(${worldY}px)`;

      // pylon arm retracts at T-1
      if (tarmRef.current) {
        const k = Math.min(1, Math.max(0, (t - 1.3) / 0.7));
        const back = phase === 'descent' && t > T_END - 0.6 ? 0 : 1;
        tarmRef.current.style.transform = `translateX(${-88 * k * back}px)`;
      }

      // flame
      if (flRef.current) {
        const flick = 0.85 + Math.random() * 0.3;
        const f = thrust * flick * (1 + Math.min(0.7, vel / 1500));
        flRef.current.style.opacity = thrust > 0.02 ? '1' : '0';
        flRef.current.style.transform = `scaleY(${f.toFixed(2)}) scaleX(${(0.8 + Math.random() * 0.3).toFixed(2)})`;
      }

      // sky darkens with altitude
      if (padRef.current) padRef.current.style.setProperty('--sky', String(0.5 + 0.45 * Math.min(1, alt / 900)));

      // labels + hud
      if (t < T_IGN) setLabel(t < 0.65 ? '3' : t < 1.3 ? '2' : '1');
      else if (t < T_LIFT) setLabel('IGNITION');
      else if (t < T_MECO) setLabel(t < T_LIFT + 0.8 ? 'LIFTOFF' : '');
      else if (t < T_DESC) setLabel('ORBIT ✓');
      else if (t < T_END - 0.4) setLabel(t < T_DESC + 0.9 ? 'RE-ENTRY' : '');
      else setLabel('TOUCHDOWN');
      if (hudRef.current) hudRef.current.textContent = `ALT ${(alt * 0.12).toFixed(1)} km · V ${(vel * 0.0075).toFixed(2)} km/s`;

      // particles
      const nx = 210 + sway * 7, ny = 376 - screenAlt;
      if (!reduce && thrust > 0.05) {
        const n = alt < 150 ? 4 : 2;
        for (let i = 0; i < n; i++) {
          if (alt < 150) {
            const dir = Math.random() < 0.5 ? -1 : 1;
            spawn({ x: 210 + dir * 8, y: 394 + worldY, vx: dir * (50 + Math.random() * 150) * thrust, vy: -Math.random() * 14, life: 0, max: 1.4 + Math.random(), r: 5 + Math.random() * 8, k: 0 });
          }
          spawn({ x: nx + (Math.random() - 0.5) * 12, y: ny + 2, vx: (Math.random() - 0.5) * 50, vy: 160 + Math.random() * 220 + vel * 0.3, life: 0, max: 0.5 + Math.random() * 0.4, r: 2 + Math.random() * 3, k: 1 });
        }
      }
      if (phase === 'descent' && t >= T_END - 0.05 && !landedBurst) {
        landedBurst = true;
        for (let i = 0; i < 46; i++) {
          const a = Math.PI * (Math.random() < 0.5 ? 0 : 1) + (Math.random() - 0.5) * 0.35;
          spawn({ x: 210, y: 394, vx: Math.cos(a) * (60 + Math.random() * 190), vy: -Math.random() * 18, life: 0, max: 1.3 + Math.random(), r: 5 + Math.random() * 9, k: 0 });
        }
      }

      // draw
      const cw = cvs.clientWidth, ch = cvs.clientHeight, dpr = 0.45;
      if (cvs.width !== cw * dpr || cvs.height !== ch * dpr) { cvs.width = cw * dpr; cvs.height = ch * dpr; }
      const sc = (cw / 440) * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      ctx.setTransform(sc, 0, 0, sc, 0, 0);

      // planets drift past (and back down again on re-entry)
      if (bg.width !== cvs.width || bg.height !== cvs.height) { bg.width = cvs.width; bg.height = cvs.height; }
      bctx.setTransform(1, 0, 0, 1, 0, 0);
      bctx.clearRect(0, 0, bg.width, bg.height);
      bctx.setTransform(sc, 0, 0, sc, 0, 0);
      PLANETS.forEach(pl => {
        const y = 186 - (pl.a - alt) * 0.9;
        if (y < -90 || y > 560) return;
        const r = pl.r * (1 + Math.max(0, 1 - Math.abs(pl.a - alt) / 500) * 0.35);
        bctx.globalAlpha = Math.min(1, alt / 160);
        if (pl.ring) { bctx.strokeStyle = 'rgba(255,255,255,.55)'; bctx.lineWidth = 3; bctx.beginPath(); bctx.ellipse(pl.x, y, r * 1.75, r * 0.45, -0.35, Math.PI, Math.PI * 2); bctx.stroke(); }
        const g = bctx.createRadialGradient(pl.x - r * 0.4, y - r * 0.4, r * 0.1, pl.x, y, r);
        g.addColorStop(0, pl.c[0]); g.addColorStop(1, pl.c[1]);
        bctx.fillStyle = g; bctx.beginPath(); bctx.arc(pl.x, y, r, 0, 6.283); bctx.fill();
        if (pl.ring) { bctx.beginPath(); bctx.ellipse(pl.x, y, r * 1.75, r * 0.45, -0.35, 0, Math.PI); bctx.stroke(); }
        bctx.globalAlpha = 1;
      });

      // speed streaks
      const sp = Math.min(1, vel / 900);
      if (sp > 0.05) {
        ctx.strokeStyle = `rgba(255,255,255,${(0.5 * sp).toFixed(2)})`;
        ctx.lineWidth = 1.2;
        streaks.forEach(s => {
          s.y += (vel * 0.9 + 80) * dt;
          if (s.y > 490) { s.y = -50; s.x = Math.random() * 440; }
          ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x, s.y - s.l * (0.4 + sp * 1.6)); ctx.stroke();
        });
      }

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life += dt;
        if (p.life >= p.max) { parts.splice(i, 1); continue; }
        p.x += p.vx * dt; p.y += p.vy * dt + dWorld;
        const u = p.life / p.max;
        if (p.k === 0) {
          p.vx *= 0.985;
          ctx.fillStyle = `rgba(${u < 0.25 ? '255,190,120' : '226,232,240'},${(0.5 * (1 - u)).toFixed(2)})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1 + u * 2.2), 0, 6.283); ctx.fill();
        } else {
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = u < 0.4 ? `rgba(206,255,66,${(1 - u).toFixed(2)})` : `rgba(255,107,61,${(1 - u).toFixed(2)})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1 - u * 0.6), 0, 6.283); ctx.fill();
          ctx.globalCompositeOperation = 'source-over';
        }
      }

      // engine glow on the pad
      if (alt < 140 && thrust > 0.1) {
        const g = ctx.createRadialGradient(210, 396 + worldY, 4, 210, 396 + worldY, 90);
        g.addColorStop(0, `rgba(255,170,80,${(0.5 * thrust).toFixed(2)})`);
        g.addColorStop(1, 'rgba(255,107,61,0)');
        ctx.fillStyle = g; ctx.fillRect(100, 300 + worldY, 220, 160);
      }

      if (t < T_END + 0.9) {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        rk.style.transform = ''; world.style.transform = '';
        if (viewRef.current) viewRef.current.style.transform = '';
        if (flRef.current) flRef.current.style.opacity = '0';
        ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cvs.width, cvs.height);
        bctx.setTransform(1, 0, 0, 1, 0, 0); bctx.clearRect(0, 0, bg.width, bg.height);
        padRef.current?.style.setProperty('--sky', '0.5');
        if (hudRef.current) hudRef.current.textContent = 'ALT 0.0 km · V 0.00 km/s';
        setCountdownText(''); setBunkerStatus('READY'); label = '';
        launchingRef.current = false;
      }
    };
    rafRef.current = requestAnimationFrame(frame);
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
          <button className="btn ghost big" type="button" onClick={handleCopyEmail}>
            <PixelIcon name={copiedEmail ? 'check' : 'copy'} size={16} />
            {copiedEmail ? 'Copied' : 'Copy email'}
          </button>
        </div>

        <div className="lks">
          <a
            className="lk"
            href="https://github.com/yashwanttripathi1024"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="ico gh">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
            </span>
            <span className="t">
              <b>GitHub</b>
              <small>CODE · @yashwanttripathi1024</small>
            </span>
            <span className="ar">↗</span>
          </a>

          <a
            className="lk"
            href="https://www.linkedin.com/in/yashwant-tripathi-lu"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="ico li">
              <PixelIcon name="linkedin" size={20} />
            </span>
            <span className="t">
              <b>LinkedIn</b>
              <small>NETWORK · yashwant-tripathi-lu</small>
            </span>
            <span className="ar">↗</span>
          </a>

          <a
            className="lk"
            href={GMAIL_COMPOSE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="ico gm">
              <PixelIcon name="mail" size={20} />
            </span>
            <span className="t">
              <b>Gmail</b>
              <small>MESSAGE · compose in Gmail</small>
            </span>
            <span className="ar">↗</span>
          </a>

          <a
            className="lk lk-ig"
            href="https://www.instagram.com/want._.yash/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="ico igc">
              <PixelIcon name="instagram" size={20} />
            </span>
            <span className="t">
              <b>Instagram</b>
              <small>LIFE · @want._.yash</small>
            </span>
            <span className="ar">↗</span>
          </a>

          <a
            className="lk lk-res"
            href={RESUME_URL}
            download={RESUME_FILENAME}
            onClick={e => {
              e.preventDefault();
              downloadResume();
            }}
          >
            <span className="ico rs">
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

      <div className="pad" ref={padRef}>
        <div className="cd" aria-live="polite">
          {countdownText}
        </div>
        <div className="pad-view" ref={viewRef}>
        <canvas ref={bgRef} className="pad-bg" aria-hidden="true" />
        <canvas ref={cvsRef} className="pad-fx" aria-hidden="true" />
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
          <g ref={worldRef}>
          <rect x="0" y="398" width="440" height="400" fill="#0b0e16" />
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
          </g>
          <g
            ref={rkwRef}
            id="rkw"
            style={{ cursor: 'pointer', transformBox: 'view-box', transformOrigin: '210px 300px' }}
            tabIndex={0}
            role="button"
            aria-label="Launch the spaceship"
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
        </div>
        <div className="hud" ref={hudRef} aria-hidden="true">ALT 0.0 km · V 0.00 km/s</div>
        <button className="btn lime" type="button" onClick={launchRocket}>
          <PixelIcon name="rocket" size={16} />
          Launch
        </button>
        <small className="lh">click the spaceship or the button · it returns safely</small>
      </div>
    </section>
  );
};
