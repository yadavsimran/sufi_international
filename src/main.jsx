import React, {useState, useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {MapPin, Phone, Mail, Menu, X, ArrowRight, Sprout, HardHat, ConciergeBell, Settings, UsersRound, TrendingUp, GraduationCap, CalendarDays, BadgeCheck, ChevronDown, Linkedin, Facebook, Youtube} from 'lucide-react';
import './style.css';
import './reference.css';
import Contact from './Contact.jsx';
import './contact.css';
import useContactRoute from './useContactRoute.js';
import Header from './Header.jsx';
import './chrome.css';
import './hero.css';
import './mobile-header.css';
import './jobs.css';
import './spacing.css';

const A='/assets/';
const jobs=[['Agriculture','agriculture-new.jpg',Sprout],['Construction','hero-worker.jpg',HardHat],['Hospitality','hospitality-new.jpg',ConciergeBell],['Manufacturing','manufacturing.jpg',Settings]];
function App(){const [menu,setMenu]=useState(false);const [company,setCompany]=useState(false);const contact=useContactRoute();const close=()=>{setMenu(false);setCompany(false)};return <div className={contact?'site contact-page':'site'}>
  <div className="topbar"><div className="wrap topinner"><span><MapPin size={16} fill="currentColor"/> Sinamangal-9, Kathmandu, Nepal</span><span className="topphone"><Phone size={16} fill="currentColor"/> <a href="tel:+97714469691">+977-1-4469691, 4469692</a></span><div className="social"><a aria-label="LinkedIn" href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin/></a><a aria-label="Facebook" href="https://www.facebook.com/" target="_blank" rel="noreferrer"><Facebook/></a><a aria-label="YouTube" href="https://www.youtube.com/" target="_blank" rel="noreferrer"><Youtube/></a></div></div></div>
  <Header/>
  <main id="home"><section className="hero"><img src={A+'hero-worker.jpg'} alt="Construction professional wearing a safety helmet"/><div className="heropanel"><div className="herotext"><h1>Empowering<br/><em>Quality Workforce</em></h1><p>Connecting Nepalese talent with global opportunities.</p><a className="greenbtn" href="#contact">Explore Opportunities <ArrowRight size={18}/></a></div></div></section>
  <div className="wrap content"><section id="welcome" className="welcome"><div className="skyline-frame"><img className="skyline" src={A+'dubai-waterfront.jpg'} alt="Real photograph of Dubai waterfront skyscrapers under a blue sky"/></div><div className="welcomeText"><h2>Welcome to<br/><em>Sufi International Services</em></h2><p>Sufi International Services Pvt. Ltd. is a Nepal-based international manpower recruitment company, committed to connecting qualified Nepalese talent with reputable employers around the world through a transparent, ethical and professional process.</p><div className="stats"><div><CalendarDays/><strong>15+</strong><small>Years Experience</small></div><div><UsersRound/><strong>99%</strong><small>Satisfied Client</small></div><div><BadgeCheck/><strong>9000+</strong><small>Employees worldwide</small></div></div></div></section>
  <section id="what-we-do" className="textsection"><h2>What We Do</h2><p>We connect qualified Nepalese manpower with international employers by sourcing and screening the right candidates, providing necessary training and documentation support, and assisting with overseas deployment. Our goal is to deliver a reliable, skilled and job-ready workforce to meet the needs of global employers.</p></section>
  <section id="opportunities" className="opportunities"><h2>Job Opportunities</h2><div className="jobgrid">{jobs.map(([name,img,Icon])=><a href="#contact" className="job" key={name}><img src={A+img} alt={`${name} work opportunity`}/><span className="joblabel"><Icon size={32}/><strong>{name}</strong></span></a>)}</div></section>
  <section id="why-sufi" className="why"><h2>Why Choose Sufi?</h2><div className="whygrid"><article><UsersRound/><div><h3>Extensive HR Database</h3><p>A wide and diverse pool of qualified candidates across multiple sectors.</p></div></article><article><TrendingUp/><div><h3>Continuous HR Tracking</h3><p>Systematic follow-up and support throughout the recruitment process.</p></div></article><article><GraduationCap/><div><h3>Training and Development</h3><p>Skill enhancement and pre-departure training to meet international standards.</p></div></article></div></section></div></main>
  <footer id="contact"><div className="wrap footinner"><a href="https://maps.google.com/?q=Sinamangal-9+Kathmandu+Nepal" target="_blank" rel="noreferrer"><MapPin fill="currentColor"/> Sinamangal-9, Kathmandu, Nepal</a><a href="tel:+97714469691"><Phone fill="currentColor"/> +977-1-4469691, 4469692</a><a href="mailto:info@sufiinternationalservices.com"><Mail/> info@sufiinternationalservices.com</a></div></footer>
  {contact&&<Contact/>}
  </div>}
createRoot(document.getElementById('root')).render(<App/>);
