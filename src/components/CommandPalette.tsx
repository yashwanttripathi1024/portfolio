import React, { useEffect, useRef, useState } from 'react';
import { downloadResume, GMAIL_COMPOSE_URL, scrollBehavior } from '../data/portfolioData';
import { PixelIcon, type PixelIconName } from './PixelIcon';

interface CommandPaletteProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onPokeRobot: () => void;
  onLaunchRocket: () => void;
}

interface CmdItem {
  label: string;
  icon: PixelIconName;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  theme,
  onToggleTheme,
  onPokeRobot,
  onLaunchRocket
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: CmdItem[] = [
    {
      label: 'Home',
      icon: 'arrowUp',
      action: () => document.getElementById('home')?.scrollIntoView({ behavior: scrollBehavior() })
    },
    {
      label: '01 Selected Work',
      icon: 'layers',
      action: () => document.getElementById('work')?.scrollIntoView({ behavior: scrollBehavior() })
    },
    {
      label: '02 Pinboard & Wins',
      icon: 'trophy',
      action: () => document.getElementById('wins')?.scrollIntoView({ behavior: scrollBehavior() })
    },
    {
      label: '03 About Yashwant',
      icon: 'spark',
      action: () => document.getElementById('about')?.scrollIntoView({ behavior: scrollBehavior() })
    },
    {
      label: "04 What's Inside",
      icon: 'compass',
      action: () => document.getElementById('site')?.scrollIntoView({ behavior: scrollBehavior() })
    },
    {
      label: '05 The Lab & Terminal',
      icon: 'terminal',
      action: () => document.getElementById('lab')?.scrollIntoView({ behavior: scrollBehavior() })
    },
    {
      label: '06 Skills with Proof',
      icon: 'cpu',
      action: () => document.getElementById('skills')?.scrollIntoView({ behavior: scrollBehavior() })
    },
    {
      label: '07 Contact & Rocket Pad',
      icon: 'mail',
      action: () => document.getElementById('contact')?.scrollIntoView({ behavior: scrollBehavior() })
    },
    {
      label: theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode',
      icon: theme === 'light' ? 'moon' : 'sun',
      action: onToggleTheme
    },
    {
      label: 'Message via Gmail',
      icon: 'mail',
      action: () => {
        const a = document.createElement('a');
        a.href = GMAIL_COMPOSE_URL;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.click();
      }
    },
    {
      label: 'Copy email address',
      icon: 'copy',
      action: () => {
        navigator.clipboard?.writeText('yashwanttripathi001@gmail.com');
      }
    },
    {
      label: 'Download resume',
      icon: 'doc',
      action: () => {
        downloadResume();
      }
    },
    {
      label: 'Launch spaceship',
      icon: 'rocket',
      action: onLaunchRocket
    },
    {
      label: 'Poke desk robot',
      icon: 'robot',
      action: onPokeRobot
    }
  ];

  const filtered = items.filter(c => c.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const togglePalette = () => {
      setOpen(prev => {
        const next = !prev;
        if (next) {
          setQuery('');
          setSelectedIdx(0);
        }
        return next;
      });
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        togglePalette();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('yt:open-cmdk', togglePalette);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('yt:open-cmdk', togglePalette);
    };
  }, []);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx(prev => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx(prev =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filtered[selectedIdx];
      if (target) {
        target.action();
        setOpen(false);
      }
    }
  };

  return (
    <div
      className="cmdk"
      onClick={e => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="cmdk-box" role="dialog" aria-label="Command palette" onKeyDown={handleKeyDown}>
        <input
          ref={inputRef}
          id="cmdi"
          maxLength={40}
          placeholder="Type a command..."
          aria-label="Command"
          autoComplete="off"
          value={query}
          onChange={e => {
            setQuery(e.target.value);
            setSelectedIdx(0);
          }}
        />
        <ul id="cmdl">
          {filtered.map((c, i) => (
            <li
              key={c.label}
              className={i === selectedIdx ? 'on' : ''}
              style={{ display: 'flex', alignItems: 'center', gap: 10 }}
              onClick={() => {
                c.action();
                setOpen(false);
              }}
            >
              <PixelIcon name={c.icon} size={16} />
              <span>{c.label}</span>
            </li>
          ))}
        </ul>
        <small>↑↓ move · Enter run · Esc close</small>
      </div>
    </div>
  );
};
