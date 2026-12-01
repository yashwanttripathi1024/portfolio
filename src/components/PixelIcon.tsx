import React from 'react';

export type PixelIconName =
  | 'shield'
  | 'megaphone'
  | 'radar'
  | 'wheat'
  | 'bag'
  | 'trophy'
  | 'medal'
  | 'robot'
  | 'terminal'
  | 'rocket'
  | 'doc'
  | 'copy'
  | 'arrowRight'
  | 'arrowUp'
  | 'arrowUpRight'
  | 'sun'
  | 'moon'
  | 'code'
  | 'layers'
  | 'bolt'
  | 'cpu'
  | 'book'
  | 'mail'
  | 'github'
  | 'linkedin'
  | 'instagram'
  | 'spark'
  | 'check'
  | 'compass'
  | 'briefcase'
  | 'cap'
  | 'handshake'
  | 'wrench';

interface PixelIconProps {
  name: PixelIconName;
  size?: number;
  className?: string;
}

export const PixelIcon: React.FC<PixelIconProps> = ({ name, size = 18, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      style={{ flexShrink: 0, display: 'inline-block' }}
    >
      {renderPixels(name)}
    </svg>
  );
};

function renderPixels(name: PixelIconName) {
  switch (name) {
    case 'shield':
      return (
        <>
          <rect x="3" y="1" width="10" height="1" fill="#0b0e16" />
          <rect x="2" y="2" width="1" height="7" fill="#0b0e16" />
          <rect x="13" y="2" width="1" height="7" fill="#0b0e16" />
          <rect x="3" y="2" width="10" height="7" fill="#2563eb" />
          <rect x="3" y="9" width="10" height="2" fill="#1d4ed8" />
          <rect x="5" y="11" width="6" height="2" fill="#1d4ed8" />
          <rect x="7" y="13" width="2" height="2" fill="#0b0e16" />
          <rect x="3" y="9" width="1" height="2" fill="#0b0e16" />
          <rect x="12" y="9" width="1" height="2" fill="#0b0e16" />
          <rect x="4" y="11" width="1" height="2" fill="#0b0e16" />
          <rect x="11" y="11" width="1" height="2" fill="#0b0e16" />
          <rect x="5" y="13" width="2" height="1" fill="#0b0e16" />
          <rect x="9" y="13" width="2" height="1" fill="#0b0e16" />
          <rect x="4" y="3" width="3" height="3" fill="#93c5fd" />
          <rect x="7" y="7" width="3" height="3" fill="#ceff42" />
        </>
      );
    case 'megaphone':
      return (
        <>
          <rect x="1" y="6" width="2" height="3" fill="#0b0e16" />
          <rect x="3" y="5" width="3" height="5" fill="#0284c7" />
          <rect x="6" y="4" width="4" height="7" fill="#38bdf8" />
          <rect x="10" y="2" width="3" height="11" fill="#0ea5e9" />
          <rect x="13" y="2" width="1" height="11" fill="#0b0e16" />
          <rect x="3" y="4" width="7" height="1" fill="#0b0e16" />
          <rect x="3" y="10" width="7" height="1" fill="#0b0e16" />
          <rect x="4" y="11" width="2" height="3" fill="#0b0e16" />
          <rect x="14" y="4" width="1" height="2" fill="#ff5a26" />
          <rect x="14" y="9" width="1" height="2" fill="#ff5a26" />
          <rect x="7" y="5" width="2" height="2" fill="#ffffff" />
        </>
      );
    case 'radar':
      return (
        <>
          <rect x="4" y="1" width="6" height="1" fill="#0b0e16" />
          <rect x="4" y="10" width="6" height="1" fill="#0b0e16" />
          <rect x="2" y="3" width="1" height="6" fill="#0b0e16" />
          <rect x="11" y="3" width="1" height="6" fill="#0b0e16" />
          <rect x="3" y="2" width="8" height="8" fill="#5eead4" />
          <rect x="5" y="4" width="4" height="4" fill="#0f766e" />
          <rect x="6" y="5" width="2" height="2" fill="#ceff42" />
          <rect x="10" y="10" width="2" height="2" fill="#0b0e16" />
          <rect x="12" y="12" width="3" height="3" fill="#ff5a26" />
        </>
      );
    case 'wheat':
      return (
        <>
          <rect x="7" y="2" width="2" height="12" fill="#15803d" />
          <rect x="4" y="2" width="3" height="2" fill="#facc15" />
          <rect x="9" y="2" width="3" height="2" fill="#facc15" />
          <rect x="3" y="5" width="4" height="2" fill="#eab308" />
          <rect x="9" y="5" width="4" height="2" fill="#eab308" />
          <rect x="4" y="8" width="3" height="2" fill="#facc15" />
          <rect x="9" y="8" width="3" height="2" fill="#facc15" />
          <rect x="4" y="13" width="8" height="2" fill="#0b0e16" />
        </>
      );
    case 'bag':
      return (
        <>
          <rect x="5" y="2" width="6" height="2" fill="#0b0e16" />
          <rect x="4" y="4" width="2" height="2" fill="#0b0e16" />
          <rect x="10" y="4" width="2" height="2" fill="#0b0e16" />
          <rect x="2" y="6" width="12" height="8" fill="#7c3aed" />
          <rect x="2" y="5" width="12" height="1" fill="#0b0e16" />
          <rect x="2" y="14" width="12" height="1" fill="#0b0e16" />
          <rect x="1" y="6" width="1" height="8" fill="#0b0e16" />
          <rect x="14" y="6" width="1" height="8" fill="#0b0e16" />
          <rect x="6" y="8" width="4" height="3" fill="#ceff42" />
        </>
      );
    case 'trophy':
      return (
        <>
          <rect x="3" y="2" width="10" height="5" fill="#f59e0b" />
          <rect x="3" y="1" width="10" height="1" fill="#0b0e16" />
          <rect x="1" y="3" width="2" height="3" fill="#0b0e16" />
          <rect x="13" y="3" width="2" height="3" fill="#0b0e16" />
          <rect x="5" y="7" width="6" height="3" fill="#eab308" />
          <rect x="7" y="10" width="2" height="3" fill="#0b0e16" />
          <rect x="4" y="13" width="8" height="2" fill="#0b0e16" />
          <rect x="5" y="3" width="2" height="3" fill="#fef08a" />
        </>
      );
    case 'medal':
      return (
        <>
          <rect x="4" y="1" width="3" height="4" fill="#2563eb" />
          <rect x="9" y="1" width="3" height="4" fill="#ff5a26" />
          <rect x="4" y="5" width="8" height="8" fill="#fde047" />
          <rect x="6" y="7" width="4" height="4" fill="#0b0e16" />
          <rect x="7" y="8" width="2" height="2" fill="#ceff42" />
          <rect x="3" y="6" width="1" height="6" fill="#0b0e16" />
          <rect x="12" y="6" width="1" height="6" fill="#0b0e16" />
          <rect x="4" y="13" width="8" height="1" fill="#0b0e16" />
        </>
      );
    case 'robot':
      return (
        <>
          <rect x="7" y="1" width="2" height="2" fill="#ff5a26" />
          <rect x="3" y="3" width="10" height="8" fill="#0b0e16" />
          <rect x="4" y="4" width="8" height="6" fill="#ceff42" />
          <rect x="5" y="6" width="2" height="2" fill="#0b0e16" />
          <rect x="9" y="6" width="2" height="2" fill="#0b0e16" />
          <rect x="5" y="11" width="6" height="3" fill="#2563eb" />
          <rect x="4" y="14" width="3" height="1" fill="#0b0e16" />
          <rect x="9" y="14" width="3" height="1" fill="#0b0e16" />
        </>
      );
    case 'terminal':
      return (
        <>
          <rect x="1" y="2" width="14" height="12" fill="#0b0e16" />
          <rect x="2" y="3" width="12" height="10" fill="#0f172a" />
          <rect x="4" y="5" width="2" height="2" fill="#ceff42" />
          <rect x="6" y="7" width="2" height="2" fill="#ceff42" />
          <rect x="4" y="9" width="2" height="2" fill="#ceff42" />
          <rect x="9" y="9" width="4" height="2" fill="#38bdf8" />
        </>
      );
    case 'rocket':
      return (
        <>
          <rect x="7" y="1" width="2" height="2" fill="#ff5a26" />
          <rect x="6" y="3" width="4" height="3" fill="#ff5a26" />
          <rect x="5" y="6" width="6" height="6" fill="#ffffff" />
          <rect x="4" y="6" width="1" height="6" fill="#0b0e16" />
          <rect x="11" y="6" width="1" height="6" fill="#0b0e16" />
          <rect x="7" y="7" width="2" height="2" fill="#2563eb" />
          <rect x="2" y="10" width="2" height="3" fill="#ff5a26" />
          <rect x="12" y="10" width="2" height="3" fill="#ff5a26" />
          <rect x="6" y="12" width="4" height="2" fill="#facc15" />
          <rect x="7" y="14" width="2" height="2" fill="#ff5a26" />
        </>
      );
    case 'doc':
      return (
        <>
          <rect x="3" y="1" width="8" height="14" fill="#ffffff" />
          <rect x="2" y="1" width="1" height="14" fill="#0b0e16" />
          <rect x="11" y="4" width="2" height="11" fill="#ffffff" />
          <rect x="13" y="4" width="1" height="11" fill="#0b0e16" />
          <rect x="3" y="14" width="10" height="1" fill="#0b0e16" />
          <rect x="3" y="1" width="7" height="1" fill="#0b0e16" />
          <rect x="10" y="2" width="3" height="2" fill="#ff5a26" />
          <rect x="5" y="6" width="6" height="2" fill="#0b0e16" />
          <rect x="5" y="9" width="6" height="2" fill="#2563eb" />
        </>
      );
    case 'copy':
      return (
        <>
          <rect x="2" y="2" width="8" height="9" fill="#ffffff" />
          <rect x="2" y="2" width="8" height="1" fill="#0b0e16" />
          <rect x="2" y="2" width="1" height="9" fill="#0b0e16" />
          <rect x="6" y="5" width="8" height="9" fill="#ceff42" />
          <rect x="6" y="5" width="8" height="1" fill="#0b0e16" />
          <rect x="6" y="13" width="8" height="1" fill="#0b0e16" />
          <rect x="6" y="5" width="1" height="9" fill="#0b0e16" />
          <rect x="13" y="5" width="1" height="9" fill="#0b0e16" />
        </>
      );
    case 'arrowRight':
      return (
        <>
          <rect x="2" y="7" width="9" height="2" fill="currentColor" />
          <rect x="9" y="5" width="2" height="2" fill="currentColor" />
          <rect x="11" y="7" width="2" height="2" fill="currentColor" />
          <rect x="9" y="9" width="2" height="2" fill="currentColor" />
          <rect x="7" y="3" width="2" height="2" fill="currentColor" />
          <rect x="7" y="11" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'arrowUp':
      return (
        <>
          <rect x="7" y="3" width="2" height="10" fill="currentColor" />
          <rect x="5" y="5" width="2" height="2" fill="currentColor" />
          <rect x="9" y="5" width="2" height="2" fill="currentColor" />
          <rect x="3" y="7" width="2" height="2" fill="currentColor" />
          <rect x="11" y="7" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'arrowUpRight':
      return (
        <>
          <rect x="5" y="3" width="8" height="2" fill="currentColor" />
          <rect x="11" y="3" width="2" height="8" fill="currentColor" />
          <rect x="9" y="5" width="2" height="2" fill="currentColor" />
          <rect x="7" y="7" width="2" height="2" fill="currentColor" />
          <rect x="5" y="9" width="2" height="2" fill="currentColor" />
          <rect x="3" y="11" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'sun':
      return (
        <>
          <rect x="5" y="5" width="6" height="6" fill="#facc15" />
          <rect x="7" y="1" width="2" height="2" fill="#f59e0b" />
          <rect x="7" y="13" width="2" height="2" fill="#f59e0b" />
          <rect x="1" y="7" width="2" height="2" fill="#f59e0b" />
          <rect x="13" y="7" width="2" height="2" fill="#f59e0b" />
          <rect x="3" y="3" width="2" height="2" fill="#f59e0b" />
          <rect x="11" y="3" width="2" height="2" fill="#f59e0b" />
          <rect x="3" y="11" width="2" height="2" fill="#f59e0b" />
          <rect x="11" y="11" width="2" height="2" fill="#f59e0b" />
        </>
      );
    case 'moon':
      return (
        <>
          <rect x="6" y="2" width="5" height="2" fill="#2563eb" />
          <rect x="4" y="4" width="4" height="2" fill="#2563eb" />
          <rect x="3" y="6" width="4" height="4" fill="#2563eb" />
          <rect x="4" y="10" width="4" height="2" fill="#2563eb" />
          <rect x="6" y="12" width="6" height="2" fill="#2563eb" />
          <rect x="11" y="10" width="2" height="2" fill="#2563eb" />
        </>
      );
    case 'code':
      return (
        <>
          <rect x="4" y="5" width="2" height="2" fill="#2563eb" />
          <rect x="2" y="7" width="2" height="2" fill="#2563eb" />
          <rect x="4" y="9" width="2" height="2" fill="#2563eb" />
          <rect x="10" y="5" width="2" height="2" fill="#ff5a26" />
          <rect x="12" y="7" width="2" height="2" fill="#ff5a26" />
          <rect x="10" y="9" width="2" height="2" fill="#ff5a26" />
          <rect x="7" y="4" width="2" height="8" fill="#0b0e16" />
        </>
      );
    case 'layers':
      return (
        <>
          <rect x="3" y="2" width="10" height="3" fill="#ff5a26" />
          <rect x="2" y="6" width="12" height="3" fill="#2563eb" />
          <rect x="3" y="10" width="10" height="3" fill="#ceff42" />
          <rect x="3" y="13" width="10" height="1" fill="#0b0e16" />
        </>
      );
    case 'bolt':
      return (
        <>
          <rect x="8" y="1" width="4" height="3" fill="#facc15" />
          <rect x="6" y="4" width="4" height="3" fill="#facc15" />
          <rect x="4" y="7" width="8" height="2" fill="#f59e0b" />
          <rect x="6" y="9" width="4" height="3" fill="#facc15" />
          <rect x="4" y="12" width="4" height="3" fill="#f59e0b" />
        </>
      );
    case 'cpu':
      return (
        <>
          <rect x="4" y="4" width="8" height="8" fill="#0b0e16" />
          <rect x="5" y="5" width="6" height="6" fill="#38bdf8" />
          <rect x="7" y="7" width="2" height="2" fill="#ff5a26" />
          <rect x="6" y="1" width="1" height="3" fill="#0b0e16" />
          <rect x="9" y="1" width="1" height="3" fill="#0b0e16" />
          <rect x="6" y="12" width="1" height="3" fill="#0b0e16" />
          <rect x="9" y="12" width="1" height="3" fill="#0b0e16" />
          <rect x="1" y="6" width="3" height="1" fill="#0b0e16" />
          <rect x="12" y="6" width="3" height="1" fill="#0b0e16" />
          <rect x="1" y="9" width="3" height="1" fill="#0b0e16" />
          <rect x="12" y="9" width="3" height="1" fill="#0b0e16" />
        </>
      );
    case 'book':
      return (
        <>
          <rect x="2" y="3" width="6" height="10" fill="#38bdf8" />
          <rect x="8" y="3" width="6" height="10" fill="#ceff42" />
          <rect x="7" y="3" width="2" height="10" fill="#0b0e16" />
          <rect x="2" y="2" width="12" height="1" fill="#0b0e16" />
          <rect x="2" y="13" width="12" height="1" fill="#0b0e16" />
        </>
      );
    case 'mail':
      return (
        <>
          <rect x="1" y="3" width="14" height="10" fill="#ffffff" />
          <rect x="1" y="3" width="14" height="1" fill="#0b0e16" />
          <rect x="1" y="12" width="14" height="1" fill="#0b0e16" />
          <rect x="1" y="3" width="1" height="10" fill="#0b0e16" />
          <rect x="14" y="3" width="1" height="10" fill="#0b0e16" />
          <rect x="2" y="4" width="2" height="8" fill="#ea4335" />
          <rect x="12" y="4" width="2" height="8" fill="#ea4335" />
          <rect x="4" y="5" width="2" height="2" fill="#ea4335" />
          <rect x="10" y="5" width="2" height="2" fill="#ea4335" />
          <rect x="6" y="7" width="4" height="2" fill="#ea4335" />
        </>
      );
    case 'github':
      return (
        <>
          <rect x="3" y="2" width="2" height="2" fill="#0b0e16" />
          <rect x="11" y="2" width="2" height="2" fill="#0b0e16" />
          <rect x="2" y="4" width="12" height="7" fill="#0b0e16" />
          <rect x="4" y="6" width="3" height="2" fill="#ceff42" />
          <rect x="9" y="6" width="3" height="2" fill="#ceff42" />
          <rect x="3" y="11" width="10" height="3" fill="#0b0e16" />
          <rect x="5" y="14" width="2" height="1" fill="#0b0e16" />
          <rect x="9" y="14" width="2" height="1" fill="#0b0e16" />
        </>
      );
    case 'linkedin':
      return (
        <>
          <rect x="1" y="1" width="14" height="14" fill="#0a66c2" />
          <rect x="1" y="1" width="14" height="1" fill="#0b0e16" />
          <rect x="1" y="14" width="14" height="1" fill="#0b0e16" />
          <rect x="1" y="1" width="1" height="14" fill="#0b0e16" />
          <rect x="14" y="1" width="1" height="14" fill="#0b0e16" />
          <rect x="4" y="4" width="2" height="2" fill="#ffffff" />
          <rect x="4" y="7" width="2" height="5" fill="#ffffff" />
          <rect x="7" y="7" width="5" height="2" fill="#ffffff" />
          <rect x="7" y="9" width="2" height="3" fill="#ffffff" />
          <rect x="10" y="9" width="2" height="3" fill="#ffffff" />
        </>
      );
    case 'instagram':
      return (
        <>
          <rect x="1" y="1" width="14" height="14" fill="#e1306c" />
          <rect x="1" y="1" width="14" height="1" fill="#0b0e16" />
          <rect x="1" y="14" width="14" height="1" fill="#0b0e16" />
          <rect x="1" y="1" width="1" height="14" fill="#0b0e16" />
          <rect x="14" y="1" width="1" height="14" fill="#0b0e16" />
          <rect x="4" y="4" width="8" height="8" fill="#ffffff" />
          <rect x="5" y="5" width="6" height="6" fill="#e1306c" />
          <rect x="6" y="6" width="4" height="4" fill="#fde047" />
          <rect x="11" y="3" width="2" height="2" fill="#ffffff" />
        </>
      );
    case 'spark':
      return (
        <>
          <rect x="7" y="1" width="2" height="14" fill="#ff5a26" />
          <rect x="1" y="7" width="14" height="2" fill="#ff5a26" />
          <rect x="5" y="5" width="6" height="6" fill="#ceff42" />
          <rect x="7" y="7" width="2" height="2" fill="#0b0e16" />
        </>
      );
    case 'check':
      return (
        <>
          <rect x="2" y="8" width="2" height="2" fill="#15803d" />
          <rect x="4" y="10" width="2" height="2" fill="#15803d" />
          <rect x="6" y="8" width="2" height="2" fill="#15803d" />
          <rect x="8" y="6" width="2" height="2" fill="#15803d" />
          <rect x="10" y="4" width="2" height="2" fill="#15803d" />
          <rect x="12" y="2" width="2" height="2" fill="#15803d" />
        </>
      );
    case 'compass':
      return (
        <>
          <rect x="4" y="2" width="8" height="12" fill="#0b0e16" />
          <rect x="2" y="4" width="12" height="8" fill="#0b0e16" />
          <rect x="4" y="4" width="8" height="8" fill="#ffffff" />
          <rect x="8" y="5" width="2" height="3" fill="#ff5a26" />
          <rect x="6" y="8" width="2" height="3" fill="#2563eb" />
        </>
      );
    case 'briefcase':
      return (
        <>
          <rect x="5" y="2" width="6" height="2" fill="#0b0e16" />
          <rect x="2" y="4" width="12" height="9" fill="#2563eb" />
          <rect x="2" y="8" width="12" height="2" fill="#0b0e16" />
          <rect x="7" y="7" width="2" height="3" fill="#ceff42" />
        </>
      );
    case 'cap':
      return (
        <>
          <rect x="4" y="4" width="8" height="3" fill="#0b0e16" />
          <rect x="2" y="5" width="12" height="2" fill="#2563eb" />
          <rect x="5" y="7" width="6" height="4" fill="#0b0e16" />
          <rect x="12" y="7" width="2" height="5" fill="#facc15" />
        </>
      );
    case 'handshake':
      return (
        <>
          <rect x="1" y="6" width="4" height="5" fill="#ff9e7d" />
          <rect x="11" y="6" width="4" height="5" fill="#38bdf8" />
          <rect x="5" y="5" width="6" height="6" fill="#ffe24a" />
          <rect x="6" y="7" width="4" height="2" fill="#0b0e16" />
        </>
      );
    case 'wrench':
      return (
        <>
          <rect x="9" y="2" width="4" height="2" fill="#0b0e16" />
          <rect x="11" y="4" width="3" height="3" fill="#0b0e16" />
          <rect x="7" y="4" width="3" height="3" fill="#f59e0b" />
          <rect x="5" y="7" width="3" height="3" fill="#f59e0b" />
          <rect x="3" y="9" width="3" height="3" fill="#f59e0b" />
          <rect x="2" y="11" width="3" height="3" fill="#0b0e16" />
        </>
      );
  }
}
