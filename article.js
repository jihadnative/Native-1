// Writing pages: the section you're reading is marked in the list on the left.
// (The jumps themselves are smooth scrolling, set in styles.css.)
(() => {
  const links = [...document.querySelectorAll('.article-nav li a')];
  if (!links.length || !('IntersectionObserver' in window)) return;
  const byId = new Map(links.map((a) => [a.hash.slice(1), a]));
  const heads = [...document.querySelectorAll('.article-body h2[id]')];

  function mark() {
    // The last heading that has passed the upper third of the screen.
    let current = null;
    for (const h of heads) if (h.getBoundingClientRect().top < innerHeight * 0.33) current = h;
    links.forEach((a) => a.removeAttribute('aria-current'));
    if (current) byId.get(current.id)?.setAttribute('aria-current', 'true');
  }

  addEventListener('scroll', mark, { passive: true });
  mark();
})();
