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
import Services from './Services.jsx';
import './feature-cards.css';
import './mobile-contact.css';
import './logo.css';
import Footer from './Footer.jsx';
import CountUp from './CountUp.jsx';
import useSiteMotion from './site-motion.js';
import HeroPhotos from './HeroPhotos.jsx';
import Company, {useCompanyPage} from './Company.jsx';
import Procedures, {useProceduresPage} from './Procedures.jsx';
import Demands, {useDemandsPage} from './Demands.jsx';
import './page-banners.css';
import Documents, {useDocumentsPage} from './Documents.jsx';

const A='/assets/';
const jobs=[['Agriculture','agriculture-new.jpg',Sprout],['Construction','hero-worker.jpg',HardHat],['Hospitality','hospitality-new.jpg',ConciergeBell],['Manufacturing','manufacturing.jpg',Settings]];
function App(){const [menu,setMenu]=useState(false);const [company,setCompany]=useState(false);const contact=useContactRoute();const companyPage=useCompanyPage();const proceduresPage=useProceduresPage();const demandsPage=useDemandsPage();const documentsPage=useDocumentsPage();const close=()=>{setMenu(false);setCompany(false)};useSiteMotion(contact ? 'contact' : companyPage ? 'company' : proceduresPage ? 'procedures' : demandsPage ? 'demands' : documentsPage ? 'documents' : 'home');return <div className={contact?'site contact-page':companyPage?'site company-page':proceduresPage?'site procedures-page':demandsPage?'site demands-page':documentsPage?'site documents-page':'site'}>
  <div className="topbar"><div className="wrap topinner"><span><MapPin size={16} fill="currentColor"/> Sinamangal-9, Kathmandu, Nepal</span><span className="topphone"><Phone size={16} fill="currentColor"/> <a href="tel:+97714469691">+977-1-4469691, 4469692</a></span><div className="social"><a aria-label="LinkedIn" href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin/></a><a aria-label="Facebook" href="https://www.facebook.com/" target="_blank" rel="noreferrer"><Facebook/></a><a aria-label="YouTube" href="https://www.youtube.com/" target="_blank" rel="noreferrer"><Youtube/></a></div></div></div>
  <Header/>
  <main id="home"><section className="hero"><HeroPhotos/><div className="heropanel"><div className="herotext"><h1>Empowering<br/><em>Quality Workforce</em></h1><p>Connecting Nepalese talent with global opportunities.</p><a className="greenbtn" href="#demands">View Job Opportunities <ArrowRight size={18} aria-hidden="true"/></a></div></div></section>
  <div className="wrap content"><section id="welcome" className="welcome"><div className="skyline-frame"><img className="skyline" src={A+'dubai-waterfront.jpg'} alt="Real photograph of Dubai waterfront skyscrapers under a blue sky"/></div><div className="welcomeText"><h2>Welcome to<br/><em>Sufi International Services</em></h2><p>Sufi International Services Pvt. Ltd. is a Nepal-based international manpower recruitment company, committed to connecting qualified Nepalese talent with reputable employers around the world through a transparent, ethical and professional process.</p><div className="stats"><div><CalendarDays/><strong>15+</strong><small>Years Experience</small></div><div><UsersRound/><CountUp value={99} suffix="%"/><small>Satisfied Client</small></div><div><BadgeCheck/><CountUp value={9000} suffix="+"/><small>Employees worldwide</small></div></div></div></section>
  <Services/>
  <section id="opportunities" className="opportunities"><h2>Job Opportunities</h2><div className="jobgrid">{jobs.map(([name,img,Icon])=><a href="#contact" className="job" key={name}><img src={A+img} alt={`${name} work opportunity`}/><span className="joblabel"><Icon size={32}/><strong>{name}</strong></span></a>)}</div></section>
  <section id="why-sufi" className="why"><h2>Why Choose Sufi?</h2><div className="whygrid"><article><UsersRound/><div><h3>Extensive HR Database</h3><p>A wide and diverse pool of qualified candidates across multiple sectors.</p></div></article><article><TrendingUp/><div><h3>Continuous HR Tracking</h3><p>Systematic follow-up and support throughout the recruitment process.</p></div></article><article><GraduationCap/><div><h3>Training and Development</h3><p>Skill enhancement and pre-departure training to meet international standards.</p></div></article></div></section></div></main>
  <Footer/>
  {contact&&<Contact/>}
  {companyPage&&<Company/>}
  {proceduresPage&&<Procedures/>}
  {demandsPage&&<Demands/>}
  {documentsPage&&<Documents/>}
  </div>}
createRoot(document.getElementById('root')).render(<App/>);
