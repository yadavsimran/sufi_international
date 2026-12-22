import React,{useEffect,useState} from 'react';
import {FileCheck,Search,UsersRound,BriefcaseMedical,ContactRound,PlaneTakeoff} from 'lucide-react';
import './procedures.css';
import ProcessStep from './ProcessStep.jsx';
const steps=[
 ['Demand Verification & Approval','Receive and attest employer demand documents and obtain pre-approval from DoFE.',FileCheck],
 ['Sourcing & Screening','Advertise vacancies nationwide and pre-screen candidates.',Search],
 ['Client Interview & Selection','Shortlisted candidates attend a physical or online interview by the employer.',UsersRound],
 ['Medical & Documentation','Conduct medical fitness checkup (e.g. GAMCA) and obtain Police Clearance Certificate (PCC).',BriefcaseMedical],
 ['Visa & Final Labor Approval (Shram)','Process the employment visa, complete PDOT, life insurance, and welfare fund registration, and obtain final labor approval from DoFE.',ContactRound],
 ['Ticket & Deployment','Arrange flight tickets and conduct a final briefing before safe deployment.',PlaneTakeoff],
];
export function useProceduresPage(){const [active,setActive]=useState(location.hash==='#procedures');useEffect(()=>{const update=()=>setActive(location.hash==='#procedures');window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[]);useEffect(()=>{if(active){document.title='Our Procedures | Sufi International Services';window.scrollTo(0,0)}},[active]);return active}
export default function Procedures(){return <main className="procedures-main"><section className="procedures-banner"><img className="procedures-banner-photo" src="/assets/procedures-paperwork.jpg" alt="Close-up of someone signing paperwork at a desk" width="1500" height="1000"/><div className="procedures-banner-copy"><h1>Our Procedures</h1><nav aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><strong>Procedures</strong></nav></div></section><div className="wrap procedures-content"><h2>Our Foreign Employment Process</h2><p className="procedures-intro">A transparent, step-by-step process regulated by the Department of Foreign Employment (DoFE), Government of Nepal.</p><ol className="process-timeline">{steps.map(([title,description,Icon],index)=><ProcessStep key={title} title={title} description={description} Icon={Icon} index={index}/>)}</ol></div></main>}
