import { useEffect, useRef, useState } from 'react';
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
import { downloadResume, RESUME_FILENAME, RESUME_URL } from './data/portfolioData';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#work', label: 'Work' },
  { href: '#ach', label: 'Wins' },
  { href: '#about', label: 'About' },
  { href: '#site', label: 'Inside' },
  { href: '#lab', label: 'Lab' },
  { href: '#blog', label: 'Skills' },
  { href: '#contact', label: 'Contact' }
];

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('yt-theme');
      if (saved === 'dark' || saved === 'light') return saved;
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
    window.localStorage.setItem('yt-theme', theme);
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

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const triggerPokeRobot = () => {
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => setPokeTrigger(n => n + 1), 650);
  };

  const triggerFocusTerminal = () => {
    document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => terminalInputRef.current?.focus(), 650);
  };

  const triggerLaunchRocket = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => setLaunchTrigger(n => n + 1), 750);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="blobs" aria-hidden="true" />
      <CustomCursor />
      <div className="prog" style={{ width: `${scrollPct}%` }} aria-hidden="true" />

      <header className="nav">
        <a className="logo" href="#home" data-mag>
          <i className="bot" />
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
            data-mag
            aria-label="Open section menu"
            onClick={() => window.dispatchEvent(new Event('yt:open-cmdk'))}
          >
            <PixelIcon name="compass" size={16} />
            Menu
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
            Resume
          </a>
        </div>
      </header>

      <main id="top">
        <HeroSection theme={theme} pokeTrigger={pokeTrigger} />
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
          <i className="bot" />
          Yashwant Tripathi · Lucknow, India
        </span>
        <button
          type="button"
          className="btt-kpi"
          data-mag
          aria-label="Back to top"
          onClick={scrollToTop}
        >
          <PixelIcon name="arrowUp" size={20} />
        </button>
      </footer>

      <button
        type="button"
        className="theme-float"
        data-mag
        aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        onClick={toggleTheme}
      >
        <PixelIcon name={theme === 'light' ? 'moon' : 'sun'} size={18} />
        <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
      </button>

      <button
        type="button"
        className={`btt-kpi btt-float ${showBtt ? 'vis' : ''}`}
        data-mag
        aria-label="Back to top"
        title="Back to top"
        onClick={scrollToTop}
      >
        <PixelIcon name="arrowUp" size={20} />
      </button>

      <a
        className="rfloat"
        data-mag
        href={RESUME_URL}
        download={RESUME_FILENAME}
        aria-label="Download resume"
        onClick={e => {
          e.preventDefault();
          downloadResume();
        }}
      >
        <PixelIcon name="doc" size={24} />
        <span>
          <b>Resume</b>
          <small>PDF · download</small>
        </span>
      </a>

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
    </>
  );
}
