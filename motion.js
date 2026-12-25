(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const targets = [...document.querySelectorAll(
    '.about-layout > div, .venture-card, .services .eyebrow, .services h2, .service-card, .work .eyebrow, .work h2, .work-card, .contact-box'
  )];
  let observer;
  function showAll(){
    if(observer) observer.disconnect();
    targets.forEach(el => el.classList.remove('motion-pending','is-visible'));
  }
  if('IntersectionObserver' in window && !reduced.matches){
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:0.08, rootMargin:'0px 0px 0px 0px'});
    targets.forEach(el => {
      const siblings = [...el.parentElement.children].filter(node => targets.includes(node));
      el.style.setProperty('--reveal-delay', Math.min(siblings.indexOf(el)*65,260)+'ms');
      el.classList.add('motion-pending');
      observer.observe(el);
    });
  }
  const stage = document.querySelector('.portrait-stage');
  const finePointer = window.matchMedia('(pointer: fine)');
  function resetPortrait(){
    stage.style.setProperty('--shift-x','0px');
    stage.style.setProperty('--shift-y','0px');
  }
  stage.addEventListener('pointermove', event => {
    if(reduced.matches || !finePointer.matches) return;
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    stage.style.setProperty('--shift-x', (x*10).toFixed(1)+'px');
    stage.style.setProperty('--shift-y', (y*8).toFixed(1)+'px');
  });
  stage.addEventListener('pointerleave', resetPortrait);
  reduced.addEventListener('change', () => {
    if(reduced.matches){showAll();resetPortrait()}
  });
})();
