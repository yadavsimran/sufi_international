import React, {useEffect, useState} from 'react';
import {ArrowUp} from 'lucide-react';

export default function BackToTop(){
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {frame = 0; setVisible(window.scrollY > 500)};
    const scroll = () => {if (!frame) frame = requestAnimationFrame(update)};
    update();
    window.addEventListener('scroll', scroll, {passive:true});
    return () => {cancelAnimationFrame(frame); window.removeEventListener('scroll', scroll)};
  }, []);
  if (!visible) return null;
  return <button className="back-to-top" type="button" aria-label="Back to top" onClick={() => {
    window.scrollTo({top:0, behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    document.querySelector('.brand')?.focus({preventScroll:true});
  }}><ArrowUp size={21} aria-hidden="true"/></button>;
}
