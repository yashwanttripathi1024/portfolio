document.addEventListener('DOMContentLoaded', () => {
  /* ── Helpers ── */
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const esc = str => String(str).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));

  /* =========================================================
     1. CUSTOM CURSOR & UNIVERSAL INTERACTIVITY (ZERO-LAG GPU)
     ========================================================= */
  const cur = $('.cur');
  const dot = $('.dot');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Make section headings & copy words subtly reactive to cursor */
  $$('.head h3, .head p, .eyebrow, .contact h3, .sub2').forEach(el => {
    Array.from(el.childNodes).forEach(node => {
      if (node.nodeType === 3 && node.textContent.trim()) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(part => {
          if (/^\s+$/.test(part) || !part) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const sp = document.createElement('span');
            sp.className = 'word-hit';
            sp.textContent = part;
            frag.appendChild(sp);
          }
        });
        node.replaceWith(frag);
      }
    });
  });

  if (finePointer && cur && dot) {
    let mx = 0, my = 0, cx = 0, cy = 0, raf = 0, fxEl = null, fxPend = 0;

    function animCur() {
      cx += (mx - cx) * 0.26;
      cy += (my - cy) * 0.26;
      cur.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      if (Math.abs(mx - cx) > 0.3 || Math.abs(my - cy) > 0.3) {
        raf = requestAnimationFrame(animCur);
      } else {
        raf = 0;
      }
    }

    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      cur.style.opacity = '1';
      dot.style.opacity = '1';
      if (!raf) raf = requestAnimationFrame(animCur);

      const fx = e.target.closest('.kpi-fx');
      if (fx !== fxEl) fxEl = fx;
      if (fxEl && !fxPend) {
        fxPend = 1;
        const cx2 = e.clientX, cy2 = e.clientY, targetFx = fxEl;
        requestAnimationFrame(() => {
          fxPend = 0;
          const r = targetFx.getBoundingClientRect();
          targetFx.style.setProperty('--gx', (cx2 - r.left) + 'px');
          targetFx.style.setProperty('--gy', (cy2 - r.top) + 'px');
        });
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      cur.style.opacity = '0';
      dot.style.opacity = '0';
    });

    document.addEventListener('mouseover', e => {
      const hit = e.target.closest('a, button, [data-mag], .pn, .ak-card, .kpi-tile, .proj-ref, .l1, #robot, .route-btn');
      const txt = e.target.closest('.word-hit, h1, h3, h4, h5, .abt-cont, .pj-sub');
      cur.classList.toggle('big', !!hit);
      cur.classList.toggle('txt', !hit && !!txt);
    });
  }

  /* Every piece of text reacts subtly to the cursor */
  let hotEl = null;
  const TXT = 'p,h4,h5,li,dd,dt,small,.sk-chip,.edu-pill,.road-desc,.route-btn span';
  document.addEventListener('mouseover', e => {
    const t = e.target.closest(TXT);
    if (t === hotEl) return;
    if (hotEl) hotEl.classList.remove('tx-hot');
    hotEl = t && t.closest('main') ? t : null;
    if (hotEl) hotEl.classList.add('tx-hot');
  }, { passive: true });

  /* =========================================================
     2. SCROLL PROGRESS BAR & BACK TO TOP
     ========================================================= */
  const prog = $('.prog');
  const bttFloat = $('#btt-float');
  const navLinks = $$('#nav a');
  const sections = $$('section[id]');

  function onScroll() {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog) prog.style.width = h > 0 ? (window.scrollY / h * 100) + '%' : '0%';

    let current = 'home';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 220) current = s.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('on', a.getAttribute('href') === '#' + current);
    });

    const hero = $('#home');
    if (bttFloat && hero) {
      bttFloat.classList.toggle('vis', window.scrollY > hero.offsetHeight * 0.75);
    }
  }

  let sp = 0;
  window.addEventListener('scroll', () => {
    if (!sp) {
      sp = 1;
      requestAnimationFrame(() => { sp = 0; onScroll(); });
    }
  }, { passive: true });

  [bttFloat, $('#btt-footer')].forEach(btn => {
    if (!btn) return;
    btn.addEventListener('click', e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = $(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* =========================================================
     3. REVEAL ON SCROLL
     ========================================================= */
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('vis');
        revObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  $$('.rv').forEach(el => revObs.observe(el));

  /* =========================================================
     4. CONCISE MARQUEE
     ========================================================= */
  const mqEl = $('#mq');
  if (mqEl) {
    const pillars = [
      'CYBERSECURITY &amp; DIGITAL FORENSICS',
      '2ND RANK CTF',
      'BIHAR CYBER HACKATHON 2026',
      'APPLIED AI &amp; OSINT'
    ];
    const mqSeg = pillars.map(item => `<span>${item}</span><i aria-hidden="true">◆</i>`).join('');
    const mqFull = mqSeg.repeat(2);
    mqEl.innerHTML = `<div class="mq-track">${mqFull}</div><div class="mq-track">${mqFull}</div>`;
  }

  /* =========================================================
     5. HERO TERMINAL TYPEWRITER (CLIPPED INSIDE SCREEN)
     ========================================================= */
  const LINES = [
    { id: 't1', txt: '$ nmap -sV 10.0.0.0/24' },
    { id: 't2', txt: 'PORT   STATE  SERVICE' },
    { id: 't3', txt: '443/tcp open  https' },
    { id: 't4', txt: '$ cloudguard --scan ✓' }
  ];
  const crEl = $('#cr');
  let lineIdx = 0, charIdx = 0;

  function typeTick() {
    if (lineIdx >= LINES.length) {
      setTimeout(() => {
        LINES.forEach(l => { const el = $(`#${l.id}`); if (el) el.textContent = ''; });
        lineIdx = 0;
        charIdx = 0;
        if (crEl) { crEl.setAttribute('x', '285'); crEl.setAttribute('y', '336'); }
        typeTick();
      }, 2800);
      return;
    }

    const line = LINES[lineIdx];
    const el = $(`#${line.id}`);
    if (!el) return;

    if (charIdx <= line.txt.length) {
      el.textContent = line.txt.slice(0, charIdx);
      const curX = Math.min(494, 285 + charIdx * 8.1);
      const curY = 336 + lineIdx * 24;
      if (crEl) {
        crEl.setAttribute('x', String(curX));
        crEl.setAttribute('y', String(curY));
      }
      charIdx++;
      setTimeout(typeTick, 55);
    } else {
      charIdx = 0;
      lineIdx++;
      setTimeout(typeTick, 180);
    }
  }
  typeTick();

  /* =========================================================
     6. HERO ROBOT POKE, PARALLAX, BADGES & GREETING COLOR
     ========================================================= */
  const QUIPS = [
    "poke? I'm debugging!",
    "OSINT engaged ☕",
    "nmap says hi 👋",
    "need a CVE? ask me!",
    "building CivicLens…",
    "forensics mode ON 🔍"
  ];

  function pokeRobot() {
    const rj = $('#rj');
    const arm = $('#arm');
    const ant = $('#ant');
    const eL = $('#eL');
    const eR = $('#eR');
    const bub = $('#bub');
    const bt = $('#bt');

    if (rj) {
      rj.animate([
        { transform: 'translateY(0)' },
        { transform: 'translateY(-22px)' },
        { transform: 'translateY(0)' },
        { transform: 'translateY(-7px)' },
        { transform: 'translateY(0)' }
      ], { duration: 550, easing: 'ease-out' });
    }

    if (arm) {
      arm.style.transformOrigin = '641px 458px';
      arm.animate([
        { transform: 'rotate(0deg)' },
        { transform: 'rotate(-28deg)' },
        { transform: 'rotate(10deg)' },
        { transform: 'rotate(-24deg)' },
        { transform: 'rotate(0deg)' }
      ], { duration: 650, easing: 'ease-in-out' });
    }

    if (ant) {
      ant.animate([
        { fill: '#ff6b3d' },
        { fill: '#ceff42' },
        { fill: '#5468ff' },
        { fill: '#ff6b3d' }
      ], { duration: 600, easing: 'linear' });
    }

    if (eL && eR) {
      [eL, eR].forEach(eye => {
        eye.animate([
          { r: '5' },
          { r: '7.5' },
          { r: '5' }
        ], { duration: 420, easing: 'ease-out' });
      });
    }

    if (bub && bt) {
      bt.textContent = QUIPS[Math.floor(Math.random() * QUIPS.length)];
      bub.animate([
        { opacity: 0 },
        { opacity: 1, offset: 0.1 },
        { opacity: 1, offset: 0.85 },
        { opacity: 0 }
      ], { duration: 2400, fill: 'forwards' });
    }
  }

  const robotEl = $('#robot');
  const pokeBtn = $('#poke');
  if (robotEl) robotEl.addEventListener('click', pokeRobot);
  if (pokeBtn) pokeBtn.addEventListener('click', pokeRobot);

  const artEl = $('#art');
  if (artEl && finePointer) {
    artEl.addEventListener('mousemove', e => {
      const r = artEl.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      artEl.querySelectorAll('[data-d]').forEach(layer => {
        const d = Number(layer.dataset.d) || 3;
        layer.style.transform = `translate(${nx * d * 3}px, ${ny * d * 3}px)`;
      });
    });
    artEl.addEventListener('mouseleave', () => {
      artEl.querySelectorAll('[data-d]').forEach(layer => {
        layer.style.transform = 'translate(0, 0)';
      });
    });
  }

  const HERO_COLORS = ['#ceff42', '#ff7a4d', '#7c8cff', '#38bdf8', '#f4f1ea'];
  let heroColorIdx = -1;
  const l1 = $('.l1');
  if (l1) {
    const cycleGreeting = () => {
      heroColorIdx = (heroColorIdx + 1) % HERO_COLORS.length;
      l1.style.color = HERO_COLORS[heroColorIdx];
      l1.setAttribute('aria-pressed', 'true');
    };
    l1.addEventListener('click', cycleGreeting);
    l1.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        cycleGreeting();
      }
    });
  }

  $$('[data-tilt]').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(500px) rotateX(${-y * 18}deg) rotateY(${x * 18}deg) translateY(-2px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  /* Magnetic subtle pull */
  if (finePointer) {
    $$('[data-mag]').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = Math.max(-7, Math.min(7, (e.clientX - r.left - r.width / 2) * 0.18));
        const y = Math.max(-7, Math.min(7, (e.clientY - r.top - r.height / 2) * 0.18));
        el.style.setProperty('--mx', x + 'px');
        el.style.setProperty('--my', y + 'px');
      });
      el.addEventListener('mouseleave', () => {
        el.style.setProperty('--mx', '0px');
        el.style.setProperty('--my', '0px');
      });
    });
  }

  /* =========================================================
     7. FEATURED WORK (#featured) & ACTUAL NON-OVERLAPPING ROAD
     ========================================================= */
  const PROJECTS = [
    {
      name: 'CloudGuard',
      sub: 'Offline AWS-Style Security Config Analyzer',
      img: 'cloudguard.webp',
      desc: 'Python scanner for simulated AWS-style security-group JSON. Flags unrestricted IPv4/IPv6 access and risky TCP ports, then writes JSON and searchable HTML reports with severity and remediation. Unit-tested; never connects to live AWS.',
      tags: ['Python', 'JSON', 'Pytest', 'Security'],
      gh: 'https://github.com/yashwanttripathi1024/CloudGuard',
      color: 'linear-gradient(145deg, #1b2554, #0f1530)',
      badge: 'SECURITY SCANNER',
      emoji: '🛡'
    },
    {
      name: 'CivicLens',
      sub: 'AI Public Grievance Prioritization Platform',
      desc: 'Team-built grievance platform: complaint intake, category classification, department assignment, SLA tracking and status history. Shortlisted at Bihar Cyber Hackathon 2026 (Team CH26-79SF).',
      tags: ['Python', 'FastAPI', 'SQLite', 'REST APIs'],
      gh: 'https://github.com/yashwanttripathi1024/CivicLens',
      color: 'linear-gradient(145deg, #431d21, #1e1017)',
      badge: 'HACKATHON SHORTLIST',
      emoji: '🏛'
    },
    {
      name: 'ThreatLens',
      sub: 'OSINT Link & Evidence Mapper',
      desc: 'Collects, links, and visualizes OSINT data points. Chain-of-custody tracking ensures every finding traces to its source. Graph-based evidence correlation.',
      tags: ['Python', 'FastAPI', 'OSINT', 'Graph'],
      gh: 'https://github.com/yashwanttripathi1024/ThreatLens',
      color: 'linear-gradient(145deg, #192e22, #0f1b19)',
      badge: 'OSINT & FORENSICS',
      emoji: '🔍'
    },
    {
      name: 'FasalSetu',
      sub: 'Hindi-First AI Tooling for Farmers',
      desc: 'AI Kaushal build: Hindi-language farming assistant with crop advisory, weather integration, and market price lookups. Mobile-first, accessibility-focused.',
      tags: ['Python', 'AI', 'Hindi NLP', 'Mobile'],
      gh: 'https://github.com/yashwanttripathi1024/FasalSetu',
      color: 'linear-gradient(145deg, #3c2b14, #1b1712)',
      badge: 'LINKEDIN FEATURED',
      emoji: '🌾'
    },
    {
      name: 'CampusLoop',
      sub: 'Student Marketplace (In Development)',
      desc: 'Flask marketplace for selling and renting items: user accounts, listings, booking requests, payment-status handling and OTP-based pickup/return confirmation.',
      tags: ['Python', 'Flask', 'SQLAlchemy', 'SQLite'],
      gh: 'https://github.com/yashwanttripathi1024/CampusLoop',
      color: 'linear-gradient(145deg, #16333a, #0e1b24)',
      badge: 'CAMPUS PLATFORM',
      emoji: '🎓'
    }
  ];

  const featured = $('#featured');
  if (featured) {
    const PTS = {
      CloudGuard: ['Reads simulated AWS-style security-group JSON, with no live AWS connection', 'Flags open IPv4/IPv6 access and selected risky TCP ports', 'Writes JSON and searchable HTML with severity and remediation', 'Covered by automated unit tests'],
      CivicLens: ['Complaint intake, category classification and department assignment', 'SLA tracking with a full status history', 'Public-source YouTube monitoring via the YouTube Data API'],
      ThreatLens: ['Links IPs, domains and emails as an evidence graph', 'Keeps chain-of-custody metadata on every finding', 'Vanilla HTML/CSS/JS frontend, FastAPI-ready'],
      FasalSetu: ['Mandi price advisory for Uttar Pradesh farmers', 'Hindi-first interface under the Saarthi AI name', 'Built as a hackathon deliverable'],
      CampusLoop: ['User accounts, listings and booking requests', 'Payment-status handling', 'OTP confirmation at pickup and return']
    };
    const FRAME = ['#ceff42', '#ff6b3d', '#5468ff', '#e879f9', '#14c8a0'];
    featured.innerHTML = PROJECTS.map((p, idx) => `
      <article class="pj rv" style="--fc:${FRAME[idx % 5]}">
        <div class="pj-info kpi-fx">
          <span class="pj-num" aria-hidden="true">0${idx + 1}</span>
          <span class="pj-badge">${p.badge}</span>
          <h4>${p.name}</h4>
          <p class="pj-sub">${p.sub}</p>
          <p>${p.desc}</p>
          <ul class="pj-bul">${(PTS[p.name] || []).map(t => `<li>${t}</li>`).join('')}</ul>
          <div class="pj-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
          <div class="pj-links"><a href="${p.gh}" target="_blank" rel="noopener noreferrer" class="btn lime" data-mag>Code ↗</a></div>
        </div>
        <div class="pj-img" style="--pc:${p.color}">
          ${p.img ? `<img src="${p.img}" alt="${p.name} preview" loading="lazy">` : `<div class="pj-mock"><div class="pj-mock-ico">${p.emoji}</div><div class="pj-mock-title">${p.name}</div><small>${p.sub}</small><div class="pj-mock-bars"><span style="width:62%"></span><span style="width:40%"></span><span style="width:24%"></span></div></div>`}
        </div>
      </article>`).join('');

    /* Actual Highway Road: routes along outer gutters & crosses strictly inside empty gaps between cards */
    const NS = 'http://www.w3.org/2000/svg';
    const rm = document.createElementNS(NS, 'svg');
    rm.setAttribute('class', 'roadmap');
    rm.setAttribute('aria-hidden', 'true');
    rm.innerHTML = `
      <defs>
        <linearGradient id="rm-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ceff42"/>
          <stop offset="50%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#ff6b3d"/>
        </linearGradient>
      </defs>
      <path class="rm-curb"/>
      <path class="rm-asphalt"/>
      <path class="rm-dashes"/>
      <path class="rm-prog" stroke="url(#rm-grad)"/>
      <g class="rm-puck">
        <circle class="rm-halo" r="14"/>
        <circle class="rm-dot" r="6.5"/>
      </g>
    `;
    featured.appendChild(rm);

    const rc = rm.querySelector('.rm-curb');
    const ra = rm.querySelector('.rm-asphalt');
    const rdash = rm.querySelector('.rm-dashes');
    const rp = rm.querySelector('.rm-prog');
    const puck = rm.querySelector('.rm-puck');

    let rLen = 0;
    let roadLUT = [];
    let numNodes = [];

    const drawRoad = () => {
      if (innerWidth < 900) {
        rm.style.display = 'none';
        return;
      }
      rm.style.display = '';
      const fr = featured.getBoundingClientRect();
      const cards = [...featured.querySelectorAll('.pj')];
      const nums = [...featured.querySelectorAll('.pj-num')];
      if (nums.length < 2 || cards.length !== nums.length) return;

      const pts = nums.map(n => {
        const r = n.getBoundingClientRect();
        return [r.left - fr.left + r.width / 2, r.top - fr.top + r.height / 2];
      });
      const bounds = cards.map(c => {
        const r = c.getBoundingClientRect();
        return { top: r.top - fr.top, bottom: r.bottom - fr.top };
      });
      numNodes = nums.map((el, i) => ({ el, y: pts[i][1] }));

      rm.setAttribute('viewBox', `0 0 ${fr.width} ${fr.height}`);
      rm.style.height = fr.height + 'px';

      let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1];
        const [x1, y1] = pts[i];
        const gapTop = bounds[i - 1].bottom;
        const gapBot = bounds[i].top;
        const gap = Math.max(24, gapBot - gapTop);
        const pad = Math.min(26, gap * 0.24);
        const exitY = Math.max(y0 + 14, gapTop + pad);
        const entryY = Math.min(y1 - 14, gapBot - pad);
        const midY = (exitY + entryY) / 2;

        d += ` L ${x0.toFixed(1)} ${exitY.toFixed(1)}`;
        d += ` C ${x0.toFixed(1)} ${midY.toFixed(1)}, ${x1.toFixed(1)} ${midY.toFixed(1)}, ${x1.toFixed(1)} ${entryY.toFixed(1)}`;
        d += ` L ${x1.toFixed(1)} ${y1.toFixed(1)}`;
      }

      [rc, ra, rdash, rp].forEach(p => p.setAttribute('d', d));
      rLen = rp.getTotalLength();
      rp.style.strokeDasharray = rLen;

      const SAMPLES = 420;
      roadLUT = [];
      for (let k = 0; k <= SAMPLES; k++) {
        const s = (rLen * k) / SAMPLES;
        roadLUT.push({ y: rp.getPointAtLength(s).y, s });
      }
      moveRoad();
    };

    let rq = 0;
    function moveRoad() {
      if (!rLen || !roadLUT.length || innerWidth < 900) return;
      const fr = featured.getBoundingClientRect();
      const targetY = innerHeight * 0.62 - fr.top;

      let s = 0;
      const lastIdx = roadLUT.length - 1;
      if (targetY <= roadLUT[0].y) {
        s = 0;
      } else if (targetY >= roadLUT[lastIdx].y) {
        s = rLen;
      } else {
        let lo = 0, hi = lastIdx;
        while (lo + 1 < hi) {
          const mid = (lo + hi) >> 1;
          if (roadLUT[mid].y <= targetY) lo = mid;
          else hi = mid;
        }
        const a = roadLUT[lo], b = roadLUT[hi];
        const t = b.y > a.y ? (targetY - a.y) / (b.y - a.y) : 0;
        s = a.s + (b.s - a.s) * t;
      }

      rp.style.strokeDashoffset = rLen - s;
      const pt = rp.getPointAtLength(s);
      puck.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
      numNodes.forEach(n => n.el.classList.toggle('reached', targetY >= n.y - 8));
    }

    window.addEventListener('scroll', () => {
      if (!rq) {
        rq = 1;
        requestAnimationFrame(() => { rq = 0; moveRoad(); });
      }
    }, { passive: true });
    window.addEventListener('resize', drawRoad);
    window.addEventListener('load', drawRoad);
    if ('ResizeObserver' in window) new ResizeObserver(drawRoad).observe(featured);
    requestAnimationFrame(drawRoad);
    featured.querySelectorAll('.rv').forEach(el => revObs.observe(el));
  }

  /* =========================================================
     8. PINBOARD / ACHIEVEMENTS (#cork + Centralized Modal)
     ========================================================= */
  const PINS = [
    {
      type: 'HACKATHON · SHORTLISTED',
      title: 'Shortlisted · Bihar Cyber Hackathon 2026',
      sub: 'CivicLens · Team CH26-79SF',
      icon: '🏆',
      color: 'y',
      detail: 'Submitted CivicLens — an AI-powered grievance classification and routing platform — to the Bihar Police Cyber Hackathon 2026. Team CH26-79SF was shortlisted.',
      linkedinPost: 'Team CH26-79SF shortlisted at Bihar Police Cyber Hackathon 2026 for building CivicLens.',
      linkedin: 'https://www.linkedin.com/in/yashwant-tripathi-lu'
    },
    {
      type: 'CTF · 2ND RANK WINNER',
      title: '2nd Rank · CTF Competition (Round 2)',
      sub: 'Capture The Flag · Cybersecurity & Forensics',
      icon: '🥈',
      color: 'o',
      detail: 'Secured 2nd rank in Round 2 of the university Capture The Flag competition. Solved forensics, reverse engineering, cryptography, and web exploitation challenges.',
      linkedinPost: 'Secured 2nd Rank in Round 2 of the University CTF Cybersecurity & Forensics Challenge.',
      linkedin: 'https://www.linkedin.com/in/yashwant-tripathi-lu'
    },
    {
      type: 'LINKEDIN FEATURED PROJECT',
      title: 'FasalSetu · AI Kaushal Build',
      sub: 'Hindi-First AI Tooling for Farmers',
      icon: '🌾',
      color: 'l',
      detail: 'FasalSetu is a Hindi-first AI assistant for Indian farmers. Featured on LinkedIn as an AI Kaushal initiative build with crop advisory, weather data, and market price lookups.',
      linkedinPost: 'Featured LinkedIn Project #1: FasalSetu — bringing accessible Hindi-first AI tooling to farmers.',
      linkedin: 'https://www.linkedin.com/in/yashwant-tripathi-lu'
    },
    {
      type: 'LINKEDIN FEATURED PROJECT',
      title: 'CloudGuard · Security Scanner',
      sub: 'Offline AWS-Style Security-Group Analyzer',
      icon: '🛡',
      color: 'b',
      detail: 'CloudGuard analyses simulated AWS-style security-group JSON offline, flagging open IPv4/IPv6 access and risky ports with severity levels and remediation guidance.',
      linkedinPost: 'Featured LinkedIn Project #2: CloudGuard — offline security-group scanner with severity levels.',
      linkedin: 'https://www.linkedin.com/in/yashwant-tripathi-lu'
    }
  ];

  const cork = $('#cork');
  const drb = $('#drb');
  const dr = $('#dr');
  const drx = $('#drx');
  const drc = $('#drc');

  if (cork) {
    cork.innerHTML = PINS.map((p, i) => `
      <div class="pn ${p.color} kpi-fx" tabindex="0" role="button" data-i="${i}" aria-label="Open ${p.title}">
        <div class="pin" aria-hidden="true"></div>
        <div class="pe-icon">${p.icon}</div>
        <small>${p.type}</small>
        <h4>${p.title}</h4>
        <p>${p.sub}</p>
        <small class="tap">Tap to open</small>
      </div>
    `).join('');
  }

  function openPin(i) {
    const p = PINS[i];
    if (!p || !drc) return;
    drc.innerHTML = `
      <div class="pe-modal">${p.icon}</div>
      <small class="ab-tag">${p.type}</small>
      <h3>${p.title}</h3>
      <p>${p.detail}</p>
      <div class="li-card">
        <div class="li-card-head">
          <span>in</span>
          <span>LinkedIn Spotlight · Yashwant Tripathi</span>
        </div>
        <div class="li-card-sub">${p.linkedinPost}</div>
      </div>
      <div class="ab-actions">
        <a href="${p.linkedin}" target="_blank" rel="noopener noreferrer" class="btn lime" data-mag>View on LinkedIn ↗</a>
      </div>
    `;
    if (drb) {
      drb.hidden = false;
      drb.classList.add('on');
    }
    if (dr) {
      dr.setAttribute('aria-hidden', 'false');
      dr.classList.add('on');
    }
  }

  function closePin() {
    if (drb) {
      drb.classList.remove('on');
      drb.hidden = true;
    }
    if (dr) {
      dr.classList.remove('on');
      dr.setAttribute('aria-hidden', 'true');
    }
  }

  if (cork) {
    cork.addEventListener('click', e => {
      const pn = e.target.closest('[data-i]');
      if (pn) openPin(Number(pn.dataset.i));
    });
    cork.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        const pn = e.target.closest('[data-i]');
        if (pn) {
          e.preventDefault();
          openPin(Number(pn.dataset.i));
        }
      }
    });
  }

  if (drx) drx.addEventListener('click', closePin);
  if (drb) drb.addEventListener('click', closePin);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && dr && dr.classList.contains('on')) closePin();
  });

  /* =========================================================
     9. ABOUT SECTION (#abt-shell)
     ========================================================= */
  const pref = name => `<button type="button" class="proj-ref" data-proj="${name}">${name}</button>`;

  const STORY = [
    {
      label: 'Who I Am',
      text: `I'm <span class="hl-name">Yashwant Tripathi</span>, studying <span class="hl-deg">BCA Cybersecurity &amp; Digital Forensics</span> at <span class="hl-uni">University of Lucknow</span>.\n\nI started with a curiosity about how systems break — and stayed because fixing them is harder. That curiosity shaped ${pref('CloudGuard')} and ${pref('ThreatLens')}.\n\nToday I focus on building software that solves tangible problems: from auditing security-group configs offline to helping farmers access AI in Hindi with ${pref('FasalSetu')}.`
    },
    {
      label: 'How I Build',
      text: `Every project starts with a strict habit: show the evidence first. Whether it's an OSINT link in ${pref('ThreatLens')} or an exposed port in ${pref('CloudGuard')}, findings must trace back to their source.\n\nI ship rough prototypes early, validate them with tests and real users, and refine what actually matters. My stack pairs Python (FastAPI, Flask) with SQLite, and clean vanilla JS on the front.\n\nSecurity isn't an afterthought — it's the starting point.`
    },
    {
      label: 'Right Now',
      text: `Finishing my BCA at the University of Lucknow while actively competing in CTFs and hackathons — latest wins include 2nd rank in CTF Round 2 and being shortlisted at Bihar Cyber Hackathon 2026 with ${pref('CivicLens')}.\n\nI'm iterating on ${pref('FasalSetu')}, expanding ${pref('CloudGuard')}'s rule engine, and polishing ${pref('CampusLoop')}.\n\nOpen to security engineering internships, OSINT research, hackathon teams, and open-source collaborations.`
    }
  ];

  const STATS = [
    {
      num: '05',
      label: 'PROJECTS SHIPPED',
      list: 'CloudGuard, CivicLens, ThreatLens, FasalSetu, CampusLoop',
      peek: '5 documented builds: CloudGuard, CivicLens, ThreatLens, FasalSetu & CampusLoop — scroll to Selected Work or tap a project name above.'
    },
    {
      num: '02',
      label: 'COMPETITIONS',
      list: 'CTF Round 2 (2nd Rank), Bihar Cyber Hackathon 2026',
      peek: 'Competition record: 2nd Rank in University CTF Round 2 & Shortlisted at Bihar Police Cyber Hackathon 2026 (Team CH26-79SF).'
    },
    {
      num: '03',
      label: 'FOCUS AREAS',
      list: 'Security Engineering, OSINT & Digital Forensics, Applied AI',
      peek: 'Core focus: offline security scanners, chain-of-custody OSINT evidence mapping, and Hindi-first / civic AI platforms.'
    }
  ];

  const abtShell = $('#abt-shell');
  if (abtShell) {
    const statRow = document.createElement('div');
    statRow.className = 'ak-row';
    statRow.innerHTML = STATS.map((s, idx) => `
      <div class="ak-card kpi-fx" tabindex="0" role="button" data-stat="${idx}">
        <b>${s.num}</b>
        <small>${s.label}</small>
        <p>${s.list}</p>
      </div>
    `).join('');
    abtShell.appendChild(statRow);

    const tabBar = document.createElement('div');
    tabBar.className = 'abt-tabs';
    tabBar.setAttribute('role', 'tablist');
    tabBar.innerHTML = STORY.map((s, i) => `<button type="button" class="${i === 0 ? 'on' : ''}" data-si="${i}" role="tab">${s.label}</button>`).join('');
    abtShell.appendChild(tabBar);

    const storyBox = document.createElement('div');
    storyBox.className = 'abt-cont kpi-fx';
    abtShell.appendChild(storyBox);

    const peekBox = document.createElement('div');
    peekBox.className = 'abt-peek';
    peekBox.innerHTML = 'Tap any highlighted project or stat card above to preview it here ↑';
    abtShell.appendChild(peekBox);

    function renderStory(idx) {
      storyBox.innerHTML = STORY[idx].text.replace(/\n\n/g, '<br><br>');
    }
    renderStory(0);

    tabBar.addEventListener('click', e => {
      const btn = e.target.closest('[data-si]');
      if (!btn) return;
      tabBar.querySelectorAll('button').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      renderStory(Number(btn.dataset.si));
    });

    abtShell.addEventListener('click', e => {
      const ref = e.target.closest('.proj-ref');
      if (ref) {
        const proj = PROJECTS.find(p => p.name === ref.dataset.proj);
        if (proj) {
          peekBox.innerHTML = `
            <div class="abt-peek-card">
              <div>
                <strong>${proj.emoji} ${proj.name} — ${proj.sub}</strong>
                <div>${proj.desc}</div>
              </div>
              <a href="${proj.gh}" target="_blank" rel="noopener noreferrer" class="btn lime">GitHub ↗</a>
            </div>
          `;
        }
        return;
      }

      const card = e.target.closest('.ak-card');
      if (card) {
        const idx = Number(card.dataset.stat);
        statRow.querySelectorAll('.ak-card').forEach(c => c.classList.remove('hi'));
        card.classList.add('hi');
        if (STATS[idx]) peekBox.textContent = STATS[idx].peek;
      }
    });
  }

  /* =========================================================
     10. WHAT'S INSIDE (#site)
     ========================================================= */
  const snapcopy = $('#snapcopy');
  if (snapcopy) {
    snapcopy.addEventListener('click', () => {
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
          snapcopy.textContent = 'Copied ✓';
          setTimeout(() => { snapcopy.textContent = 'Copy summary'; }, 2000);
        });
      }
    });
  }

  const IMPACTS = [
    { name: 'CloudGuard', problem: 'Risky security-group rules (open to the world, exposed ports) are easy to miss in raw JSON.', stack: 'Python, JSON, Pytest, HTML reports', outcome: 'Severity-ranked findings with remediation, as JSON and searchable HTML. Fully local.' },
    { name: 'CivicLens', problem: 'Public complaints get mis-routed and SLAs slip without visibility.', stack: 'Python, FastAPI, SQLite, REST APIs, YouTube Data API', outcome: 'Shortlisted at Bihar Cyber Hackathon 2026 (Team CH26-79SF).' },
    { name: 'ThreatLens', problem: 'OSINT findings are scattered with no chain-of-custody or evidence linking.', stack: 'Python, FastAPI, vanilla JS frontend', outcome: 'Links IPs, domains and emails with provenance so every finding traces to its source.' },
    { name: 'FasalSetu', problem: 'Farmers lack a Hindi-first way to see mandi price advice.', stack: 'Python, AI, Hindi-first UI', outcome: 'Mandi advisory for Uttar Pradesh farmers (Saarthi AI).' },
    { name: 'CampusLoop', problem: 'Students have no trusted way to sell and rent items on campus.', stack: 'Python, Flask, SQLAlchemy, SQLite', outcome: 'Listings, booking requests, payment status and OTP pickup/return flows.' }
  ];

  const impTabs = $('#imp-tabs');
  const impBox = $('#imp-box');
  if (impTabs && impBox) {
    impTabs.innerHTML = IMPACTS.map((p, i) => `<button type="button" class="${i === 0 ? 'on' : ''}" data-imp="${i}" role="tab">${p.name}</button>`).join('');
    function showImpact(i) {
      const p = IMPACTS[i];
      impBox.innerHTML = `<dl class="snap">
        <div><dt>PROBLEM</dt><dd>${p.problem}</dd></div>
        <div><dt>STACK</dt><dd>${p.stack}</dd></div>
        <div><dt>OUTCOME</dt><dd>${p.outcome}</dd></div>
      </dl>`;
    }
    showImpact(0);
    impTabs.addEventListener('click', e => {
      const btn = e.target.closest('[data-imp]');
      if (!btn) return;
      impTabs.querySelectorAll('button').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      showImpact(Number(btn.dataset.imp));
    });
  }

  const xpoke = $('#xpoke');
  const xterm = $('#xterm');
  const xrock = $('#xrock');

  if (xpoke) {
    xpoke.addEventListener('click', () => {
      $('#home')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(pokeRobot, 650);
    });
  }
  if (xterm) {
    xterm.addEventListener('click', () => {
      $('#lab')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => $('#ti')?.focus(), 650);
    });
  }
  if (xrock) {
    xrock.addEventListener('click', () => {
      $('#contact')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(launchRocket, 750);
    });
  }

  /* Add tactile KPI spotlight class to What's Inside cards */
  $$('#site .xc').forEach(el => el.classList.add('kpi-fx'));

  /* =========================================================
     11. LAB — ROLE SELECTOR & CASE TERMINAL
     ========================================================= */
  const ROLES = [
    {
      name: '🧑‍💻 Recruiter',
      pitch: 'BCA Cybersecurity & Digital Forensics student at University of Lucknow with 5 real projects (CloudGuard, CivicLens, ThreatLens, FasalSetu, CampusLoop), 2nd rank in CTF Round 2, and shortlisted at Bihar Cyber Hackathon 2026.',
      brief: [
        ['Stack', 'Python, FastAPI, Flask, JavaScript, SQLite'],
        ['Focus', 'Security-config analysis, OSINT, full-stack web & AI'],
        ['Wins', '2nd Rank CTF Round 2, Bihar Hackathon shortlist']
      ],
      route: [
        ['Inspect core identity & degree', 'whoami'],
        ['Check full skill breakdown', 'skills'],
        ['See all 5 shipped projects', 'projects'],
        ['Review competition & hackathon wins', 'hackathons']
      ]
    },
    {
      name: '👩‍🔬 Fellow Builder',
      pitch: 'I write Python tools for security and OSINT alongside full-stack web apps. CloudGuard scans security-group configs offline, ThreatLens maps evidence graphs, and CivicLens tracks citizen grievances.',
      brief: [
        ['Tools', 'Python + FastAPI / Flask REST APIs'],
        ['DBs', 'SQLite, SQLAlchemy, SQL basics'],
        ['Design', 'Offline-first, evidence-linked architecture']
      ],
      route: [
        ['Inspect my daily dev & security tools', 'uses'],
        ['List technical stack & proof', 'skills'],
        ['Check active builds right now', 'now'],
        ['Test the launchpad animation', 'launch']
      ]
    },
    {
      name: '🏫 Professor',
      pitch: 'BCA student focusing on applied cybersecurity and digital forensics. Projects emphasize chain-of-custody tracking, reproducible evidence trails, and structured engineering documentation.',
      brief: [
        ['Coursework', 'Digital Forensics, Network Security, Linux (WSL)'],
        ['Research', 'OSINT correlation & civic NLP classification'],
        ['Method', 'Evidence-first, structured, documented']
      ],
      route: [
        ['Read verified academic profile', 'whoami'],
        ['Inspect project research summary', 'projects'],
        ['Review CTF & hackathon record', 'hackathons'],
        ['View contact & GitHub links', 'contact']
      ]
    },
    {
      name: '🤝 Collaborator',
      pitch: 'Looking for a hackathon teammate or open-source contributor? I bring full-stack web speed, Python backends, security tooling, OSINT workflows, and experience shipping under tight deadlines.',
      brief: [
        ['Strengths', '72h hackathon prototyping & security design'],
        ['Status', 'Open to hackathons & remote collabs'],
        ['Contact', 'yashwanttripathi001@gmail.com']
      ],
      route: [
        ['See hackathon & CTF track record', 'hackathons'],
        ['Check what I am building now', 'now'],
        ['Explore stack & web skills', 'skills'],
        ['Grab email, GitHub & LinkedIn', 'contact']
      ]
    }
  ];

  const rolesEl = $('#roles');
  const pstEl = $('#pst');
  const pitchEl = $('#pitch');
  const briefEl = $('#brief');
  const routeEl = $('#route');

  function selectRole(idx) {
    const r = ROLES[idx];
    if (!r) return;
    const RC = [
      ['rgba(84, 104, 255, 0.28)', 'rgba(26, 36, 78, 0.78)'],
      ['rgba(164, 224, 38, 0.22)', 'rgba(22, 38, 22, 0.78)'],
      ['rgba(255, 107, 61, 0.26)', 'rgba(48, 22, 22, 0.78)'],
      ['rgba(157, 107, 255, 0.28)', 'rgba(34, 22, 62, 0.78)']
    ][idx];
    const pcard = $('.path');
    if (pcard) {
      pcard.style.setProperty('--rc', RC[0]);
      pcard.style.setProperty('--rc2', RC[1]);
    }
    if (pstEl) pstEl.textContent = `ROLE ${idx + 1} OF ${ROLES.length}`;
    if (pitchEl) pitchEl.textContent = r.pitch;
    if (briefEl) briefEl.innerHTML = r.brief.map(b => `<div><dt>${b[0]}</dt><dd>${b[1]}</dd></div>`).join('');
    if (routeEl) {
      routeEl.innerHTML = r.route.map(([label, cmd]) => `
        <li><button type="button" class="route-btn kpi-fx" data-rcmd="${cmd}"><span>${label}</span><span class="route-cmd">$ ${cmd}</span></button></li>
      `).join('');
    }
    if (rolesEl) {
      rolesEl.querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === idx));
    }
  }

  if (rolesEl) {
    rolesEl.innerHTML = ROLES.map((r, i) => `<button type="button" class="rl kpi-fx ${i === 0 ? 'on' : ''}" data-role="${i}">${r.name}</button>`).join('');
    rolesEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-role]');
      if (btn) selectRole(Number(btn.dataset.role));
    });
    selectRole(0);
  }

  if (routeEl) {
    routeEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-rcmd]');
      if (btn) {
        const cmd = btn.dataset.rcmd;
        $('.cons')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        $('.cons')?.classList.add('flash');
        setTimeout(() => $('.cons')?.classList.remove('flash'), 900);
        setTimeout(() => runCmd(cmd), 250);
        if (cc) {
          cc.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.c === cmd));
        }
      }
    });
  }

  const CMDS = {
    help: 'Commands: whoami · skills · projects · hackathons · now · uses · launch · contact · clear',
    whoami: 'Yashwant Tripathi · BCA Cybersecurity & Digital Forensics · University of Lucknow',
    skills: 'Full-stack web (Flask, FastAPI, JS) · Hackathon teamwork · Python · SQLite · Security-config analysis · Digital Forensics · Git',
    projects: 'CloudGuard (security scanner) · CivicLens (grievance AI) · ThreatLens (OSINT mapper) · FasalSetu (Hindi AI) · CampusLoop (campus platform)',
    hackathons: '2nd Rank CTF Round 2 · Shortlisted Bihar Cyber Hackathon 2026 (Team CH26-79SF, CivicLens)',
    now: 'Finishing BCA · Building FasalSetu · Iterating CloudGuard · Open to security & AI internships',
    uses: 'VS Code · Python · FastAPI · Flask · Git/GitHub · Pytest · Linux (WSL)',
    contact: 'yashwanttripathi001@gmail.com · GitHub @yashwanttripathi1024 · LinkedIn /in/yashwant-tripathi-lu'
  };

  const tout = $('#tout');
  const tf = $('#tf');
  const ti = $('#ti');
  const cc = $('#cc');

  /* Plasma scroll rail */
  let plasma = () => {};
  if (tout) {
    const wrap = document.createElement('div');
    wrap.className = 'termwrap';
    tout.parentNode.insertBefore(wrap, tout);
    wrap.appendChild(tout);
    const rail = document.createElement('div');
    rail.className = 'plasma';
    rail.innerHTML = '<i></i>';
    wrap.appendChild(rail);
    const th = rail.firstChild;
    plasma = () => {
      const { scrollHeight: sh, clientHeight: ch, scrollTop: st } = tout;
      rail.style.opacity = sh > ch + 2 ? '1' : '0';
      const h = Math.max(36, ch / sh * ch);
      th.style.height = h + 'px';
      th.style.transform = `translateY(${(st / (sh - ch || 1)) * (ch - h)}px)`;
    };
    tout.addEventListener('scroll', plasma, { passive: true });
  }

  function addTermLine(cmd, resp, typed) {
    if (!tout) return;
    const line = document.createElement('div');
    line.className = 'tout-line';
    line.innerHTML = `<span class="p">$ ${esc(cmd)}</span><span class="r"></span>`;
    tout.appendChild(line);
    const rs = line.querySelector('.r');
    if (!typed) { rs.textContent = resp; tout.scrollTop = tout.scrollHeight; plasma(); return; }
    let n = 0;
    const step = Math.max(2, Math.ceil(resp.length / 45));
    (function tick() {
      n = Math.min(resp.length, n + step);
      rs.textContent = resp.slice(0, n);
      tout.scrollTop = tout.scrollHeight;
      plasma();
      if (n < resp.length) setTimeout(tick, 16);
    })();
  }

  function runCmd(cmd) {
    cmd = cmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      if (tout) tout.innerHTML = '';
      plasma();
      return;
    }

    if (cmd === 'launch') {
      addTermLine(cmd, '🚀 Scrolling to Launch Pad & initiating 3-2-1 sequence…');
      $('#contact')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(launchRocket, 800);
      return;
    }

    const resp = CMDS[cmd] || `Unknown command: "${cmd}". Type "help" for available commands.`;
    addTermLine(cmd, resp, true);
  }

  if (tout) {
    addTermLine('whoami', CMDS.whoami);
    addTermLine('help', CMDS.help);
  }

  if (tf) {
    tf.addEventListener('submit', e => {
      e.preventDefault();
      if (ti) {
        runCmd(ti.value);
        ti.value = '';
      }
    });
  }

  if (cc) {
    cc.addEventListener('click', e => {
      const btn = e.target.closest('[data-c]');
      if (btn) runCmd(btn.dataset.c);
    });
  }

  /* =========================================================
     12. SKILLS, EDUCATION, LEARNING NOW & WRITE-UPS (#blog)
     ========================================================= */
  const SKILLS = [
    { cat: 'Full-Stack Web', items: ['HTML5', 'CSS3', 'JavaScript', 'Flask', 'FastAPI', 'REST APIs'], projects: ['CivicLens', 'CampusLoop', 'This portfolio'] },
    { cat: 'Hackathons & Teamwork', items: ['Team delivery', 'API integration', 'Rapid prototyping', 'Git & GitHub'], projects: ['Bihar Cyber Hackathon (Shortlisted)', 'CivicLens'] },
    { cat: 'Python & Data', items: ['Python', 'SQL basics', 'JSON', 'SQLite', 'SQLAlchemy'], projects: ['CloudGuard', 'CampusLoop', 'Python utilities'] },
    { cat: 'Security Analysis', items: ['Security-group rules', 'Exposure detection', 'Risky ports', 'Severity & remediation'], projects: ['CloudGuard'] },
    { cat: 'Forensics & OSINT', items: ['Digital forensics', 'Chain of custody', 'Evidence linking'], projects: ['ThreatLens', 'BCA specialisation'] },
    { cat: 'Testing & Tooling', items: ['Pytest', 'unittest', 'Linux (WSL)', 'Git'], projects: ['CloudGuard', 'CivicLens'] }
  ];

  const pSkills = $('#p-skills');
  if (pSkills) {
    pSkills.innerHTML = `<div class="kpi-grid">${SKILLS.map((s, i) => `
      <div class="kpi-tile kpi-fx" tabindex="0" data-ski="${i}">
        <h5>${s.cat}</h5>
        <div class="chips">${s.items.map(it => `<span class="sk-chip" data-sk="${it}">${it}</span>`).join('')}</div>
        <small>Proof: ${s.projects.join(' · ')}</small>
      </div>
    `).join('')}</div>`;

    pSkills.addEventListener('click', e => {
      const chip = e.target.closest('.sk-chip');
      const tile = e.target.closest('.kpi-tile');

      if (chip) {
        const wasOn = chip.classList.contains('on');
        pSkills.querySelectorAll('.sk-chip').forEach(c => c.classList.remove('on'));
        pSkills.querySelectorAll('.kpi-tile').forEach(t => t.classList.remove('hi'));

        if (!wasOn) {
          chip.classList.add('on');
          if (tile) tile.classList.add('hi');
        }
        return;
      }

      if (tile) {
        const wasHi = tile.classList.contains('hi');
        pSkills.querySelectorAll('.sk-chip').forEach(c => c.classList.remove('on'));
        pSkills.querySelectorAll('.kpi-tile').forEach(t => t.classList.remove('hi'));
        if (!wasHi) tile.classList.add('hi');
      }
    });
  }

  /* Education Panel */
  const pEdu = $('#p-edu');
  if (pEdu) {
    pEdu.innerHTML = `
      <div class="edu card kpi-fx">
        <span class="tag lime">UNIVERSITY OF LUCKNOW · PURSUING</span>
        <h4>BCA — Cyber Security &amp; Digital Forensics</h4>
        <p>First year · Lucknow, Uttar Pradesh. Computer applications with a forensics and network-security specialisation.</p>
        <div class="edu-pillars">
          <div class="edu-pill"><b>Specialisation</b>Network security fundamentals and digital forensics</div>
          <div class="edu-pill"><b>Applied through</b>CloudGuard, ThreatLens and hackathon builds</div>
          <div class="edu-pill"><b>Schooling</b>Seth M.R. Jaipuria School, Pratapgarh</div>
        </div>
      </div>
    `;
  }

  /* Learning Now Panel */
  const ROAD = [
    { skill: 'Digital Forensics', status: 'Coursework', desc: 'Evidence handling and chain-of-custody ideas, applied while designing ThreatLens.' },
    { skill: 'Deeper Full-Stack', status: 'Building', desc: 'Accounts, bookings, payment status and OTP flows in CampusLoop.' },
    { skill: 'Test Coverage', status: 'Next', desc: 'Extending Pytest and unittest suites across every project.' }
  ];

  const pRoad = $('#p-road');
  if (pRoad) {
    pRoad.innerHTML = ROAD.map(r => `
      <div class="road-row kpi-fx">
        <div class="road-head">
          <span>${r.skill}</span>
          <span class="tag lime">${r.status}</span>
        </div>
        <p class="road-desc">${r.desc}</p>
      </div>
    `).join('');
  }

  /* Write-ups */
  const WRITES = [
    { title: 'Why CloudGuard Runs Locally', date: 'ENGINEERING NOTE · CLOUDGUARD', body: 'Auditing needs no cloud credentials when the input is exported security-group JSON. CloudGuard flags rules open to the whole internet, ranks them by severity, and ships a fix suggestion with each finding.' },
    { title: 'What a Hackathon Sprint Taught Me', date: 'TEAM LESSON · CIVICLENS', body: 'CivicLens only worked once intake, categories, department assignment and SLA tracking shared one status history. Agreeing on that data shape early let four people build in parallel.' },
    { title: 'Designing OTP Pickup in CampusLoop', date: 'DESIGN NOTE · CAMPUSLOOP', body: 'Rentals fail at handover. Tying payment status to an OTP checked at pickup and again at return gives both sides proof the item changed hands.' }
  ];

  const fnl = $('#fnl');
  const fnr = $('#fnr');
  if (fnl && fnr) {
    fnl.innerHTML = WRITES.map((w, i) => `<button type="button" class="${i === 0 ? 'on' : ''}" data-wr="${i}" role="tab">${w.title}</button>`).join('');

    function showWrite(i) {
      const w = WRITES[i];
      fnr.innerHTML = `<small>${w.date}</small><h4>${w.title}</h4><p>${w.body}</p>`;
    }
    showWrite(0);

    fnl.addEventListener('click', e => {
      const btn = e.target.closest('[data-wr]');
      if (!btn) return;
      fnl.querySelectorAll('button').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      showWrite(Number(btn.dataset.wr));
    });
  }

  const btabs = $('#btabs');
  if (btabs) {
    btabs.addEventListener('click', e => {
      const btn = e.target.closest('[data-p]');
      if (!btn) return;
      btabs.querySelectorAll('button').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      $$('.bp').forEach(panel => {
        panel.classList.toggle('on', panel.id === 'p-' + btn.dataset.p);
      });
    });
  }

  /* =========================================================
     13. COPY EMAIL
     ========================================================= */
  const copyBtn = $('#copy');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText('yashwanttripathi001@gmail.com').then(() => {
          copyBtn.textContent = 'Copied ✓';
          setTimeout(() => { copyBtn.textContent = 'Copy email'; }, 2000);
        });
      }
    });
  }

  /* =========================================================
     14. ROCKET LAUNCH (WITH SHOCKWAVE & RETURN)
     ========================================================= */
  let launching = false;

  function launchRocket() {
    if (launching) return;
    launching = true;

    const rkw = $('#rkw');
    const tarm = $('#tarm');
    const shock = $('#shock');
    const cd = $('#cd');
    const cdt = $('#cdt');
    const fl = $('#fl');

    ['3', '2', '1', 'LIFTOFF'].forEach((txt, i) => {
      setTimeout(() => {
        if (cd) cd.textContent = txt;
        if (cdt) cdt.textContent = txt;
      }, i * 950);
    });

    setTimeout(() => {
      if (tarm) {
        tarm.animate([
          { transform: 'translateX(0)' },
          { transform: 'translateX(-88px)' }
        ], { duration: 750, fill: 'forwards', easing: 'ease-out' });
      }
    }, 1900);

    setTimeout(() => {
      if (shock) {
        shock.animate([
          { opacity: 0.95, transform: 'scale(1)' },
          { opacity: 0, transform: 'scale(6.8)' }
        ], { duration: 950, fill: 'forwards', easing: 'ease-out' });
      }

      if (fl) {
        fl.animate([
          { opacity: 1, transform: 'scaleY(0.9)' },
          { opacity: 1, transform: 'scaleY(1.45)' },
          { opacity: 1, transform: 'scaleY(0.95)' },
          { opacity: 0.4, transform: 'scaleY(0.4)' }
        ], { duration: 2200, fill: 'forwards' });
      }

      if (rkw) {
        rkw.animate([
          { transform: 'translateY(0)' },
          { transform: 'translateY(-480px)' }
        ], { duration: 1900, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
      }
    }, 2850);

    setTimeout(() => {
      if (rkw) {
        rkw.animate([
          { transform: 'translateY(-480px)' },
          { transform: 'translateY(0)' }
        ], { duration: 1500, easing: 'ease-out', fill: 'forwards' });
      }
      if (tarm) {
        tarm.animate([
          { transform: 'translateX(-88px)' },
          { transform: 'translateX(0)' }
        ], { duration: 750, fill: 'forwards' });
      }
      if (cd) cd.textContent = '';
      if (cdt) cdt.textContent = 'READY';
      launching = false;
    }, 6600);
  }

  const lbtn = $('#lbtn');
  const rkw = $('#rkw');
  if (lbtn) lbtn.addEventListener('click', launchRocket);
  if (rkw) {
    rkw.addEventListener('click', launchRocket);
    rkw.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        launchRocket();
      }
    });
  }

  /* =========================================================
     15. COMMAND PALETTE (Ctrl+K / Cmd+K)
     ========================================================= */
  const cmdk = $('#cmdk');
  const cmdi = $('#cmdi');
  const cmdl = $('#cmdl');

  const CMD_ITEMS = [
    { label: '↑ Home', action: () => $('#home')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: '01 Selected Work', action: () => $('#work')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: '02 Pinboard & Wins', action: () => $('#ach')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: '03 About Yashwant', action: () => $('#about')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: '04 What’s Inside', action: () => $('#site')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: '05 The Lab & Terminal', action: () => $('#lab')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: '06 Skills with Proof', action: () => $('#blog')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: '07 Contact & Rocket Pad', action: () => $('#contact')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: '📋 Copy email', action: () => { navigator.clipboard?.writeText('yashwanttripathi001@gmail.com'); } },
    { label: '📄 Download resume', action: () => { const a = document.createElement('a'); a.href = 'resume.pdf'; a.download = ''; a.click(); } },
    { label: '🚀 Launch spaceship', action: () => { $('#contact')?.scrollIntoView({ behavior: 'smooth' }); setTimeout(launchRocket, 750); } },
    { label: '🤖 Poke desk robot', action: () => { $('#home')?.scrollIntoView({ behavior: 'smooth' }); setTimeout(pokeRobot, 650); } }
  ];

  let cmdIdx = 0;
  let filteredCmds = [...CMD_ITEMS];

  function renderCmdList() {
    if (!cmdl) return;
    cmdl.innerHTML = filteredCmds.map((c, i) => `<li class="${i === cmdIdx ? 'on' : ''}">${c.label}</li>`).join('');
  }

  function toggleCmdk(show) {
    if (!cmdk) return;
    if (show === undefined) show = cmdk.hidden;
    cmdk.hidden = !show;
    if (show) {
      filteredCmds = [...CMD_ITEMS];
      cmdIdx = 0;
      renderCmdList();
      if (cmdi) { cmdi.value = ''; cmdi.focus(); }
    }
  }

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      toggleCmdk();
      return;
    }

    if (cmdk && !cmdk.hidden) {
      if (e.key === 'Escape') { toggleCmdk(false); return; }
      if (e.key === 'ArrowDown') { e.preventDefault(); cmdIdx = filteredCmds.length ? (cmdIdx + 1) % filteredCmds.length : 0; renderCmdList(); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); cmdIdx = filteredCmds.length ? (cmdIdx - 1 + filteredCmds.length) % filteredCmds.length : 0; renderCmdList(); return; }
      if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCmds[cmdIdx]) { filteredCmds[cmdIdx].action(); toggleCmdk(false); }
      }
    }
  });

  if (cmdi) {
    cmdi.addEventListener('input', () => {
      const q = cmdi.value.toLowerCase();
      filteredCmds = CMD_ITEMS.filter(c => c.label.toLowerCase().includes(q));
      cmdIdx = 0;
      renderCmdList();
    });
  }

  if (cmdl) {
    cmdl.addEventListener('click', e => {
      const li = e.target.closest('li');
      if (!li) return;
      const idx = Array.from(cmdl.children).indexOf(li);
      if (filteredCmds[idx]) { filteredCmds[idx].action(); toggleCmdk(false); }
    });
  }

  if (cmdk) {
    cmdk.addEventListener('click', e => {
      if (e.target === cmdk) toggleCmdk(false);
    });
  }

  /* Add tactile KPI class to contact links */
  $$('.lks .lk').forEach(el => el.classList.add('kpi-fx'));

  /* Initial sync */
  onScroll();
});
