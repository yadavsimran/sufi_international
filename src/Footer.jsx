import React, {useEffect,useRef,useState} from 'react';
import {MapPin,Phone,Mail,X} from 'lucide-react';
import './footer.css';
import './mobile-footer.css';

export default function Footer(){
 const dialog=useRef(null);const [panel,setPanel]=useState('');
 function show(event,name){event.preventDefault();setPanel(name);dialog.current.showModal()}
 useEffect(()=>{const jump=()=>{const id=location.hash.slice(1);if(['what-we-do','opportunities'].includes(id))requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'}))};window.addEventListener('hashchange',jump);return()=>window.removeEventListener('hashchange',jump)},[]);
 return <><footer className="site-footer"><div className="wrap footer-inner"><div className="footer-columns">
  <div className="footer-company"><a href="#home" aria-label="Sufi International Services home"><img src="/assets/sufi-footer-logo.png" alt="Sufi International Services logo"/></a><div><h2>Sufi International<br/>Services Pvt. Ltd.</h2><p>DoFE-licensed foreign employment service provider in Nepal.</p></div></div>
  <nav className="footer-services" aria-label="Quick links"><h2>Quick Links</h2><a href="#about">About Us</a><a href="#what-we-do">Procedures</a><a href="#opportunities">Demands</a><a href="#documents" onClick={event=>show(event,'documents')}>Documents</a><a href="#contact">Get in Touch</a></nav>
  <div className="footer-contact"><h2>Contact Us</h2><address><a href="https://maps.google.com/?q=Sinamangal-9+Kathmandu+Nepal" target="_blank" rel="noreferrer"><MapPin aria-hidden="true"/><span>Sinamangal-9, Kathmandu, Nepal</span></a><a href="tel:+97714469691"><Phone aria-hidden="true"/><span>+977-1-4469691, 4469692</span></a><a href="mailto:info@sufiinternationalservices.com"><Mail aria-hidden="true"/><span>info@sufiinternationalservices.com</span></a></address></div>
 </div><div className="footer-bottom"><p>© {new Date().getFullYear()} Sufi International Services Pvt. Ltd. All Rights Reserved.</p><a href="#privacy" onClick={event=>show(event,'privacy')}>Privacy Policy</a></div></div></footer>
 <dialog ref={dialog} className="footer-dialog" onClick={event=>{if(event.target===dialog.current)dialog.current.close()}}><button className="dialog-close" aria-label="Close" onClick={()=>dialog.current.close()}><X/></button>{panel==='documents'?<><h2>Recruitment Documents</h2><p>Document requirements depend on the destination country, employer, and job role. Contact our team for the current requirements and assistance with your paperwork.</p><a className="dialog-contact" href="#contact" onClick={()=>dialog.current.close()}>Get in Touch</a></>:<><h2>Privacy Policy</h2><p>The contact form opens your email application with the details you enter. Your message is sent only when you send it from that application.</p><p>For questions about personal information shared with Sufi International Services, email <a href="mailto:info@sufiinternationalservices.com">info@sufiinternationalservices.com</a>.</p><p>This website loads fonts from Google Fonts. External map and social links open third-party websites with their own privacy practices.</p></>}</dialog></>;
}
