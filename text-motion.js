(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || reduced.matches) return;
  const elements = [...document.querySelectorAll(
    'main section:not(.hero) h2, main section h3, main section .eyebrow, .section-intro, .about-copy > p, .venture-copy > p:not(.eyebrow), .service-card > p, .work-content > p, .contact-box > div > p:not(.eyebrow)'
  )];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('text-in');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.12});
  elements.forEach(el => {
    if (el.matches('h2,h3')) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      let index = 0;
      nodes.forEach(node => {
        const fragment = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(part => {
          if (!part || /^\s+$/.test(part)) fragment.append(document.createTextNode(part));
          else {
            const word = document.createElement('span');
            word.className = 'motion-word';
            word.style.setProperty('--word-delay', Math.min(index++ * 45, 360) + 'ms');
            word.textContent = part;
            fragment.append(word);
          }
        });
        node.replaceWith(fragment);
      });
      el.classList.add('word-heading');
    }
    el.classList.add('text-await');
    observer.observe(el);
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      observer.disconnect();
      elements.forEach(el => el.classList.remove('text-await', 'text-in'));
    }
  });
})();
