(() => {
  'use strict';
  const button = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (button && nav) {
    const close = () => { button.setAttribute('aria-expanded', 'false'); button.setAttribute('aria-label', 'Open navigation'); nav.classList.remove('open'); };
    button.addEventListener('click', () => { const open = button.getAttribute('aria-expanded') !== 'true'; button.setAttribute('aria-expanded', String(open)); button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); nav.classList.toggle('open', open); });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') { close(); button.focus(); } });
    document.addEventListener('click', e => { if (!nav.contains(e.target) && !button.contains(e.target)) close(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 760) close(); });
  }
  const matrix = document.getElementById('matrix');
  if (matrix) {
    const lines = ['0010 1001 0110 1011 0100', '1100 0011 1010 0101 1011', '0101 1110 0010 1100 0110', '1010 0100 1101 0011 1001', '0011 1011 0101 1110 0001', '1101 0010 1001 0110 1010', '0110 1100 0011 1001 0101', '1001 0101 1110 0010 1100'];
    const fragment = document.createDocumentFragment();
    lines.forEach((text, i) => { const line = document.createElement('div'); const prefix = document.createElement('span'); prefix.className = 'lit'; prefix.textContent = String(i + 1).padStart(2, '0') + '  '; line.append(prefix, document.createTextNode(text)); fragment.append(line); });
    matrix.replaceChildren(fragment);
  }
})();
