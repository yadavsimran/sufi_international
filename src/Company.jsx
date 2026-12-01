import React, {useEffect,useState} from 'react';
import {Target, Eye, Phone, Mail} from 'lucide-react';
import './company.css';
export function useCompanyPage(){
 const [hash,setHash]=useState(location.hash);
 useEffect(()=>{const update=()=>setHash(location.hash);window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[]);
 const company=['#about','#team'].includes(hash);
 useEffect(()=>{if(company){document.title='About Us | Sufi International Services';requestAnimationFrame(()=>hash==='#team'?document.getElementById('team-section')?.scrollIntoView({behavior:'smooth'}):window.scrollTo(0,0))}},[hash,company]);
 return company;
}
const team=[['Mr. Bindeshwar Ray','Managing Director',null,null],['Mr. Indrajeet Yadav','Director',null,null],['Mr. Amit Adhikari','Business Development Manager',null,null],['Mr. Bishwajit Ray','Flight & Deployment Coordinator',null,null]];
const teamPhotos=['bindeshwar-ray-updated.png','indrajeet-yadav-updated.png','amit-adhikari.jpg','bishwajit-ray.jpg'];
export default function Company(){return <main className="company-main">
 <section className="company-banner"><div className="company-banner-text"><h1>About Us</h1><nav aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><span>Company</span><span>/</span><strong>About Us</strong></nav></div></section>
 <div className="wrap company-content"><section aria-labelledby="who-title"><h2 id="who-title">Who We Are</h2><p className="company-intro"><strong>Sufi International Services Pvt. Ltd.</strong> is a Nepal-based manpower recruitment company connecting qualified Nepalese talent with reputable international employers through ethical, professional, and transparent recruitment services. We serve as a trusted bridge between skilled, hardworking Nepalese professionals and global employment opportunities, ensuring the right people for the right roles across various sectors.</p></section>
 <div className="company-values"><article><Target aria-hidden="true"/><div><h2>Our Mission</h2><p>To provide ethical, efficient, and reliable manpower recruitment services by connecting skilled Nepalese talent with suitable international job opportunities, while ensuring the welfare and long-term success of our candidates and employer partners.</p></div></article><article><Eye aria-hidden="true"/><div><h2>Our Vision</h2><p>To be a leading and most trusted manpower recruitment company from Nepal, recognized globally for our integrity, service quality, and commitment to creating sustainable career opportunities for Nepalese talent around the world.</p></div></article></div>
 <section id="team-section" aria-labelledby="team-title"><h2 id="team-title">Meet Our Team</h2><div className="team-grid">{team.map(([name,role,phone,email],index)=><article className="team-card" key={name}><div className="team-portrait"><img src={`/assets/${teamPhotos[index]}`} alt={name}/></div><div className="team-details"><h3>{name}</h3><p className="team-role">{role}</p>{!phone&&<span className="team-contact-placeholder" role="img" aria-label="Phone"><Phone aria-hidden="true"/></span>}{!email&&<span className="team-contact-placeholder" role="img" aria-label="Email"><Mail aria-hidden="true"/></span>}{phone&&<a href={`tel:+977${phone}`}><Phone aria-hidden="true"/>+977-{phone}</a>}{email&&<a href={`mailto:${email}@sufiinternationalservices.com`}><Mail aria-hidden="true"/><span>{email}@sufiinternationalservices.com</span></a>}</div></article>)}</div></section>
 </div></main>}
