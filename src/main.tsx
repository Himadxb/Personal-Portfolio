import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Cross-page / direct visits with a #hash: the target only exists after React
// mounts and the layout keeps shifting (fonts, images), so re-align until the
// layout settles or the visitor scrolls on their own.
const HEADER_OFFSET = 80;
function scrollToHash() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (!id) return;
  let tries = 0;
  let lastTop = -1;
  let stable = 0;
  let userMoved = false;
  const stop = () => { userMoved = true; };
  window.addEventListener('wheel', stop, { once: true, passive: true });
  window.addEventListener('touchstart', stop, { once: true, passive: true });
  window.addEventListener('keydown', stop, { once: true });
  const tick = () => {
    if (userMoved || tries++ > 60) return;
    const el = document.getElementById(id);
    if (el) {
      const top = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET));
      if (Math.abs(window.scrollY - top) > 2) window.scrollTo({ top, behavior: 'instant' as ScrollBehavior });
      stable = top === lastTop ? stable + 1 : 0;
      lastTop = top;
      if (stable >= 8) return;
    }
    setTimeout(tick, 100);
  };
  requestAnimationFrame(tick);
}
scrollToHash();
window.addEventListener('hashchange', scrollToHash);
