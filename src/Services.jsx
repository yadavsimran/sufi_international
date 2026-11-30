import React from 'react';
import {UserRoundCheck, ClipboardCheck, PlaneTakeoff} from 'lucide-react';
import './services.css';

const services=[
 {title:'Candidate Screening',description:'Sourcing and screening qualified candidates to match employer requirements.',Icon:UserRoundCheck},
 {title:'Training & Documentation',description:'Preparing candidates with essential training and documentation support.',Icon:ClipboardCheck},
 {title:'Overseas Deployment',description:'Assisting selected candidates through their transition to overseas employment.',Icon:PlaneTakeoff},
];

export default function Services(){
 return <section id="what-we-do" className="textsection services-section" aria-labelledby="services-title">
  <div className="services-intro"><h2 id="services-title">What We Do</h2><p>We connect qualified Nepalese talent with international employers, helping build a reliable, skilled and job-ready workforce for global opportunities.</p></div>
  <ul className="services-list">{services.map(({title,description,Icon})=><li key={title}><span className="service-icon"><Icon aria-hidden="true" size={28} strokeWidth={1.7}/></span><div><h3>{title}</h3><p>{description}</p></div></li>)}</ul>
 </section>;
}
