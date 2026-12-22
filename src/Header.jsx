import React, {useState, useEffect, useLayoutEffect, useCallback, useRef} from 'react';
import {Menu, X, ChevronDown, ArrowRight} from 'lucide-react';
import MobileDrawer from './MobileDrawer.jsx';

function positionUnderline(nav, useHover = true){
 const hovered = useHover && nav.querySelector(':scope > a:hover, :scope > .dropdown:hover > button');
 const item = hovered || nav.querySelector('.active');
 nav.style.setProperty('--underline-opacity', item ? '1' : '0');
 if (!item) return;
 const bounds = item.getBoundingClientRect();
 const navBounds = nav.getBoundingClientRect();
 nav.style.setProperty('--underline-x', `${bounds.left - navBounds.left}px`);
 nav.style.setProperty('--underline-y', `${bounds.bottom - navBounds.top - 3}px`);
 nav.style.setProperty('--underline-width', `${bounds.width}px`);
}

export default function Header(){
 const [hash,setHash]=useState(window.location.hash||'#home');
 const [open,setOpen]=useState(false);
 const [company,setCompany]=useState(false);
 useEffect(()=>{const update=()=>{setHash(window.location.hash||'#home');setOpen(false);setCompany(false)};window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[]);
 const [pinned,setPinned]=useState(false);
 useEffect(()=>{
  const media=window.matchMedia('(max-width:700px)');
  const threshold=document.querySelector('.topbar')?.offsetHeight||38;
  let frame=0;
  const update=()=>{frame=0;setPinned(media.matches&&window.scrollY>=threshold)};
  const scroll=()=>{if(!frame)frame=requestAnimationFrame(update)};
  update();window.addEventListener('scroll',scroll,{passive:true});media.addEventListener('change',update);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',scroll);media.removeEventListener('change',update)};
 },[]);
 const closeDrawer=useCallback(()=>setOpen(false),[]);
 const active=hash==='#contact'?null:({'#about':'company','#team':'company','#welcome':'company','#why-sufi':'company','#procedures':'procedures','#what-we-do':'procedures','#demands':'demands','#opportunities':'demands','#documents':'documents'}[hash]||'home');
 const navigation = useRef(null);
 useLayoutEffect(() => {
  const nav = navigation.current;
  const update = () => positionUnderline(nav, window.matchMedia('(hover: hover)').matches);
  update();
  const observer = new ResizeObserver(update);
  nav.querySelectorAll(':scope > a, :scope > .dropdown > button').forEach(item => observer.observe(item));
  observer.observe(nav);
  return () => observer.disconnect();
 }, [active]);
 const link=(id,href,label)=><a href={href} className={active===id?'active':undefined} aria-current={active===id?'page':undefined} onClick={()=>setOpen(false)}>{label}</a>;
 return <>{pinned&&<div className="mobile-header-spacer" aria-hidden="true"/>}<header className={pinned?'mobile-pinned':undefined}><div className="wrap nav"><a href="#home" className="brand" aria-label="Sufi International Services home"><img className="brandlogo" src="/assets/sufi-logo-hd.png" alt="Sufi International Services Pvt. Ltd."/></a><div className="navline"/><button className="menubutton" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav ref={navigation} onPointerOver={event=>{if(event.pointerType!=='touch') positionUnderline(event.currentTarget)}} onPointerLeave={event=>positionUnderline(event.currentTarget, false)} className={open?'open':''} aria-label="Main navigation">{link('home','#home','Home')}<div className="dropdown"><button className={active==='company'?'active':undefined} aria-expanded={company} onClick={()=>setCompany(!company)}>Company <ChevronDown size={15}/></button>{company&&<div className="dropdownpanel"><a href="#about" onClick={()=>{setOpen(false);setCompany(false)}}>About Us</a><a href="#team" onClick={()=>{setOpen(false);setCompany(false)}}>Team</a></div>}</div>{link('procedures','#procedures','Procedures')}{link('demands','#demands','Demands')}{link('documents','#documents','Documents')}</nav><a className="contactbtn" href="#contact" onClick={()=>{setOpen(false);setCompany(false)}}>Get in Touch <ArrowRight size={18}/></a></div></header><MobileDrawer open={open} onClose={closeDrawer} active={active}/></>;
}
