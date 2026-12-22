import React,{useEffect,useState} from 'react';
import {HardHat, Laptop, Wrench, Shield, UsersRound, Hammer, ConciergeBell, ShoppingCart, Briefcase, ClipboardList} from 'lucide-react';
import './demands.css';
import DocumentScan from './DocumentScan.jsx';

const recruitmentColumns = [
  [
    ['Engineers', HardHat, ['Civil Engineer', 'Mechanical Engineer', 'Electronic Engineer', 'Electrical Engineer', 'Computer Engineer', 'Software Engineer']],
    ['Information Technology', Laptop, ['System Analyst', 'IT Engineer', 'Web Designer', 'Graphic Designer', 'Programmer', 'System Administrator', 'Computer Operator']],
    ['Mechanics', Wrench, ['Diesel Mechanic', 'Auto Mechanic', 'Denter', 'Auto Painter', 'Petrol Mechanic']],
    ['Security', Shield, ['Commando', 'Bodyguard', 'Security Guard', 'Watchman']],
  ],
  [
    ['Unskilled', UsersRound, ['Labourer', 'Helper', 'Gardener', 'Cleaner', 'Timekeeper', 'Sweeper']],
    ['Skilled', Hammer, ['Welder', 'Scaffolder', 'Mason', 'Steel Fixer', 'Plumber', 'Carpenter', 'Painter', 'Driver (Heavy & Light)', 'Electrician', 'Heavy Equipment Operator']],
    ['Hotel', ConciergeBell, ['Manager', 'Accountant', 'Cashier', 'Waiter / Waitress', 'Steward / Stewardess', 'Cook', 'Kitchen Helper', 'Housekeeper', 'Bell Attendant', 'Room Attendant', 'Storekeeper', 'Receptionist']],
  ],
  [
    ['Supermarket', ShoppingCart, ['Manager', 'Supervisor', 'Sales Staff']],
    ['Administrative', Briefcase, ['CEO', 'Director', 'Manager', 'Administrative Staff', 'Secretary', 'Clerk']],
    ['Supervisors', ClipboardList, ['Land Surveyor', 'Industrial Supervisor', 'Civil Foreman', 'Electrical Foreman', 'Agricultural Supervisor']],
  ],
];

const clientsByCountry = [
  ['UAE', 'ae', [
    'Al Jaber Energy Services', 'Al Jaber Transport & Tech. Contr.', 'Advance International',
    'Armed Force Officers Club & Hotel', 'Auto Magic', 'Planet Cafe', 'Al Sahel Contracting',
    'Al Laith Scaffolding LL', 'Emmirate Technical Thermal System (ETTS)', 'Al Jaber Signs LLC',
    'Al Jaber Aluminium Extrusions LLC', 'Touch Wood', 'Barari Forest Management',
  ]],
  ['Qatar', 'qa', [
    'Simplex Infrastructures Limited', 'Larsen & Toubro', 'NAAAS Group', 'Vibgyor Engineers',
    'Dongah Geological', 'Bright Moon Trading', 'Sine Wave', 'SBK Projects', 'Al Ghorairi',
    'Al Masood Burgaum', 'Electro Watt', 'Sydney Limousine Co.', 'Sapoorji Paloonji',
    'Al Bandary Engg. & Trading', 'Brookfield Multiplex Medgulf Construction',
    'Burhan International', 'China Gezhouba Group Company', 'Ebla Trading and Contracting', 'QBC',
    'First Choice Contracting and Services', 'Dipendra Trading and Contracting',
    'Al Qimam Trading and Maintenance', 'Al Sarf Trading & Contracting', 'MSF Engenharia',
    'Al Alee For Group', 'Satal Qatar Company', 'Royal Bold Trading & Contracting',
    'Al Alkhvh Contracting General', 'Plus Shopping',
  ]],
  ['Saudi Arabia', 'sa', [
    'Uni Steel Company (Al Fozan Group)', 'Exi Saudi Arabia Ltd', 'Al Guthmi Company',
    'Averda', 'SHAR', 'Rashid Contracting Est.',
  ]],
];

export function useDemandsPage(){const [active,setActive]=useState(location.hash==='#demands');useEffect(()=>{const update=()=>setActive(location.hash==='#demands');window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[]);useEffect(()=>{if(active){document.title='Manpower Demands | Sufi International Services';window.scrollTo(0,0)}},[active]);return active}
export default function Demands(){return <main className="demands-main"><section className="demands-banner"><img className="demands-banner-photo" src="/assets/demands-abu-dhabi.jpg" alt="Abu Dhabi skyline across the waterfront on a clear day" width="1500" height="1000"/><div className="demands-banner-copy"><h1>Manpower <em>Demands</em></h1><nav aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><strong>Demands</strong></nav></div></section><div className="wrap demands-content">
  <section aria-labelledby="recruitment-categories-title">
    <h2 id="recruitment-categories-title">Recruitment Categories</h2>
    <p className="demands-intro">Roles we recruit for across a range of industries.</p>
    <div className="recruitment-columns">
      {recruitmentColumns.map(column => (
        <div className="recruitment-column" key={column[0][0]}>
          {column.map(([category, Icon, roles]) => (
            <article className="demand-directory-card" key={category}>
              <h3>{category}</h3>
              <div className="recruitment-card-body">
                <ul>{roles.map(role => <li key={role}>{role}</li>)}</ul>
                <Icon aria-hidden="true" strokeWidth={1.5} />
              </div>
            </article>
          ))}
        </div>
      ))}
    </div>
  </section>
  <section className="demand-section" aria-labelledby="valued-clients-title">
    <h2 id="valued-clients-title">Our Valued Clients</h2>
    <p className="demands-intro">Companies we have worked with.</p>
    <div className="client-countries">
      {clientsByCountry.map(([country, code, companies]) => (
        <article className="demand-directory-card" key={code}>
          <h3><img src={`/assets/flags/${code}.png`} alt="" width="24" height="24" loading="lazy" />{country}</h3>
          <ul>{companies.map(company => <li key={company}>{company}</li>)}</ul>
        </article>
      ))}
    </div>
  </section>
  <section className="demand-section" aria-labelledby="past-projects-title">
    <h2 id="past-projects-title">Past Recruitment Projects</h2>
    <article className="past-demand">
      <div>
        <h3>Larsen &amp; Toubro, Qatar (2015)</h3>
        <p>In this historical recruitment request, Larsen &amp; Toubro sought 430 workers across seven roles for its operations in Doha. The documents record the request, the employer’s guarantee, Sufi’s authority to recruit, and each company’s responsibilities.</p>
      </div>
      <div className="past-demand-documents">
        {[
          ['Demand Letter', 'larsen-toubro-demand-letter-2015.jpg', 2224, 2947],
          ['Guarantee Letter', 'larsen-toubro-guarantee-letter-2015.jpg', 2294, 2977],
          ['Power of Attorney (2015)', 'larsen-toubro-power-of-attorney-2015.jpg', 2237, 2930],
          ['Recruitment Agreement (2015)', 'larsen-toubro-recruitment-agreement-2015.jpg', 2175, 2896],
        ].map(([title, file, width, height]) => (
          <DocumentScan key={file} title={title} file={file} alt={`${title} from Larsen & Toubro Limited, dated 9 September 2015`} width={width} height={height} showTitle />
        ))}
      </div>
    </article>
  </section>
</div></main>}
