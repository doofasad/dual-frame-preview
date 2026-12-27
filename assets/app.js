/* Desktop + mobile showcase.
   Each frame holds the same page at a fixed design width; the page scroll of
   this document walks the page inside every visible frame at the same pace. */

const DESIGN = {
  desktop: { w: 1440, h: 900 },
  mobile: { w: 390, h: 844 },
};

const frames = Array.from(document.querySelectorAll('.frame')).map((frame) => {
  const glass = frame.querySelector('.glass');
  const iframe = frame.querySelector('.page');
  const device = frame.classList.contains('frame--phone') ? 'mobile' : 'desktop';
  const d = DESIGN[device];

  iframe.removeAttribute('scrolling');
  iframe.style.width = d.w + 'px';
  iframe.style.height = d.h + 'px';

  const fit = () => {
    const scale = glass.clientWidth / d.w;
    iframe.style.transform = 'scale(' + scale + ')';
  };

  iframe.addEventListener('load', () => {
    try {
      const doc = iframe.contentDocument;
      const win = iframe.contentWindow;
      doc.documentElement.style.scrollBehavior = 'auto';
      const style = doc.createElement('style');
      style.textContent =
        'html{scrollbar-width:none}html::-webkit-scrollbar{width:0;height:0}';
      doc.head.appendChild(style);
      win.scrollTo(0, 0);
    } catch (err) {
      /* the framed page failed to load; nothing to sync */
    }
    fit();
  });

  fit();
  return { frame, glass, iframe, d, fit };
});

function pageEnd(entry) {
  try {
    const doc = entry.iframe.contentDocument;
    if (!doc) return 0;
    return Math.max(0, doc.documentElement.scrollHeight - entry.d.h);
  } catch (err) {
    return 0;
  }
}

function walk() {
  const viewH = window.innerHeight;
  for (const entry of frames) {
    const scene = entry.frame.closest('[data-scene]');
    if (!scene || scene.offsetParent === null) continue;

    const rect = scene.getBoundingClientRect();
    const distance = scene.offsetHeight - viewH;
    const progress = distance > 0 ? (-rect.top / distance) : 0;
    const clamped = Math.min(1, Math.max(0, progress));

    try {
      entry.iframe.contentWindow.scrollTo(0, Math.round(clamped * pageEnd(entry)));
    } catch (err) {
      /* ignore */
    }
  }
}

const topBlock = document.querySelector('.top');
function measureTop() {
  document.documentElement.style.setProperty('--top', topBlock.offsetHeight + 'px');
}
measureTop();

let queued = false;
function schedule() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    walk();
  });
}

window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', () => {
  measureTop();
  frames.forEach((entry) => entry.fit());
  schedule();
});

/* ---------- device menu ---------- */

const buildBtn = document.getElementById('build-btn');
const buildMenu = document.getElementById('build-menu');
const buildLabel = document.getElementById('build-label');
const LABELS = { both: 'Desktop + mobile', desktop: 'Desktop', mobile: 'Mobile' };

function closeMenu() {
  buildMenu.hidden = true;
  buildBtn.setAttribute('aria-expanded', 'false');
}

buildBtn.addEventListener('click', () => {
  const open = buildMenu.hidden;
  buildMenu.hidden = !open;
  buildBtn.setAttribute('aria-expanded', String(open));
});

buildMenu.addEventListener('click', (event) => {
  const item = event.target.closest('[data-device]');
  if (!item) return;
  const device = item.dataset.device;
  document.body.dataset.device = device;
  buildLabel.textContent = LABELS[device];
  buildMenu.querySelectorAll('[data-device]').forEach((el) => {
    el.setAttribute('aria-checked', String(el === item));
  });
  closeMenu();
  frames.forEach((entry) => entry.fit());
  schedule();
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('#build')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

schedule();
