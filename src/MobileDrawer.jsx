import React,{useEffect,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {X,ChevronDown} from 'lucide-react';
import './mobile-drawer.css';

export default function MobileDrawer({open,onClose,active}){
 const dialog=useRef(null);const closeButton=useRef(null);const [company,setCompany]=useState(false);
 useEffect(()=>{
  const node=dialog.current;let timer;
  if(open){setCompany(false);node.showModal();node.classList.remove('closing');closeButton.current.focus();const previous=document.body.style.overflow;document.body.style.overflow='hidden';const resize=()=>{if(window.innerWidth>700)onClose()};window.addEventListener('resize',resize);return()=>{document.body.style.overflow=previous;window.removeEventListener('resize',resize)}}
  if(node.open){node.classList.add('closing');timer=setTimeout(()=>node.close(),200)}
  return()=>clearTimeout(timer);
 },[open,onClose]);
 const link=(id,href,label)=><a href={href} className={active===id?'active':undefined} aria-current={active===id?'page':undefined} onClick={onClose}>{label}</a>;
 return createPortal(<dialog ref={dialog} className="mobile-drawer" aria-label="Mobile navigation" onCancel={event=>{event.preventDefault();onClose()}} onClick={event=>{if(event.target===dialog.current)onClose()}}><div className="drawer-panel"><div className="drawer-top"><a href="#home" onClick={onClose}><img src="/assets/sufi-logo-hd.png" alt="Sufi International Services home"/></a><button ref={closeButton} aria-label="Close navigation" onClick={onClose}><X/></button></div><nav aria-label="Mobile navigation">{link('home','#home','Home')}<button className={active==='company'?'active drawer-company':'drawer-company'} aria-expanded={company} aria-controls="drawer-company-links" onClick={()=>setCompany(!company)}>Company <ChevronDown size={18}/></button>{company&&<div id="drawer-company-links" className="drawer-submenu">{link('company','#about','About Us')}{link('company','#team','Team')}</div>}{link('procedures','#what-we-do','Procedures')}{link('demands','#opportunities','Demands')}{link('documents','#documents','Documents')}<a className="drawer-contact" href="#contact" onClick={onClose}>Get in Touch</a></nav></div></dialog>,document.body);
}
