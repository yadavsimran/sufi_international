import React, {useEffect,useRef,useState} from 'react';

export default function CountUp({value,suffix=''}){
 const element=useRef(null);
 const [count,setCount]=useState(0);
 useEffect(()=>{
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0,started=false;
  const finish=()=>{cancelAnimationFrame(frame);setCount(value)};
  if(motion.matches||!('IntersectionObserver' in window)){finish();return}
  const observer=new IntersectionObserver(entries=>{
   if(started||!entries.some(entry=>entry.isIntersecting))return;
   started=true;observer.disconnect();
   const duration=2000;
   // Match the reference's five-unit steps, with a minimum 10ms interval.
   const interval=Math.max(10,duration/(value/5));
   const increment=value*interval/duration;
   let start;
   const tick=time=>{if(start===undefined)start=time;const elapsed=time-start;setCount(elapsed>=duration?value:Math.min(value,Math.round(Math.floor(elapsed/interval)*increment)));if(elapsed<duration)frame=requestAnimationFrame(tick)};
   frame=requestAnimationFrame(tick);
  },{rootMargin:'0px 0px -15% 0px',threshold:0});
  observer.observe(element.current);
  const change=()=>{if(motion.matches){observer.disconnect();finish()}};
  motion.addEventListener('change',change);
  return()=>{observer.disconnect();cancelAnimationFrame(frame);motion.removeEventListener('change',change)};
 },[value]);
 return <strong ref={element} aria-label={`${value}${suffix}`} style={{fontVariantNumeric:'tabular-nums'}}><span aria-hidden="true">{count}{suffix}</span></strong>;
}
