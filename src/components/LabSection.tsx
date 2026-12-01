import React, { useEffect, useRef, useState } from 'react';
import { downloadResume, ROLES, TERMINAL_CMDS } from '../data/portfolioData';
import { InteractiveWords } from './InteractiveText';
import { PixelIcon } from './PixelIcon';

interface LabSectionProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  onLaunchRocket: () => void;
}

interface TermLine {
  id: number;
  cmd: string;
  resp: string;
}

export const LabSection: React.FC<LabSectionProps> = ({ inputRef, onLaunchRocket }) => {
  const [roleIdx, setRoleIdx] = useState(0);
  const [activeChip, setActiveChip] = useState<string | null>(null);
  const [flash, setFlash] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [consHeight, setConsHeight] = useState<number | undefined>(undefined);
  const [lines, setLines] = useState<TermLine[]>([
    { id: 1, cmd: 'whoami', resp: TERMINAL_CMDS.whoami },
    { id: 2, cmd: 'help', resp: TERMINAL_CMDS.help }
  ]);
  const nextIdRef = useRef(3);
  const pathRef = useRef<HTMLDivElement>(null);
  const toutRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const syncPlasma = () => {
    const el = toutRef.current;
    const th = thumbRef.current;
    const rail = railRef.current;
    if (!el || !th || !rail) return;
    const { scrollHeight: sh, clientHeight: ch, scrollTop: st } = el;
    rail.style.opacity = sh > ch + 2 ? '1' : '0';
    const h = Math.max(36, (ch / Math.max(1, sh)) * ch);
    th.style.height = `${h}px`;
    th.style.transform = `translateY(${(st / Math.max(1, sh - ch)) * (ch - h)}px)`;
  };

  // Match Case Terminal's exact outer height to Pick Your Path's full natural height on desktop
  useEffect(() => {
    const syncHeight = () => {
      if (window.innerWidth <= 960 || !pathRef.current) {
        setConsHeight(undefined);
        return;
      }
      setConsHeight(pathRef.current.offsetHeight);
      requestAnimationFrame(syncPlasma);
    };

    syncHeight();
    const ro =
      'ResizeObserver' in window && pathRef.current
        ? new ResizeObserver(syncHeight)
        : null;
    if (ro && pathRef.current) ro.observe(pathRef.current);
    window.addEventListener('resize', syncHeight);

    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', syncHeight);
    };
  }, [roleIdx]);

  useEffect(() => {
    const el = toutRef.current;
    if (el) {
      requestAnimationFrame(() => {
        el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
        syncPlasma();
      });
    }
  }, [lines]);

  const runCmd = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    setActiveChip(cmd);

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    if (cmd === 'launch') {
      setLines(prev => [
        ...prev,
        {
          id: nextIdRef.current++,
          cmd,
          resp: 'Scrolling to Launch Pad & initiating 3-2-1 sequence...'
        }
      ]);
      onLaunchRocket();
      return;
    }

    if (cmd === 'resume') {
      downloadResume();
    }

    const resp =
      TERMINAL_CMDS[cmd] || `Unknown command: "${cmd}". Type "help" for available commands.`;
    setLines(prev => [...prev, { id: nextIdRef.current++, cmd, resp }]);
  };

  const handleRouteClick = (cmd: string) => {
    setFlash(true);
    setTimeout(() => setFlash(false), 900);
    runCmd(cmd);
  };

  const role = ROLES[roleIdx];
  const chipList = Object.keys(TERMINAL_CMDS).concat(['launch']);
  const orderedChips = [
    'help',
    'whoami',
    'skills',
    'projects',
    'hackathons',
    'now',
    'uses',
    'resume',
    'launch',
    'contact',
    'clear'
  ].filter(c => c === 'clear' || chipList.includes(c));

  return (
    <section id="lab">
      <p className="eyebrow">
        <b>05</b> THE LAB
      </p>
      <div className="head kpi-fx">
        <h3>
          <InteractiveWords text="Who's" /> <em className="or"><InteractiveWords text="visiting?" /></em>
        </h3>
        <p>
          <InteractiveWords text="Pick a role and I'll point you to what matters most for you. Or skip the menu and ask my terminal." />
        </p>
      </div>

      <div className="lab">
        <div ref={pathRef} className="card path kpi-fx">
          <div className="ch">
            <small>PICK YOUR PATH</small>
            <small>
              ROLE {roleIdx + 1} OF {ROLES.length}
            </small>
          </div>
          <div className="roles">
            {ROLES.map((r, i) => (
              <button
                key={r.name}
                type="button"
                className={`rl ${roleIdx === i ? 'on' : ''}`}
                data-mag
                onClick={() => setRoleIdx(i)}
              >
                <PixelIcon name={r.icon} size={16} />
                {r.name}
              </button>
            ))}
          </div>
          <p className="pitch">
            <InteractiveWords text={role.pitch} />
          </p>
          <dl className="brief">
            {role.brief.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <ol className="route">
            {role.route.map(([label, cmd]) => (
              <li key={cmd + label}>
                <button
                  type="button"
                  className="route-btn kpi-fx"
                  onClick={() => handleRouteClick(cmd)}
                >
                  <span className="route-lbl">
                    <PixelIcon name="bolt" size={14} />
                    {label}
                  </span>
                  <span className="route-cmd">$ {cmd}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div
          className={`card ink cons ${flash ? 'flash' : ''}`}
          style={consHeight ? { height: `${consHeight}px` } : undefined}
        >
          <div className="ch">
            <small>CASE TERMINAL · ask me anything</small>
            <small>scroll inside history</small>
          </div>
          <div className="chips2">
            {orderedChips.map(c => (
              <button
                key={c}
                type="button"
                className={activeChip === c ? 'on' : ''}
                onClick={() => runCmd(c)}
              >
                <PixelIcon name="terminal" size={12} />
                {c}
              </button>
            ))}
          </div>
          <div className="termwrap">
            <div className="term" ref={toutRef} onScroll={syncPlasma}>
              <div className="term-spacer" />
              {lines.length === 0 ? (
                <div className="tout-line">
                  <span className="p">$ clear</span>
                  <span className="r">Terminal cleared. Click any chip or type &quot;help&quot;.</span>
                </div>
              ) : (
                lines.map(line => (
                  <div key={line.id} className="tout-line">
                    <span className="p">$ {line.cmd}</span>
                    <span className="r">{line.resp}</span>
                  </div>
                ))
              )}
            </div>
            <div className="plasma" ref={railRef} aria-hidden="true">
              <i ref={thumbRef} />
            </div>
          </div>
          <form
            id="tf"
            autoComplete="off"
            onSubmit={e => {
              e.preventDefault();
              runCmd(inputVal);
              setInputVal('');
            }}
          >
            <span>$</span>
            <input
              ref={inputRef}
              id="ti"
              maxLength={60}
              placeholder="type a command..."
              aria-label="Terminal command"
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
            />
          </form>
        </div>
      </div>
    </section>
  );
};
