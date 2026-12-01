import React,{useEffect,useState} from 'react';
import {FileCheck,Search,UsersRound,BriefcaseMedical,ContactRound,PlaneTakeoff} from 'lucide-react';
import './procedures.css';
const steps=[
 ['Demand Verification & Approval','Receive and attest employer demand documents and obtain pre-approval from DoFE.',FileCheck],
 ['Sourcing & Screening','Advertise vacancies nationwide and pre-screen candidates.',Search],
 ['Client Interview & Selection','Shortlisted candidates attend a physical or online interview by the employer.',UsersRound],
 ['Medical & Documentation','Conduct medical fitness checkup (e.g. GAMCA) and obtain Police Clearance Certificate (PCC).',BriefcaseMedical],
 ['Visa & Final Labor Approval (Shram)','Process the employment visa, complete PDOT, life insurance, and welfare fund registration, and obtain final labor approval from DoFE.',ContactRound],
 ['Ticket & Deployment','Arrange flight tickets and conduct a final briefing before safe deployment.',PlaneTakeoff],
];
export function useProceduresPage(){const [active,setActive]=useState(location.hash==='#procedures');useEffect(()=>{const update=()=>setActive(location.hash==='#procedures');window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[]);useEffect(()=>{if(active){document.title='Our Procedures | Sufi International Services';window.scrollTo(0,0)}},[active]);return active}
export default function Procedures(){return <main className="procedures-main"><section className="procedures-banner"><div className="procedures-banner-copy"><h1>Our Procedures</h1><nav aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><strong>Procedures</strong></nav></div></section><div className="wrap procedures-content"><h2>Our Foreign Employment Process</h2><p className="procedures-intro">A transparent, step-by-step process regulated by the Department of Foreign Employment (DoFE), Government of Nepal.</p><ol className="process-timeline">{steps.map(([title,description,Icon],index)=><li key={title}><span className="process-number" aria-hidden="true">{index+1}</span><article className="process-card"><span className="process-icon"><Icon aria-hidden="true" size={48} strokeWidth={1.7}/></span><div><h3>{title}</h3><p>{description}</p></div></article></li>)}</ol></div></main>}
