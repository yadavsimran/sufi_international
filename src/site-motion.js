import {useEffect} from 'react';
import './site-motion.css';

export default function useSiteMotion(page){
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || !('IntersectionObserver' in window)) return;

    const targets = [...document.querySelectorAll([
      '.herotext > *', '.welcome > *', '.services-intro', '.services-list > li',
      '.opportunities > h2', '.jobgrid > *', '.why > h2', '.whygrid > *',
      '.company-content section > h2', '.company-intro', '.credential-preview', '.team-card',
      '.demands-content section > h2', '.demands-intro', '.recruitment-photo-card', '.past-demand',
      '.contact-main h1', '.contact-main h2',
      '.site-footer .footer-columns > *', '.site-footer .footer-bottom'
    ].join(','))].filter(element => element.getClientRects().length);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('motion-visible');
        observer.unobserve(entry.target);
      });
    }, {threshold:0, rootMargin:'0px 0px -32px 0px'});

    targets.forEach(element => {
      const siblings = [...element.parentElement.children];
      element.style.setProperty('--motion-delay', `${(siblings.indexOf(element) % 4) * 65}ms`);
      element.classList.add('motion-ready');
      observer.observe(element);
    });
    const revealFocused = event => event.target.closest('.motion-ready')?.classList.add('motion-visible');
    const revealAll = () => {
      if (motion.matches) targets.forEach(element => element.classList.add('motion-visible'));
    };
    document.addEventListener('focusin', revealFocused);
    motion.addEventListener('change', revealAll);

    return () => {
      observer.disconnect();
      document.removeEventListener('focusin', revealFocused);
      motion.removeEventListener('change', revealAll);
      targets.forEach(element => {
        element.classList.remove('motion-ready', 'motion-visible');
        element.style.removeProperty('--motion-delay');
      });
    };
  }, [page]);
}
