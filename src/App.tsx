import { useEffect, useRef, useState } from 'react';
import { BotMark } from './components/BotMark';
import { AboutSection } from './components/AboutSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { FeaturedWork } from './components/FeaturedWork';
import { HeroSection } from './components/HeroSection';
import { LabSection } from './components/LabSection';
import { PinboardSection } from './components/PinboardSection';
import { PixelIcon } from './components/PixelIcon';
import { SkillsSection } from './components/SkillsSection';
import { WhatsInsideSection } from './components/WhatsInsideSection';
import { MotionConfig } from 'motion/react';
import { downloadResume, RESUME_FILENAME, RESUME_URL, scrollBehavior } from './data/portfolioData';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#work', label: 'Work' },
  { href: '#wins', label: 'Wins' },
  { href: '#about', label: 'About' },
  { href: '#site', label: 'Inside' },
  { href: '#lab', label: 'Lab' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' }
];

const ROW_WORK = ['CloudGuard', 'CivicLens', 'ThreatLens', 'FasalSetu', 'CampusLoop'];
const Row = ({ words, cls }: { words: string[]; cls: string }) => (
  <div className={`mq ${cls}`}>
    <div className="mq-track">
      {[0, 1, 2, 3].map(k => words.map(w => (<span key={`${k}${w}`} className="mq-w">{w}<i /></span>)))}
    </div>
  </div>
);
const Marquee = () => (
  <div className="mq-wrap" aria-hidden="true">
    <Row words={ROW_WORK} cls="slow" />
  </div>
);

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem('yt-theme');
        if (saved === 'dark' || saved === 'light') return saved;
      } catch { /* storage blocked (private mode) */ }
    }
    return 'light';
  });

  const [activeNav, setActiveNav] = useState('home');
  const [scrollPct, setScrollPct] = useState(0);
  const [showBtt, setShowBtt] = useState(false);
  const [pokeTrigger, setPokeTrigger] = useState(0);
  const [launchTrigger, setLaunchTrigger] = useState(0);
  const [dlToast, setDlToast] = useState<string | null>(null);
  const terminalInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let timer = 0;
    const onDownloaded = (e: Event) => {
      const name = (e as CustomEvent<string>).detail || RESUME_FILENAME;
      setDlToast(`Downloaded ${name}`);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setDlToast(null), 2600);
    };
    window.addEventListener('yt:downloaded', onDownloaded);
    return () => {
      window.removeEventListener('yt:downloaded', onDownloaded);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try { window.localStorage.setItem('yt-theme', theme); } catch { /* storage blocked */ }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0f172a' : '#faf7f0');
    }
  }, [theme]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const h = document.documentElement.scrollHeight - window.innerHeight;
        setScrollPct(h > 0 ? (window.scrollY / h) * 100 : 0);

        const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id]'));
        let current = 'home';
        sections.forEach(s => {
          if (window.scrollY >= s.offsetTop - 220) current = s.id;
        });
        setActiveNav(current);

        const hero = document.getElementById('home');
        if (hero) {
          setShowBtt(window.scrollY > hero.offsetHeight * 0.75);
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Old share links (#ach, #blog) still land on the right section after the id rename.
  useEffect(() => {
    const legacy: Record<string, string> = { '#ach': 'wins', '#blog': 'skills' };
    const target = legacy[window.location.hash];
    if (!target) return;
    window.history.replaceState(null, '', `#${target}`);
    document.getElementById(target)?.scrollIntoView();
  }, []);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const triggerPokeRobot = () => {
    document.getElementById('home')?.scrollIntoView({ behavior: scrollBehavior() });
    window.setTimeout(() => setPokeTrigger(n => n + 1), 650);
  };

  const triggerFocusTerminal = () => {
    document.getElementById('lab')?.scrollIntoView({ behavior: scrollBehavior() });
    window.setTimeout(() => terminalInputRef.current?.focus(), 650);
  };

  const triggerLaunchRocket = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: scrollBehavior() });
    window.setTimeout(() => setLaunchTrigger(n => n + 1), 750);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="blobs" aria-hidden="true" />
      <CustomCursor />
      <div className="prog-track" aria-hidden="true">
        <div className="prog" style={{ transform: `scaleX(${Math.min(1, Math.max(0, scrollPct / 100))})` }} />
      </div>

      <header className="nav">
        <a className="logo" href="#home">
          <BotMark size={30} />
          yashwant<b>.</b>
        </a>
        <nav id="nav" aria-label="Primary navigation">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={activeNav === link.href.slice(1) ? 'on' : ''}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="navr">
          <button
            type="button"
            className="btn ghost nav-jump"
            aria-label="Jump to a section"
            title="Jump to a section (Ctrl or ⌘ + K)"
            onClick={() => window.dispatchEvent(new Event('yt:open-cmdk'))}
          >
            <PixelIcon name="compass" size={16} />
            Jump
          </button>
          <a
            className="btn lime"
            href={RESUME_URL}
            download={RESUME_FILENAME}
            onClick={e => {
              e.preventDefault();
              downloadResume();
            }}
          >
            <PixelIcon name="doc" size={16} />
            Resume
          </a>
        </div>
      </header>

      <main id="top">
        <HeroSection theme={theme} pokeTrigger={pokeTrigger} />
        <Marquee />
        <FeaturedWork />
        <PinboardSection />
        <AboutSection />
        <WhatsInsideSection
          onPokeRobot={triggerPokeRobot}
          onFocusTerminal={triggerFocusTerminal}
          onLaunchRocket={triggerLaunchRocket}
        />
        <LabSection inputRef={terminalInputRef} onLaunchRocket={triggerLaunchRocket} />
        <SkillsSection />
        <ContactSection launchTrigger={launchTrigger} />
      </main>

      <footer>
        <span>
          <BotMark size={30} />
          Yashwant Tripathi · Lucknow, India
        </span>
        <div className="foot-links">
          <a href="https://github.com/yashwanttripathi1024" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/yashwant-tripathi-lu" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="mailto:yashwanttripathi001@gmail.com">Email</a>
        </div>
        <small className="foot-note">© {new Date().getFullYear()} · Built with React &amp; Vite</small>
      </footer>

      <button
        type="button"
        className="theme-float"
        aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        onClick={toggleTheme}
      >
        <PixelIcon name={theme === 'light' ? 'moon' : 'sun'} size={18} />
        <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
      </button>

      <button
        type="button"
        className={`btt-kpi btt-float ${showBtt ? 'vis' : ''}`}
        aria-label="Back to top"
        title="Back to top"
        onClick={scrollToTop}
      >
        <PixelIcon name="arrowUp" size={20} />
      </button>

      {dlToast && (
        <div className="dl-toast" role="status" aria-live="polite">
          <PixelIcon name="check" size={16} />
          <span>{dlToast}</span>
        </div>
      )}

      <CommandPalette
        theme={theme}
        onToggleTheme={toggleTheme}
        onPokeRobot={triggerPokeRobot}
        onLaunchRocket={triggerLaunchRocket}
      />
    </MotionConfig>
  );
}
