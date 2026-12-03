// Bandeau de navigation de ce site (GitHub Pages) : ajouté en haut de chaque page par <script src="…/nav.js" defer>.
// Liens relatifs à la racine du site (le site est servi sous /simu-chasse/).
(() => {
  const root = new URL('.', document.currentScript.src).pathname;
  const PAGES = [
    ['', 'Simu chasse'],
    ['ponte/', 'Temps de ponte'],
  ];
  const here = location.pathname.replace(/index\.html$/, '');
  const css = `
.bz-nav { position: sticky; top: 0; z-index: 50; display: flex; align-items: stretch; gap: 2px; overflow-x: auto;
  padding: 0 max(12px, env(safe-area-inset-left)); background: var(--card, var(--surface, #fff)); color: var(--ink, #1d1b16);
  border-bottom: 1px solid var(--line, #e2ddd2); font: 500 14px/1 system-ui, -apple-system, "Segoe UI", sans-serif;
  scrollbar-width: none; }
.bz-nav::-webkit-scrollbar { display: none; }
.bz-nav a { display: flex; align-items: center; min-height: 44px; padding: 0 12px; white-space: nowrap; color: inherit;
  text-decoration: none; border-bottom: 2px solid transparent; opacity: .75; }
.bz-nav a:hover { opacity: 1; }
.bz-nav a.on { opacity: 1; color: var(--accent, #2f6f4f); border-bottom-color: currentColor; font-weight: 600; }`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);
  const nav = document.createElement('nav');
  nav.className = 'bz-nav';
  nav.setAttribute('aria-label', 'Pages du site');
  for (const [path, text] of PAGES) {
    const a = document.createElement('a');
    a.href = root + path;
    a.textContent = text;
    if (here === root + path) { a.classList.add('on'); a.setAttribute('aria-current', 'page'); }
    nav.append(a);
  }
  document.body.prepend(nav);
})();
