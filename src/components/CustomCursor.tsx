import React, { useEffect, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const curRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cur = curRef.current;
    const dot = dotRef.current;
    if (!finePointer || !cur || !dot) return;

    let mx = 0;
    let my = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    let activeMag: HTMLElement | null = null;
    let activeWord: HTMLElement | null = null;

    const animCur = () => {
      cx += (mx - cx) * 0.28;
      cy += (my - cy) * 0.28;
      cur.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      if (Math.abs(mx - cx) > 0.3 || Math.abs(my - cy) > 0.3) {
        raf = requestAnimationFrame(animCur);
      } else {
        raf = 0;
      }
    };

    const clearWord = () => {
      if (activeWord) {
        activeWord.style.setProperty('--wx', '0px');
        activeWord.style.setProperty('--wy', '0px');
        activeWord = null;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      cur.style.opacity = '1';
      dot.style.opacity = '1';
      if (!raf) raf = requestAnimationFrame(animCur);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Spotlight coordinates for every .kpi-fx surface
      const fx = target.closest('.kpi-fx') as HTMLElement | null;
      if (fx) {
        const r = fx.getBoundingClientRect();
        fx.style.setProperty('--gx', `${e.clientX - r.left}px`);
        fx.style.setProperty('--gy', `${e.clientY - r.top}px`);
      }

      // Magnetic pull on interactive controls
      const mag = target.closest('[data-mag]') as HTMLElement | null;
      if (activeMag && activeMag !== mag) {
        activeMag.style.setProperty('--mx', '0px');
        activeMag.style.setProperty('--my', '0px');
      }
      activeMag = mag;
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = Math.max(-7, Math.min(7, (e.clientX - r.left - r.width / 2) * 0.18));
        const dy = Math.max(-7, Math.min(7, (e.clientY - r.top - r.height / 2) * 0.18));
        mag.style.setProperty('--mx', `${dx.toFixed(1)}px`);
        mag.style.setProperty('--my', `${dy.toFixed(1)}px`);
      }

      // Word & character cursor repulsion/motion anywhere on the page
      const word = target.closest('.w-fx, .w-char') as HTMLElement | null;
      if (activeWord && activeWord !== word) {
        activeWord.style.setProperty('--wx', '0px');
        activeWord.style.setProperty('--wy', '0px');
      }
      activeWord = word;
      if (word) {
        const r = word.getBoundingClientRect();
        const cxWord = r.left + r.width / 2;
        const cyWord = r.top + r.height / 2;
        const pushX = Math.max(-6, Math.min(6, ((cxWord - e.clientX) / Math.max(12, r.width)) * 9));
        const pushY = Math.max(-7, Math.min(3, ((cyWord - e.clientY) / Math.max(12, r.height)) * 6 - 3));
        word.style.setProperty('--wx', `${pushX.toFixed(1)}px`);
        word.style.setProperty('--wy', `${pushY.toFixed(1)}px`);
      }
    };

    const onMouseLeave = () => {
      cur.style.opacity = '0';
      dot.style.opacity = '0';
      if (activeMag) {
        activeMag.style.setProperty('--mx', '0px');
        activeMag.style.setProperty('--my', '0px');
        activeMag = null;
      }
      clearWord();
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const hit = target.closest(
        'a, button, .pn, .ak-card, .kpi-tile, .proj-ref, .l1, #robot, .route-btn, #rkw, .moon, #planet, .code-badge, #hero-globe, #hero-mug, #plant, #hero-laptop, .w-char'
      );
      const txt = target.closest('h1, h3, h4, h5, .abt-cont, .pj-sub, .w-fx');
      cur.classList.toggle('big', !!hit);
      cur.classList.toggle('txt', !hit && !!txt);
    };

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseover', onMouseOver);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseover', onMouseOver);
      if (raf) cancelAnimationFrame(raf);
      clearWord();
    };
  }, []);

  return (
    <>
      <div ref={curRef} className="cur" aria-hidden="true" />
      <i ref={dotRef} className="dot" aria-hidden="true" />
    </>
  );
};
