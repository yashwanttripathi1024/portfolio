import React from 'react';

/** Yashwant's mascot: a little robot head with a "YT" visor. Used in nav, footer. */
export const BotMark: React.FC<{ size?: number }> = ({ size = 30 }) => (
  <svg className="botmark" viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
    <line x1="20" y1="3.5" x2="20" y2="9" stroke="#0b0e16" strokeWidth="2.4" strokeLinecap="round" />
    <circle className="botmark-led" cx="20" cy="3.2" r="2.6" fill="#ff5a26" stroke="#0b0e16" strokeWidth="1.6" />
    <rect x="2" y="17" width="4" height="10" rx="2" fill="#7dd3fc" stroke="#0b0e16" strokeWidth="2" />
    <rect x="34" y="17" width="4" height="10" rx="2" fill="#7dd3fc" stroke="#0b0e16" strokeWidth="2" />
    <rect x="5" y="9" width="30" height="27" rx="10" fill="#ceff42" stroke="#0b0e16" strokeWidth="2.6" />
    <rect x="9" y="14" width="22" height="13" rx="6" fill="#0b0e16" />
    <text x="20" y="24.4" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5" fill="#ceff42">YT</text>
    <path d="M14 31.5q6 3.2 12 0" fill="none" stroke="#0b0e16" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);
