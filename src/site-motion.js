import {useEffect} from 'react';
import './site-motion.css';

export default function useSiteMotion(page){
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('section-entered');
        observer.unobserve(entry.target);
      });
    }, {threshold: 0.12});

    const sections = document.querySelectorAll(
      '#home .services-section, #home .opportunities, #home .why, .company-values, #team-section, .demand-section'
    );
    sections.forEach(section => {
      if (!section.classList.contains('section-entered') && section.getBoundingClientRect().top >= window.innerHeight) {
        observer.observe(section);
      }
    });
    const footerSections = document.querySelectorAll('.site-footer :is(.footer-columns > *, .footer-bottom)');
    footerSections.forEach(section => observer.observe(section));

    return () => {
      observer.disconnect();
      footerSections.forEach(section => section.classList.remove('section-entered'));
    };
  }, [page]);
}
