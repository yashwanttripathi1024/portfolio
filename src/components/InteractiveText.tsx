import React from 'react';

interface InteractiveCharsProps {
  text: string;
  className?: string;
  variant?: 'hero' | 'greet';
  onCharClick?: () => void;
}

const CHAR_ACCENTS = ['#2563eb', '#ff5a26', '#0d9488', '#7c3aed', '#eab308'];

export const InteractiveChars: React.FC<InteractiveCharsProps> = ({
  text,
  className = '',
  variant = 'hero',
  onCharClick
}) => {
  const handleCharClick = (e: React.MouseEvent<HTMLSpanElement>) => {
    const el = e.currentTarget;
    el.animate(
      [
        { transform: 'translateY(0) scale(1) rotate(0deg)' },
        { transform: 'translateY(-18px) scale(1.32) rotate(-14deg)' },
        { transform: 'translateY(4px) scale(0.95) rotate(8deg)' },
        { transform: 'translateY(0) scale(1) rotate(0deg)' }
      ],
      { duration: 480, easing: 'cubic-bezier(0.22, 1.4, 0.36, 1)' }
    );
    onCharClick?.();
  };

  return (
    <span className={`w-char-wrap ${className}`.trim()}>
      {Array.from(text).map((ch, idx) => {
        if (ch === ' ') {
          return (
            <span key={`sp-${idx}`} className="w-char-space">
              {' '}
            </span>
          );
        }
        const tilt = idx % 2 === 0 ? '-7deg' : '7deg';
        const accent = CHAR_ACCENTS[idx % CHAR_ACCENTS.length];
        return (
          <span
            key={`${ch}-${idx}`}
            className={`w-char ${variant === 'hero' ? 'w-char-hero' : 'w-char-greet'}`}
            style={
              {
                '--char-tilt': tilt,
                '--char-accent': accent
              } as React.CSSProperties
            }
            onClick={handleCharClick}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
};

interface InteractiveWordsProps {
  text: string;
  className?: string;
}

export const InteractiveWords: React.FC<InteractiveWordsProps> = ({ text, className = '' }) => {
  const tokens = text.split(/(\s+)/);
  return (
    <span className={className || undefined}>
      {tokens.map((tok, idx) => {
        if (/^\s+$/.test(tok)) {
          return <React.Fragment key={`ws-${idx}`}>{tok}</React.Fragment>;
        }
        return (
          <span key={`w-${idx}`} className="w-fx">
            {tok}
          </span>
        );
      })}
    </span>
  );
};
