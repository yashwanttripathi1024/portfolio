import React, { useCallback, useEffect, useRef } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { InteractiveWords } from './InteractiveText';
import { PixelIcon } from './PixelIcon';

interface RoadAnchor {
  y: number;
  s: number;
  isMid?: boolean;
}

export const FeaturedWork: React.FC = () => {
  const featuredRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const curbRef = useRef<SVGPathElement>(null);
  const asphaltRef = useRef<SVGPathElement>(null);
  const dashesRef = useRef<SVGPathElement>(null);
  const progRef = useRef<SVGPathElement>(null);
  const carRef = useRef<SVGGElement>(null);
  const midGroupRef = useRef<SVGGElement>(null);

  const roadDataRef = useRef<{
    totalLen: number;
    anchors: RoadAnchor[];
    dotYs: number[];
    midPoints: { x: number; y: number }[];
  }>({
    totalLen: 0,
    anchors: [],
    dotYs: [],
    midPoints: []
  });

  const moveRoad = useCallback(() => {
    const featured = featuredRef.current;
    const prog = progRef.current;
    const car = carRef.current;
    const { totalLen, anchors, dotYs, midPoints } = roadDataRef.current;
    if (!featured || !prog || !car || !totalLen || anchors.length < 2 || window.innerWidth < 900) {
      return;
    }

    const fr = featured.getBoundingClientRect();
    const targetY = window.innerHeight * 0.62 - fr.top;

    let s = 0;
    const last = anchors.length - 1;
    if (targetY <= anchors[0].y) {
      s = anchors[0].s;
    } else if (targetY >= anchors[last].y) {
      s = anchors[last].s;
    } else {
      for (let i = 0; i < last; i++) {
        const a = anchors[i];
        const b = anchors[i + 1];
        if (targetY >= a.y && targetY <= b.y) {
          const span = Math.max(1, b.y - a.y);
          const t = (targetY - a.y) / span;
          let eased: number;
          if (b.isMid) {
            eased = 1.45 * t - 0.45 * t * t;
          } else if (a.isMid) {
            eased = 0.55 * t + 0.45 * t * t;
          } else {
            eased = t;
          }
          s = a.s + (b.s - a.s) * eased;
          break;
        }
      }
    }

    prog.style.strokeDashoffset = String(totalLen - s);

    const pt = prog.getPointAtLength(s);
    const sBehind = Math.max(0, s - 6);
    const sAhead = Math.min(totalLen, s + 6);
    const p1 = prog.getPointAtLength(sBehind);
    const p2 = prog.getPointAtLength(sAhead);
    const angleDeg = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI;

    car.setAttribute(
      'transform',
      `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${angleDeg.toFixed(1)})`
    );

    featured.querySelectorAll<HTMLElement>('.pj-num').forEach((numEl, idx) => {
      if (dotYs[idx] !== undefined) {
        numEl.classList.toggle('reached', targetY >= dotYs[idx] - 8);
      }
    });

    midGroupRef.current?.querySelectorAll<SVGCircleElement>('.rm-mid-ring').forEach((ring, idx) => {
      if (midPoints[idx]) {
        ring.classList.toggle('reached', targetY >= midPoints[idx].y - 6);
      }
    });
  }, []);

  const drawRoad = useCallback(() => {
    const featured = featuredRef.current;
    const svg = svgRef.current;
    const curb = curbRef.current;
    const asphalt = asphaltRef.current;
    const dashes = dashesRef.current;
    const prog = progRef.current;
    const midGroup = midGroupRef.current;
    if (!featured || !svg || !curb || !asphalt || !dashes || !prog || !midGroup) return;

    if (window.innerWidth < 900) {
      svg.style.display = 'none';
      return;
    }
    svg.style.display = '';

    const fr = featured.getBoundingClientRect();
    const cards = Array.from(featured.querySelectorAll<HTMLElement>('.pj'));
    const nums = Array.from(featured.querySelectorAll<HTMLElement>('.pj-num'));
    if (nums.length < 2 || cards.length !== nums.length) return;

    const pts = nums.map(n => {
      const r = n.getBoundingClientRect();
      return [r.left - fr.left + r.width / 2, r.top - fr.top + r.height / 2];
    });
    const bounds = cards.map(c => {
      const r = c.getBoundingClientRect();
      return { top: r.top - fr.top, bottom: r.bottom - fr.top };
    });

    svg.setAttribute('viewBox', `0 0 ${fr.width} ${fr.height}`);
    svg.style.height = `${fr.height}px`;

    const midPoints: { x: number; y: number }[] = [];
    const anchors: RoadAnchor[] = [];

    let fullD = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    const measurePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');

    const measureD = (dStr: string) => {
      measurePath.setAttribute('d', dStr);
      return measurePath.getTotalLength();
    };

    anchors.push({ y: pts[0][1], s: 0, isMid: false });

    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      const gapTop = bounds[i - 1].bottom;
      const gapBot = bounds[i].top;
      const gap = Math.max(36, gapBot - gapTop);
      const pad = Math.min(24, gap * 0.2);
      const exitY = Math.max(y0 + 16, gapTop + pad);
      const entryY = Math.min(y1 - 16, gapBot - pad);

      const midX = (x0 + x1) / 2;
      const midY = (exitY + entryY) / 2;
      midPoints.push({ x: midX, y: midY });

      const seg1 =
        ` L ${x0.toFixed(1)} ${exitY.toFixed(1)}` +
        ` C ${x0.toFixed(1)} ${((exitY + midY) / 2).toFixed(1)}, ${((x0 + midX) / 2).toFixed(1)} ${midY.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)}`;
      const seg2 =
        ` C ${((midX + x1) / 2).toFixed(1)} ${midY.toFixed(1)}, ${x1.toFixed(1)} ${((midY + entryY) / 2).toFixed(1)}, ${x1.toFixed(1)} ${entryY.toFixed(1)}` +
        ` L ${x1.toFixed(1)} ${y1.toFixed(1)}`;

      fullD += seg1;
      const sMid = measureD(fullD);
      anchors.push({ y: midY, s: sMid, isMid: true });

      fullD += seg2;
      const sEnd = measureD(fullD);
      anchors.push({ y: y1, s: sEnd, isMid: false });
    }

    [curb, asphalt, dashes, prog].forEach(p => p.setAttribute('d', fullD));
    const totalLen = prog.getTotalLength();
    prog.style.strokeDasharray = String(totalLen);

    midGroup.innerHTML = midPoints
      .map(
        (mp, idx) =>
          `<g transform="translate(${mp.x.toFixed(1)}, ${mp.y.toFixed(1)})" data-mid="${idx}">
            <circle class="rm-mid-ring" r="11" />
            <circle class="rm-mid-core" r="4" />
          </g>`
      )
      .join('');

    roadDataRef.current = {
      totalLen,
      anchors,
      dotYs: pts.map(p => p[1]),
      midPoints
    };

    moveRoad();
  }, [moveRoad]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          moveRoad();
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', drawRoad);
    const ro = 'ResizeObserver' in window && featuredRef.current
      ? new ResizeObserver(drawRoad)
      : null;
    if (ro && featuredRef.current) ro.observe(featuredRef.current);

    requestAnimationFrame(drawRoad);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', drawRoad);
      ro?.disconnect();
    };
  }, [drawRoad, moveRoad]);

  return (
    <section id="work">
      <p className="eyebrow">
        <b>01</b> SELECTED WORK
      </p>
      <div className="head kpi-fx">
        <h3>
          <InteractiveWords text="Real products," /> <em>built</em>{' '}
          <InteractiveWords text="and in motion." />
        </h3>
        <p>
          <InteractiveWords text="Shipped tools live on GitHub alongside active builds currently in development. Scroll to drive the 3D roadster down the roadmap." />
        </p>
      </div>
      <div id="featured" ref={featuredRef}>
        {PROJECTS.map((p, idx) => (
          <article
            key={p.name}
            className="pj"
            style={
              {
                '--fc': p.frameColor,
                '--pbg': p.cardBgVar
              } as React.CSSProperties
            }
          >
            <div className="pj-info kpi-fx">
              <span className="pj-num" aria-hidden="true">
                0{idx + 1}
              </span>
              <span className={`pj-badge ${p.inDevelopment ? 'dev' : ''}`}>
                <PixelIcon name={p.inDevelopment ? 'wrench' : p.pixelIcon} size={14} />
                {p.badge}
              </span>
              <h4>
                <InteractiveWords text={p.name} />
              </h4>
              <p className="pj-sub">
                <InteractiveWords text={p.sub} />
              </p>
              <p>
                <InteractiveWords text={p.desc} />
              </p>
              <ul className="pj-bul">
                {p.bullets.map(t => (
                  <li key={t}>
                    <InteractiveWords text={t} />
                  </li>
                ))}
              </ul>
              <div className="pj-tags">
                {p.tags.map(t => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="pj-links">
                {p.gh ? (
                  <a
                    href={p.gh}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn solid-white"
                    data-mag
                  >
                    <PixelIcon name="github" size={16} />
                    Code
                    <PixelIcon name="arrowUpRight" size={14} />
                  </a>
                ) : (
                  <span className="dev-pill">
                    <PixelIcon name="wrench" size={15} />
                    In Development Phase
                  </span>
                )}
              </div>
            </div>

            <div
              className="pj-img"
              style={
                {
                  '--pc': p.color,
                  aspectRatio: p.imgAspect || '16 / 10'
                } as React.CSSProperties
              }
              onMouseMove={e => {
                const el = e.currentTarget;
                const r = el.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - 0.5;
                const y = (e.clientY - r.top) / r.height - 0.5;
                el.style.transform = `perspective(800px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) scale(1.02)`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = '';
              }}
            >
              {p.img ? (
                <img src={p.img} alt={`${p.name} preview`} loading="lazy" />
              ) : (
                <div className="pj-mock">
                  <div className="pj-mock-ico">
                    <PixelIcon name={p.pixelIcon} size={32} />
                  </div>
                  <div className="pj-mock-title">{p.name}</div>
                  <small>{p.sub}</small>
                  <div className="pj-mock-bars">
                    <span style={{ width: '68%' }} />
                    <span style={{ width: '44%' }} />
                    <span style={{ width: '28%' }} />
                  </div>
                </div>
              )}
            </div>
          </article>
        ))}

        <svg ref={svgRef} className="roadmap" aria-hidden="true">
          <defs>
            <linearGradient id="rm-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ceff42" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#ff5a26" />
            </linearGradient>
            <linearGradient id="car-beam" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="rgba(253, 224, 71, 0.72)" />
              <stop offset="100%" stopColor="rgba(253, 224, 71, 0)" />
            </linearGradient>
            <linearGradient id="car-body" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e4ff75" />
              <stop offset="55%" stopColor="#ceff42" />
              <stop offset="100%" stopColor="#84cc16" />
            </linearGradient>
            <linearGradient id="car-glass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="45%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>
          <path ref={curbRef} className="rm-curb" />
          <path ref={asphaltRef} className="rm-asphalt" />
          <path ref={dashesRef} className="rm-dashes" />
          <path ref={progRef} className="rm-prog" stroke="url(#rm-grad)" />
          <g ref={midGroupRef} />

          {/* 3D-Styled Sports Cyber-Roadster driving along the road */}
          <g ref={carRef} className="rm-car">
            {/* Soft 3D ground drop shadow */}
            <rect x="-25" y="-12" width="50" height="28" rx="9" fill="rgba(2, 6, 23, 0.45)" />

            {/* Forward headlight beams */}
            <polygon points="21,-8 68,-21 68,-1 21,-3" fill="url(#car-beam)" />
            <polygon points="21,3 68,1 68,21 21,8" fill="url(#car-beam)" />

            {/* Rear speed glow trail */}
            <line x1="-26" y1="-7" x2="-40" y2="-7" stroke="#ff5a26" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
            <line x1="-26" y1="7" x2="-40" y2="7" stroke="#ff5a26" strokeWidth="3" strokeLinecap="round" opacity="0.85" />

            {/* 4 Wheels */}
            <rect x="-18" y="-17" width="11" height="5" rx="2" fill="#0b0e16" stroke="#475569" strokeWidth="1" />
            <rect x="8" y="-17" width="11" height="5" rx="2" fill="#0b0e16" stroke="#475569" strokeWidth="1" />
            <rect x="-18" y="12" width="11" height="5" rx="2" fill="#0b0e16" stroke="#475569" strokeWidth="1" />
            <rect x="8" y="12" width="11" height="5" rx="2" fill="#0b0e16" stroke="#475569" strokeWidth="1" />

            {/* 3D Aero Lower Side Skirts */}
            <rect x="-24" y="-14" width="48" height="28" rx="8" fill="#1d4ed8" stroke="#0b0e16" strokeWidth="2.4" />

            {/* Sculpted Main Chassis */}
            <path
              d="M -22,-12 L 15,-12 Q 25,-11 26,0 Q 25,11 15,12 L -22,12 Q -25,10 -25,0 Q -25,-10 -22,-12 Z"
              fill="url(#car-body)"
              stroke="#0b0e16"
              strokeWidth="2.4"
            />

            {/* Hood Racing Stripes & Vents */}
            <rect x="8" y="-4" width="14" height="3" rx="1" fill="#2563eb" />
            <rect x="8" y="1" width="14" height="3" rx="1" fill="#2563eb" />

            {/* 3D Wraparound Windshield & Cabin */}
            <path
              d="M -11,-9 L 6,-9 Q 12,-7 12,0 Q 12,7 6,9 L -11,9 Q -14,6 -14,0 Q -14,-6 -11,-9 Z"
              fill="url(#car-glass)"
              stroke="#0b0e16"
              strokeWidth="2"
            />
            {/* Roof 3D Bevel Highlight */}
            <rect x="-9" y="-5.5" width="11" height="11" rx="3" fill="#ceff42" stroke="#0b0e16" strokeWidth="1.6" />
            <line x1="-6" y1="-3" x2="0" y2="-3" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />

            {/* Rear Wing Spoiler */}
            <rect x="-25" y="-12" width="5" height="24" rx="2" fill="#ff5a26" stroke="#0b0e16" strokeWidth="2" />

            {/* Headlights & Tail-lights */}
            <rect x="21" y="-9" width="4" height="4" rx="1" fill="#fef08a" />
            <rect x="21" y="5" width="4" height="4" rx="1" fill="#fef08a" />
            <rect x="-24" y="-9" width="3" height="4" rx="1" fill="#ff5a26" />
            <rect x="-24" y="5" width="3" height="4" rx="1" fill="#ff5a26" />
          </g>
        </svg>
      </div>
    </section>
  );
};
