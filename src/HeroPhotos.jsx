import React, {useEffect, useState} from 'react';

const photos = [
  ['home-construction-site.jpg', 'Two construction workers talking at an outdoor building site'],
  ['home-nurse-oximeter.jpg', 'A healthcare worker placing a pulse oximeter on a patient’s finger'],
  ['home-waiter-indoors.jpg', 'A waiter serving food and a drink indoors'],
  ['home-management-desk.jpg', 'A man in a blue suit working at a laptop in an office'],
];

export default function HeroPhotos(){
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stopForReducedMotion = event => { if (event.matches) setPlaying(false); };
    preference.addEventListener('change', stopForReducedMotion);
    return () => preference.removeEventListener('change', stopForReducedMotion);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setCurrent(index => (index + 1) % photos.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div className="hero-photos">
      <button className="hero-photo-toggle" type="button"
        aria-label={`${playing ? 'Pause' : 'Play'} slideshow. Photo ${current + 1} of ${photos.length}: ${photos[current][1]}`}
        onClick={() => setPlaying(value => !value)}>
        {photos.map(([file], index) => (
          <img key={file} src={`/assets/${file}`} alt=""
            className={index === current ? 'is-current' : undefined}
            fetchPriority={index === 0 ? 'high' : 'low'} />
        ))}
      </button>
      <div className="hero-photo-dots" aria-hidden="true">
        {photos.map(([file], index) => (
          <span key={file} className={index === current ? 'is-current' : undefined} />
        ))}
      </div>
    </div>
  );
}
