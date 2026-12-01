import React,{useEffect,useRef,useState} from 'react';
import './process-animation.css';

export default function ProcessStep({title,description,Icon,index}){
 const element=useRef(null);const [visible,setVisible]=useState(false);
 useEffect(()=>{
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(motion.matches||!('IntersectionObserver' in window)){setVisible(true);return}
  const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){setVisible(true);observer.disconnect()}},{threshold:.15,rootMargin:'0px 0px -8% 0px'});
  observer.observe(element.current);
  const change=()=>{if(motion.matches){setVisible(true);observer.disconnect()}};
  motion.addEventListener('change',change);
  return()=>{observer.disconnect();motion.removeEventListener('change',change)};
 },[]);
 return <li ref={element} className={`process-step${visible?' is-visible':''}`} style={{'--reveal-delay':`${index*65}ms`}}><span className="process-number" aria-hidden="true">{index+1}</span><article className="process-card"><span className="process-icon"><Icon aria-hidden="true" size={48} strokeWidth={1.7}/></span><div><h3>{title}</h3><p>{description}</p></div></article></li>;
}
