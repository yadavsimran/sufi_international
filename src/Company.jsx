import React, {useEffect,useState} from 'react';
import './company.css';
import DocumentScan from './DocumentScan.jsx';
export function useCompanyPage(){
 const [hash,setHash]=useState(location.hash);
 useEffect(()=>{const update=()=>setHash(location.hash);window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[]);
 const section = {'#team':'team-section', '#credentials':'credentials', '#documents':'credentials'}[hash];
 const company = hash === '#about' || Boolean(section);
 useEffect(()=>{if(company){document.title='About Us | Sufi International Services';requestAnimationFrame(()=>section?document.getElementById(section)?.scrollIntoView({behavior:'smooth'}):window.scrollTo(0,0))}},[hash,company,section]);
 return company;
}
function CredentialPreview({title, file, width, height, children, pages, downloadFile, hideTitle = false, spreadPages}){
 return <article className="credential-preview">
  {!hideTitle && <h3>{title}</h3>}
  <p>{children}</p>
  <DocumentScan title={title} file={file} alt={`Scan of the ${title} issued to Sufi International Services Pvt. Ltd.`} width={width} height={height} pages={pages} downloadFile={downloadFile} spreadPages={spreadPages} />
 </article>;
}

const team=[['Mr. Bindeshwar Ray','Managing Director'],['Mr. Indrajeet Yadav','Director'],['Mr. Amit Adhikari','Business Development Manager'],['Mr. Bishwajit Ray','Flight & Deployment Coordinator']];
const teamPhotos=['bindeshwar-ray-latest.png','indrajeet-yadav-latest.png','amit-adhikari.jpg','bishwajit-ray.jpg'];
export default function Company(){return <main className="company-main">
 <section className="company-banner">
  <img className="company-banner-photo" src="/assets/about-construction-team.jpg" alt="Two workers in yellow hard hats reviewing plans as they walk across a construction site" width="1500" height="1000"/>
  <div className="company-banner-text"><h1>About Us</h1><nav aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><span>Company</span><span>/</span><strong>About Us</strong></nav></div>
 </section>
 <div className="wrap company-content"><section aria-labelledby="who-title"><h2 id="who-title">Who We Are</h2><p className="company-intro"><strong>Sufi International Services Pvt. Ltd.</strong> is a Nepal-based manpower recruitment company connecting qualified Nepalese talent with reputable international employers through ethical, professional, and transparent recruitment services. We serve as a trusted bridge between skilled, hardworking Nepalese professionals and global employment opportunities, ensuring the right people for the right roles across various sectors.</p></section>
 <section id="credentials" aria-labelledby="credentials-title">
  <h2 id="credentials-title">Company Registration &amp; Licensing</h2>
  <div className="credential-previews registration-grid">
   <CredentialPreview title="Certificate of Incorporation" file="certificate-of-incorporation.jpg" width={2006} height={2388}>
    Registration no. 58675/065/066 · Incorporated on <time dateTime="2008-12-19">19 December 2008</time>
   </CredentialPreview>
   <article className="credential-preview">
    <h3>Notarized Licence</h3>
    <p>Licence no. 796/065/066 · Renewed through mid-July 2027</p>
    <div className="notarized-preview-pair">
     <DocumentScan title="Notarized Licence" file="sufi-licence-page-1.jpg" alt="Notarized English licence" width={1319} height={1800} downloadFile="sufi-notarized-licence-front.pdf"/>
     <DocumentScan title="Notarized Licence" file="sufi-licence-page-2.jpg" alt="Notarized English renewal records and conditions" width={1354} height={1800} downloadFile="sufi-notarized-licence-back.pdf"/>
    </div>
   </article>
   <CredentialPreview title="Nepali Licence" file="sufi-licence-page-3.jpg"
    downloadFile="sufi-nepali-licence.pdf"
    spreadPages={[
     {file:'sufi-licence-page-3.jpg', label:'Original Nepali Foreign Employment Licence'},
     {file:'sufi-licence-page-4.jpg', label:'Original Nepali renewal records and conditions'},
    ]}>
    Original licence and renewal records · Licence no. 796/065/066
   </CredentialPreview>
  </div>
 </section>
 <section id="achievements" aria-labelledby="achievements-title">
  <h2 id="achievements-title">Achievements</h2>
  <div className="credential-previews">
   <CredentialPreview title="Letter of Appreciation" file="simplex-letter-of-appreciation.jpg" width={2251} height={2898}>
    Simplex Infrastructures Limited in Doha, Qatar, thanked Sufi International for its reliable and prompt support in recruiting Nepali workers for its projects.
   </CredentialPreview>
  </div>
 </section>
 <section id="team-section" aria-labelledby="team-title"><h2 id="team-title">Meet Our Team</h2><div className="team-grid">{team.map(([name,role],index)=><article className="team-card" key={name}><div className="team-portrait"><img src={`/assets/${teamPhotos[index]}`} alt={name}/></div><div className="team-details"><h3>{name}</h3><p className="team-role">{role}</p></div></article>)}</div></section>
 </div></main>}
